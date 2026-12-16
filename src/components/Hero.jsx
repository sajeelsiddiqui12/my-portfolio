import { ArrowDown, Code2, Mail, MapPin, UsersRound } from "lucide-react";

function Hero({ profile }) {
  if (!profile) return null;

  const contactLinks = [
    {
      label: "GitHub",
      href: profile.socials.github,
      icon: Code2,
      external: true,
    },
    {
      label: "LinkedIn",
      href: profile.socials.linkedin,
      icon: UsersRound,
      external: true,
    },
    {
      label: "Email me",
      href: `mailto:${profile.socials.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <section id="home" className="relative isolate overflow-hidden bg-slate-950 text-white">
      <div className="absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute -bottom-48 left-1/3 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="mx-auto grid min-h-[620px] max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.3fr_0.7fr]">
        <div id="about" className="order-2 space-y-7 md:order-1">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
              Hello, I’m
            </p>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-2xl font-semibold text-indigo-200 sm:text-3xl">
              {profile.role}
            </p>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-300">{profile.description}</p>
          {profile.tagline && (
            <p className="max-w-xl border-l-2 border-cyan-300 pl-4 text-base font-medium text-cyan-100">
              {profile.tagline}
            </p>
          )}

          {profile.location && (
            <p className="flex items-center gap-2 text-sm text-slate-400">
              <MapPin size={17} aria-hidden="true" />
              {profile.location}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            {contactLinks.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-4 py-3 font-medium text-white transition hover:border-cyan-300/50 hover:bg-white/15"
              >
                <Icon size={18} aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>

          <a
            href="#skills"
            className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-cyan-300 transition hover:text-white"
          >
            Explore my skills <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="order-1 flex justify-center md:order-2">
          <div className="relative rounded-full bg-gradient-to-br from-cyan-300 via-indigo-400 to-violet-500 p-1.5 shadow-2xl shadow-indigo-950/60">
            <img
              className="h-56 w-56 rounded-full border-4 border-slate-950 object-cover sm:h-72 sm:w-72"
              src={profile.image}
              alt={profile.name}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
