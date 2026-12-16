function Footer({ profile }) {
  const email = profile?.socials?.email ?? "sajeelsiddiqui12@gmail.com";

  return (
    <footer id="contact" className="bg-slate-950 px-6 py-8 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="text-sm">© {new Date().getFullYear()} {profile?.name ?? "Sajeel Siddiqui"}</p>
        <a className="text-sm transition hover:text-cyan-300" href={`mailto:${email}`}>
          {email}
        </a>
      </div>
    </footer>
  );
}

export default Footer;
