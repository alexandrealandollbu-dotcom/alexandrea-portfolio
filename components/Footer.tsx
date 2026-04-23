export default function Footer() {
  return (
    <footer className="border-t border-[#ececec]" style={{ borderWidth: "0.5px" }}>
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <p className="text-xs text-muted tracking-wide">
          © {new Date().getFullYear()} Alexandrea Landoll
        </p>
        <p className="text-xs text-muted tracking-wide">
          Nashville, TN · Available for hire
        </p>
      </div>
    </footer>
  );
}
