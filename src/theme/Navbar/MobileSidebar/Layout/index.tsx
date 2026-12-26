import {useEffect, useRef, type ReactNode} from 'react';
import {useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import Layout from '@theme-original/Navbar/MobileSidebar/Layout';
import type LayoutType from '@theme/Navbar/MobileSidebar/Layout';
import type {WrapperProps} from '@docusaurus/types';

type Props = WrapperProps<typeof LayoutType>;

/**
 * The phone menu with the keyboard behaviour of a dialog: focus moves in when it opens, stays inside while it is open,
 * Escape closes it, and focus goes back to the button that opened it.
 */
export default function LayoutWrapper(props: Props): ReactNode {
  const {shown, toggle} = useNavbarMobileSidebar();
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const menu = holder.current;
    if (!shown || !menu) return undefined;
    // The menu is hidden until its opening transition starts, and a hidden button can't take focus.
    const enter = setTimeout(() => menu.querySelector<HTMLElement>('.navbar-sidebar__close')?.focus(), 60);
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        toggle();
        return;
      }
      if (event.key !== 'Tab') return;
      const stops = [...menu.querySelectorAll<HTMLElement>('a[href], button, input, [tabindex="0"]')].filter(
        (stop) => stop.closest('[inert]') === null && stop.offsetParent !== null,
      );
      const first = stops[0];
      const last = stops.at(-1);
      const edge = event.shiftKey ? first : last;
      if (document.activeElement === edge || !menu.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(enter);
      document.removeEventListener('keydown', onKey);
      document.querySelector<HTMLElement>('.navbar__toggle')?.focus();
    };
  }, [shown, toggle]);

  return (
    <div ref={holder}>
      <Layout {...props} />
    </div>
  );
}
