export default function UploadPage() {
  return (
    <main className="p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Upload subscription events</h1>
        <p className="text-sm text-gray-600">
          Upload a CSV export (Stripe-like) to compute MRR and churn.
        </p>
      </div>

      <form
        action="/api/upload"
        method="post"
        encType="multipart/form-data"
        className="rounded-xl border p-6 space-y-4 max-w-xl"
      >
        <div className="space-y-2">
          <label className="text-sm font-medium">Workspace ID</label>
          <input
            name="workspaceId"
            placeholder="(we’ll auto-fill later)"
            className="w-full rounded-md border px-3 py-2 text-sm"
            required
          />
          <p className="text-xs text-gray-600">
            For now, paste your workspace ID from the homepage (we’ll remove this later).
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">CSV file</label>
          <input name="file" type="file" accept=".csv" required />
        </div>

        <button
          type="submit"
          className="rounded-md bg-black text-white px-4 py-2 text-sm"
        >
          Upload
        </button>
      </form>

      <p className="text-sm">
        Go to{" "}
        <a className="underline" href="/">
          Dashboard
        </a>{" "}
        to find your workspace ID.
      </p>
    </main>
  );
}
