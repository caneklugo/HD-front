import Navbar from '@/components/Navbar';

export default function AppShell({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-shell-main">{children}</main>
      <footer className="app-shell-footer">
        &copy; {new Date().getFullYear()} Huellitas Digitales. Todos los derechos reservados.
      </footer>
    </div>
  );
}

