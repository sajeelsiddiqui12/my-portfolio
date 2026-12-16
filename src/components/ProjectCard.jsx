
function ProjectCard({ title, description, technology }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <h3 className="mb-2 text-xl font-semibold text-slate-900">{title}</h3>

      <p className="mb-4 leading-6 text-slate-600">{description}</p>

      <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">{technology}</span>

    </div>
  );
}

export default ProjectCard;
