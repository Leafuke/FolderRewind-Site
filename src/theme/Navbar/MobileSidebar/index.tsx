import {useEffect} from 'react';
import {useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import MobileSidebar from '@theme-original/Navbar/MobileSidebar';

export default function AccessibleSidebar() {
  const {shown, toggle} = useNavbarMobileSidebar();
  useEffect(() => {
    const drawer = document.querySelector<HTMLElement>('.navbar-sidebar');
    if (!shown || !drawer) return;
    const button = document.querySelector<HTMLButtonElement>('.navbar__toggle');
    const path = window.location.pathname;
    // Infima transitions visibility, so focus after the drawer is painted.
    const close = drawer.querySelector<HTMLElement>('.navbar-sidebar__close');
    let frame = requestAnimationFrame(function enter() {
      if (getComputedStyle(drawer!).visibility === 'hidden') {
        frame = requestAnimationFrame(enter);
      } else if (document.activeElement === button || document.activeElement === document.body) {
        close?.focus({preventScroll: true});
      }
    });
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        toggle();
      }
      if (e.key !== 'Tab') return;
      const items = Array.from(drawer!.querySelectorAll<HTMLElement>('a[href],button:not(:disabled)'))
        .filter(el => el.tabIndex >= 0 && !el.closest('[inert]') && el.getClientRects().length);
      const first = items[0];
      const last = items.at(-1);
      if (first && last && document.activeElement === (e.shiftKey ? first : last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleKey);
      if (window.location.pathname === path) button?.focus({preventScroll: true});
    };
  }, [shown, toggle]);
  return <MobileSidebar />;
}
