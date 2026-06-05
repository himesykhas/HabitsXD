function LoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A0A0F] text-white">
      <div className="flex flex-col items-center gap-3 rounded-[24px] border border-white/10 bg-[#111118] p-8 shadow-glow">
        <div className="h-4 w-40 animate-pulse rounded-full bg-white/10" />
        <div className="h-4 w-60 animate-pulse rounded-full bg-white/10" />
        <div className="h-4 w-32 animate-pulse rounded-full bg-white/10" />
      </div>
    </div>
  );
}

export default LoadingFallback;
