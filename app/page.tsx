import { getOrCreateDevWorkspace } from "../lib/devWorkspace";
import { prisma } from "../lib/db";

export default async function Home() {
  const ws = await getOrCreateDevWorkspace();

  const latest = await prisma.metricDaily.findFirst({
    where: { workspaceId: ws.id },
    orderBy: { day: "desc" },
  });

  return (
    <main className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Subscription Ops Control Panel</h1>
        <p className="text-sm text-gray-600">Workspace: {ws.name}</p>
        <p className="text-xs text-gray-600">Workspace ID: {ws.id}</p>
        <p className="mt-2 text-sm">
          <a className="underline" href="/upload">
            Go to Upload
          </a>
        </p>
      </div>

      <section className="rounded-xl border p-6">
        <h2 className="text-lg font-medium">Today’s snapshot</h2>
        {latest ? (
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card label="MRR" value={`$${Number(latest.mrr).toFixed(2)}`} />
            <Card label="New MRR" value={`$${Number(latest.newMrr).toFixed(2)}`} />
            <Card label="Churned MRR" value={`$${Number(latest.churnedMrr).toFixed(2)}`} />
            <Card label="Active Subs" value={`${latest.activeSubs}`} />
          </div>
        ) : (
          <p className="mt-3 text-sm text-gray-600">
            No metrics yet. Upload CSV data to compute MRR.
          </p>
        )}
      </section>
    </main>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border p-4">
      <div className="text-xs text-gray-600">{label}</div>
      <div className="mt-1 text-lg font-semibold">{value}</div>
    </div>
  );
}
