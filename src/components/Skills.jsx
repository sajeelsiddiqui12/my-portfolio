import { useEffect, useState } from "react";
import {
  BrainCircuit,
  Code2,
  Database,
  Globe2,
  PanelsTopLeft,
  Server,
  UsersRound,
  Wrench,
} from "lucide-react";

const skillIcons = [Code2, BrainCircuit, Database, PanelsTopLeft, Server, Wrench, Globe2, UsersRound];

function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadSkills() {
      try {
        const response = await fetch("/data-json/sajeel.json", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Could not load skills (${response.status}).`);
        }

        const data = await response.json();
        setSkills(data.skills ?? []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong while loading skills.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadSkills();
    return () => controller.abort();
  }, []);

  const visibleSkills = showAll ? skills : skills.slice(0, 4);

  return (
    <section id="skills" className="bg-slate-50 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
            My toolkit
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Skills &amp; strengths
          </h2>
          <p className="mt-3 leading-7 text-slate-600">
            A mix of technical foundations and practical tools I use to build for the web.
          </p>
        </div>

        {loading && <p className="py-8 text-slate-600">Loading skills…</p>}
        {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
        {!loading && !error && skills.length === 0 && (
          <p className="py-8 text-slate-600">No skills to show yet.</p>
        )}

        {!loading && !error && skills.length > 0 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visibleSkills.map((skill, index) => {
                const Icon = skillIcons[index % skillIcons.length];

                return (
                  <article
                    key={skill.id}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-950/5"
                  >
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                      <Icon size={21} aria-hidden="true" />
                    </div>
                    <h3 className="mb-4 text-lg font-semibold text-slate-900">{skill.category}</h3>
                    <ul className="flex flex-wrap gap-2">
                      {skill.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            {skills.length > 4 && (
              <div className="mt-9 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((previous) => !previous)}
                  aria-expanded={showAll}
                  className="rounded-lg border border-indigo-200 bg-white px-5 py-2.5 font-semibold text-indigo-700 shadow-sm transition hover:border-indigo-600 hover:bg-indigo-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  {showAll ? "Show Less" : "Show More"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default Skills;
