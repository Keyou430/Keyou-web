'use client';

import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';

// 分类随详情页链接传递，刷新或新标签打开后仍可回到原列表。
export default function ProjectLink({ href, className, children }: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  const [query, setQuery] = useState('');
  useEffect(() => {
    const category = new URLSearchParams(location.search).get('category');
    if (category) setQuery(`?category=${encodeURIComponent(category)}`);
  }, []);

  return (
    <Link href={href === '/#projects' ? `/${query}#projects` : href + query} className={className}>
      {children}
    </Link>
  );
}
