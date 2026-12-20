import Sidebar from "./Sidebar";
import { getCompanies, getInitiatives } from "@/lib/work";
import { getEntries, type Section } from "@/lib/content";
import { SHOW_WORK } from "@/config";

function getNavItems(section: Section) {
  return getEntries(section).map((entry) => ({
    label: entry.title,
    href: `/${section}/${entry.slug}`,
  }));
}

function getWorkNavItems() {
  return getCompanies().map((c) => ({
    label: c.title,
    href: `/work/${c.slug}`,
    children: getInitiatives(c.slug).map((i) => ({
      label: i.title,
      href: `/work/${c.slug}/${i.slug}`,
    })),
  }));
}

export default function SidebarWrapper() {
  const blogItems = getNavItems("blog");
  const projectItems = getNavItems("projects");
  const workItems = SHOW_WORK ? getWorkNavItems() : [];
  return <Sidebar blogItems={blogItems} projectItems={projectItems} workItems={workItems} showWork={SHOW_WORK} />;
}