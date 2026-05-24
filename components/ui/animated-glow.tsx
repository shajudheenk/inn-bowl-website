export function AnimatedGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-glow-1 absolute -left-20 -top-20 h-80 w-80 rounded-full bg-primary blur-[100px] md:h-[400px] md:w-[400px]" />
      <div className="animate-glow-2 absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-orange blur-[120px] md:h-[500px] md:w-[500px]" />
      <div className="animate-glow-3 absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red blur-[80px] md:h-80 md:w-80" />
    </div>
  )
}
