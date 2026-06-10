export default function Loading() {
  return (
    <div className="page-container animate-pulse">
      <div className="mb-12 text-center">
        <div className="mx-auto mb-3 h-4 w-48 rounded bg-slate-200" />
        <div className="mx-auto mb-4 h-10 w-full max-w-lg rounded bg-slate-200" />
        <div className="mx-auto h-5 w-full max-w-md rounded bg-slate-200" />
        <div className="mt-8 flex justify-center gap-3">
          <div className="h-11 w-36 rounded-lg bg-slate-200" />
          <div className="h-11 w-36 rounded-lg bg-slate-200" />
        </div>
      </div>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="mb-5 h-6 w-32 rounded bg-slate-200" />
          {[1, 2].map((item) => (
            <div key={item} className="mb-4 rounded-xl border border-slate-100 p-5">
              <div className="mb-3 h-5 w-3/4 rounded bg-slate-200" />
              <div className="mb-4 h-4 w-1/2 rounded bg-slate-200" />
              <div className="flex justify-between">
                <div className="h-7 w-24 rounded-full bg-slate-200" />
                <div className="h-9 w-20 rounded-lg bg-slate-200" />
              </div>
            </div>
          ))}
        </div>

        <div className="card p-6">
          <div className="mb-5 h-6 w-24 rounded bg-slate-200" />
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="mb-4 rounded-xl border border-slate-100 p-5">
              <div className="mb-3 h-5 w-3/4 rounded bg-slate-200" />
              <div className="mb-4 h-4 w-1/2 rounded bg-slate-200" />
              <div className="flex justify-between">
                <div className="h-7 w-24 rounded-full bg-slate-200" />
                <div className="h-9 w-20 rounded-lg bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
