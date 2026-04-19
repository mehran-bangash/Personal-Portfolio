export default function Loading() {
  return (
    <main className="min-h-screen bg-[#070b14] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-cyan-500/20 border-t-cyan-500 animate-spin" />
        <p className="text-sm text-slate-500 font-mono">Loading...</p>
      </div>
    </main>
  );
}
