export function ProjectVisual({ type }: { type: 'commerce' | 'dashboard' | 'landing' }) {
  return <div className={'project-visual ' + type} aria-hidden="true">
    <div className="visual-window"><div className="visual-bar"><i/><i/><i/><span/></div>
      {type === 'commerce' ? <div className="visual-shop"><div className="visual-shop-hero"><i/><i/><b/></div><div className="visual-products"><i/><i/><i/></div></div>
      : type === 'dashboard' ? <div className="visual-dashboard"><div className="visual-sidebar"><i/><i/><i/><i/></div><div className="visual-data"><i/><div className="visual-bars"><b/><b/><b/><b/><b/><b/><b/></div><div className="visual-stats"><i/><i/><i/></div></div></div>
      : <div className="visual-landing"><i/><i/><i/><b/></div>}
    </div>
  </div>;
}
