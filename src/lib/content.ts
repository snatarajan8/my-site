import fs from "fs";
import path from "path";

export type Section = "blog" | "projects" | "work";

export type Entry = {
  slug: string;
  title: string;
  date: string;
  dateISO: string;
};

/**
 * All entries for a section, newest first.
 *
 * Directories without a meta.json are skipped, so a page can exist on the
 * site without being listed in its section index or the sidebar nav.
 */
export function getEntries(section: Section): Entry[] {
  const dir = path.join(process.cwd(), "src/app", section);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .flatMap((d) => {
      const metaPath = path.join(dir, d.name, "meta.json");
      if (!fs.existsSync(metaPath)) return [];
      const meta = JSON.parse(fs.readFileSync(metaPath, "utf-8")) as Omit<Entry, "slug">;
      return [{ slug: d.name, ...meta }];
    })
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO));
}