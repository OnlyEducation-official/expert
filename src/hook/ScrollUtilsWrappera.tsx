'use client';

import { Element, scroller } from 'react-scroll';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function ScrollUtilsWrapper({
  children,
  name,
  offset,
}: {
  children: React.ReactNode;
  name: string;
  offset?: number;
}) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const target = searchParams.get('to');

  useEffect(() => {
    if (!target) return;

    scroller.scrollTo(target, {
      smooth: true,
      duration: 500,
      offset: offset || 0,
    });

    router.replace(pathname, { scroll: false });
  }, [target, pathname, router, offset]);

  return <Element name={name}>{children}</Element>;
}
