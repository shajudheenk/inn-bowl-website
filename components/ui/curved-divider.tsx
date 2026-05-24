export function CurvedDivider() {
  return (
    <div
      className="absolute -bottom-1 left-0 right-0 h-16 bg-background md:h-20"
      style={{
        clipPath: "ellipse(70% 100% at 50% 100%)",
      }}
    />
  )
}
