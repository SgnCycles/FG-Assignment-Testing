export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="flex justify-center py-4 text-xs text-text font-orbitron">
      <p>&copy; {year} sgncycles &mdash; Catch Rob! Built for the TDD assignment.</p>
    </footer>
  );
}
