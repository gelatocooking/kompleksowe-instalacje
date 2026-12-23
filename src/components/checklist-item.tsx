import { CheckIcon } from "@/components/icons";

type ChecklistItemProps = { children: string };

export function ChecklistItem({ children }: ChecklistItemProps) {
  return (
    <li className="checklist-item">
      <span className="checklist-check"><CheckIcon /></span>
      <span>{children}</span>
    </li>
  );
}
