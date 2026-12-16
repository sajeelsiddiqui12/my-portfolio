function Navbar({ name = "Sajeel Siddiqui" }) {
  return (
    <nav className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <a href="#home" className="text-lg font-bold tracking-tight text-slate-900">
          {name}<span className="text-indigo-600">.</span>
        </a>

        <ul className="flex flex-wrap gap-5 text-sm font-medium text-slate-600 sm:gap-7">
          <li><a className="transition hover:text-indigo-600" href="#home">Home</a></li>
          <li><a className="transition hover:text-indigo-600" href="#about">About</a></li>
          <li><a className="transition hover:text-indigo-600" href="#skills">Skills</a></li>
          <li><a className="transition hover:text-indigo-600" href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
