import Link from "next/link";
export function GestureCaseLinks(){return <div className="gesture-case-links">
 <h2>Gesture Interaction Implementation</h2>
 <p>Based on the above design principles, we applied the research outcomes to several high-frequency interaction scenarios.</p>
 <div className="gesture-case-grid">
  <Link href="/projects/xreal/gesture-interaction/input-model"><h3>Window Adjustment <span aria-hidden="true">↗</span></h3><div className="case-preview"><img src="/images/xreal/1/e460e.png" alt="Gesture-based window adjustment" /></div></Link>
  <Link href="/projects/xreal/gesture-interaction/quick-menu"><h3>Global Menu <span aria-hidden="true">↗</span></h3><div className="case-preview menu-preview"><img src="/images/xreal/menu/ba024.png" alt="Gesture-based spatial menu" /></div></Link>
 </div>
</div>;}
