import { sections } from "@/data/sections";
import { Metadata } from "next";
import { AgentRunner } from "@/components/agent-runner";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  let itemFound = null;
  for (const section of sections) {
    const found = section.items.find((i) => i.href.includes(id) || i.id === id);
    if (found) {
      itemFound = found;
      break;
    }
  }

  const titleText = itemFound ? itemFound.title + " | SNAVE CLOUD" : "Ejecutar | SNAVE CLOUD";
  return {
    title: titleText,
  };
}

export default async function RunPage({ params }: Props) {
  const { id } = await params;

  // Search logic
  let item = null;
  for (const section of sections) {
    const found = section.items.find((i) => i.href.includes(id) || i.id === id);
    if (found) {
      item = found;
      break;
    }
  }

  const title = item ? item.title : "MÓDULO: " + id.toUpperCase();
  const targetUrl = item?.targetUrl || "https://chatgpt.com";

  return <AgentRunner title={title} targetUrl={targetUrl} />;
}
