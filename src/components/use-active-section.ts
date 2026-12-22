'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

// Tells which section of the home page is on screen, so the menu can mark it.
export function useActiveSection(ids: string[]) {
  const pathname = usePathname();
  const [active, setActive] = useState('');
  const key = ids.join(' ');

  useEffect(() => {
    // A section is active while it crosses a line at 40% of the window height.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((now) =>
            isIntersecting ? target.id : now === target.id ? '' : now
          );
        }
      },
      { rootMargin: '-40% 0px -60% 0px' }
    );
    for (const id of key.split(' ')) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => {
      observer.disconnect();
      setActive('');
    };
  }, [pathname, key]);

  return active;
}
