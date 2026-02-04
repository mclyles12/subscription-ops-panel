import { prisma } from "./db";

export async function getOrCreateDevWorkspace() {
  const name = "Demo Workspace";
  let ws = await prisma.workspace.findFirst({ where: { name } });
  if (!ws) ws = await prisma.workspace.create({ data: { name } });
  return ws;
}
