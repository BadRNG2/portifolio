'use client';

import Link from "next/link";
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: 'Home', href: '/'},
  {
    name: 'Projects',
    href: '/projects',
  },
  { name: 'Resume', href: '/resume'},
];

export default function TopNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex h-16 w-full items-center justify-center space-x-4 bg-zinc-900/70 px-6 backdrop-blur-md">
      {links.map((link) => {
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'text-xl font-semibold px-3 py-2 rounded-md transition duration-200 hover:bg-sky-100 hover:text-blue-600',
              {
                'bg-white text-black': pathname === link.href,
              },
            )}>
            <p className="block">{link.name}</p>
          </Link>
        );
      })}
    </nav>
  );
}