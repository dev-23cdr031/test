export function GreenTheme({ children, className }) {
  return (
    <div
      className={className}
      style={{
        "--background": "#F7FBF8",
        "--foreground": "#0B1B13",
        "--primary": "#0B7D3B",
        "--primary-foreground": "#F7FBF8",
        "--accent": "#22C55E",
        "--accent-foreground": "#0B1B13",
        "--card": "#FFFFFF",
        "--muted": "#F7FBF8",
        "--radius": "0.6rem",
      }}
    >
      {children}
    </div>
  )
}
