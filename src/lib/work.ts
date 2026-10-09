import fs from "fs";
import path from "path";

const WORK_DIR = path.join(process.cwd(), "src/app/work");

export type WorkMeta = {
  slug: string;
  title: string;
  date: string;
  dateISO: string;
  summary: string;
  tags: string[];
  role?: string;
};

function readEntries(dir: string): WorkMeta[] {
  return fs
    .readdirSync(dir)
    .filter((f) => fs.statSync(path.join(dir, f)).isDirectory())
    .flatMap((slug) => {
      const metaPath = path.join(dir, slug, "meta.json");
      if (!fs.existsSync(metaPath)) return [];
      const meta = JSON.parse(fs.readFileSync(metaPath, "utf-8"));
      return [{ slug, ...meta } as WorkMeta];
    })
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO));
}

/** Employers: each folder under src/app/work with a meta.json. */
export function getCompanies(): WorkMeta[] {
  return readEntries(WORK_DIR);
}

/** Initiatives within one employer's folder. */
export function getInitiatives(company: string): WorkMeta[] {
  return readEntries(path.join(WORK_DIR, company));
}
