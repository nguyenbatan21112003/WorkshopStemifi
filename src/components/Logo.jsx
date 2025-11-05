export function Logo({ className = "", showText = true }) {
  return (
    <div className={`logo-container ${className}`}>
      <img src="/logo.png" alt="STEMIFI MAKERS Logo" className="logo-icon" />
      {showText && <span className="logo-text">STEMIFI MAKERS</span>}
    </div>
  )
}

