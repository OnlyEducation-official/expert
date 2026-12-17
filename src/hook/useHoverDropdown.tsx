import { useRef, useState } from 'react';

export default function useHoverDropdown(animationDuration = 300, closeDelay = 200) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const timer = useRef<NodeJS.Timeout | null>(null);

  const openMenu = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(true);
    setVisible(true);
  };

  const closeMenu = () => {
    timer.current = setTimeout(() => {
      setVisible(false);
      setTimeout(() => setOpen(false), animationDuration);
    }, closeDelay);
  };

  return { open, visible, openMenu, closeMenu };
}
