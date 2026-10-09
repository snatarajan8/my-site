import { notFound } from "next/navigation";
import { SHOW_WORK } from "@/config";

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  if (!SHOW_WORK) notFound();
  return <>{children}</>;
}
