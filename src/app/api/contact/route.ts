import path from "node:path";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES: Record<string, string[]> = {
  "application/pdf": [".pdf"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
  "application/acad": [".dwg"],
  "application/octet-stream": [".dwg"],
};
const buckets = new Map<string, { count: number; resetAt: number }>();

function limited(ip: string, now: number) {
  for (const [key, value] of buckets) if (value.resetAt <= now) buckets.delete(key);
  const bucket = buckets.get(ip);
  if (bucket && bucket.resetAt > now && bucket.count >= 5) return true;
  if (!bucket || bucket.resetAt <= now) buckets.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
  else bucket.count += 1;
  return false;
}

function validSignature(content: Buffer, type: string, extension: string) {
  if (type === "application/pdf") return content.subarray(0, 5).toString("ascii") === "%PDF-";
  if (type === "image/jpeg") return content.length >= 3 && content[0] === 0xff && content[1] === 0xd8 && content[2] === 0xff;
  if (type === "image/png") return content.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (type === "image/webp") return content.subarray(0, 4).toString("ascii") === "RIFF" && content.subarray(8, 12).toString("ascii") === "WEBP";
  return extension === ".dwg" && content.length >= 6 && ["AC10", "AC1.", "MC0."].some((prefix) => content.subarray(0, 4).toString("ascii").startsWith(prefix));
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
  if (limited(ip, Date.now())) {
    return Response.json({ error: "Zbyt wiele prób wysłania formularza. Spróbuj ponownie za kilka minut." }, { status: 429, headers: { "Retry-After": "600" } });
  }

  try {
    const data = await request.formData();
    const value = (key: string) => String(data.get(key) || "").trim();
    if (value("company")) return Response.json({ message: "Wiadomość została wysłana." });

    const name = value("name");
    const email = value("email");
    const phone = value("phone");
    const city = value("city");
    const installationType = value("installationType");
    const timeline = value("timeline") || "Nie podano";
    const description = value("description");
    if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !phone || phone.length > 60 || !city || city.length > 120 || !installationType || !description || description.length < 20 || description.length > 10000) {
      return Response.json({ error: "Sprawdź wymagane pola. Opis inwestycji powinien mieć co najmniej 20 znaków." }, { status: 400 });
    }

    const file = data.get("attachment");
    const attachments: { filename: string; content: Buffer }[] = [];
    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_FILE_SIZE) return Response.json({ error: "Załącznik może mieć maksymalnie 10 MB." }, { status: 413 });
      const extension = path.extname(file.name).toLowerCase();
      const allowed = Object.entries(ALLOWED_TYPES).some(([type, extensions]) => type === file.type && extensions.includes(extension));
      if (!allowed) return Response.json({ error: "Dozwolone są pliki PDF, DWG, JPG i PNG." }, { status: 400 });
      const content = Buffer.from(await file.arrayBuffer());
      if (!validSignature(content, file.type, extension)) return Response.json({ error: "Format załącznika nie odpowiada deklarowanemu typowi pliku." }, { status: 400 });
      attachments.push({ filename: file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120), content });
    }

    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    const recipient = process.env.CONTACT_EMAIL || user;
    if (!user || !pass || !recipient) {
      console.error("Contact email configuration is missing.");
      return Response.json({ error: "Formularz jest chwilowo niedostępny. Skontaktuj się telefonicznie." }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({ service: "Gmail", auth: { user, pass } });
    await transporter.sendMail({
      from: `Formularz ThermoArt <${user}>`,
      to: recipient,
      replyTo: { name, address: email },
      subject: `Zapytanie o wycenę — ${installationType}`,
      text: `Nowe zapytanie z formularza ThermoArt\n\nImię: ${name}\nE-mail: ${email}\nTelefon: ${phone}\nMiejscowość: ${city}\nRodzaj instalacji: ${installationType}\nPlanowany termin: ${timeline}\n\nOpis inwestycji:\n${description}`,
      attachments,
    });
    return Response.json({ message: "Dziękujemy, wiadomość została wysłana. Skontaktujemy się z Tobą." });
  } catch (error) {
    console.error("Contact form processing failed.", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "Nie udało się wysłać wiadomości. Spróbuj ponownie lub zadzwoń." }, { status: 500 });
  }
}
