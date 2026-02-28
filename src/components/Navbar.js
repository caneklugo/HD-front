'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { clearToken, getToken } from '@/lib/auth';
import Button from '@/components/ui/Button';

function NavLink({ href, children }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link href={href} className={'nav-link ' + (active ? 'nav-link--active' : '')}>
      {children}
    </Link>
  );
}

export default function Navbar() {
  const router = useRouter();
  const token = typeof window !== 'undefined' ? getToken() : null;

  const logout = () => {
    clearToken();
    router.replace('/login');
    router.refresh();
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="navbar-logo">
          Huellitas Digitales
        </Link>
        <nav className="navbar-nav">
          <NavLink href="/">Perritos</NavLink>
          {token && <NavLink href="/admin">Admin</NavLink>}
          {!token && <NavLink href="/login">Login</NavLink>}
          {token && (
            <Button variant="secondary" type="button" onClick={logout}>
              Cerrar sesión
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}

