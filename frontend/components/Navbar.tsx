'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import GlassContainer from './GlassContainer';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <GlassContainer className="p-4 mb-6">
      <nav className="container mx-auto">
        <ul className="flex space-x-1 md:space-x-6 overflow-x-auto">
          <li>
            <Link 
              href="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap ${
                pathname === '/' 
                  ? 'bg-white bg-opacity-30 text-white' 
                  : 'text-gray-800 hover:bg-white hover:bg-opacity-20'
              }`}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link 
              href="/tasks" 
              className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap ${
                pathname === '/tasks' 
                  ? 'bg-white bg-opacity-30 text-white' 
                  : 'text-gray-800 hover:bg-white hover:bg-opacity-20'
              }`}
            >
              Tasks
            </Link>
          </li>
          <li>
            <Link 
              href="/tags" 
              className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap ${
                pathname === '/tags' 
                  ? 'bg-white bg-opacity-30 text-white' 
                  : 'text-gray-800 hover:bg-white hover:bg-opacity-20'
              }`}
            >
              Tags
            </Link>
          </li>
        </ul>
      </nav>
    </GlassContainer>
  );
}