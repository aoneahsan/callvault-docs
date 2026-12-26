import {useEffect, useRef, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';

/** A table in a box of its own. When it is wider than the page, the box takes keyboard focus, so arrow keys scroll it. */
export default function ScrollTable({children}: {children?: ReactNode}): ReactNode {
  const box = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const watch = new ResizeObserver(() => setScrolls(el.scrollWidth > el.clientWidth));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const named = scrolls
    ? {role: 'group', tabIndex: 0, 'aria-label': translate({id: 'table.label', message: 'Table'})}
    : {};
  return (
    <div ref={box} className="table-scroll" {...named}>
      <table>{children}</table>
    </div>
  );
}
