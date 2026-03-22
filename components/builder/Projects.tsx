"use client";

interface ProjectsProps {
  data: any[];
  onChange: (data: any[]) => void;
}

export default function Projects({ data, onChange }: ProjectsProps) {
  const handleAdd = () => {
    onChange([...data, { title: "", description: "", link: "" }]);
  };

  const handleRemove = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const handleChange = (index: number, field: string, value: string) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      {data.map((project, index) => (
        <div key={index} className="bg-surface-container-lowest p-8 rounded-xl shadow-sm ring-1 ring-outline-variant/10 relative group border border-transparent hover:border-primary/20 transition-all">
          <button
            onClick={() => handleRemove(index)}
            className="absolute top-6 right-6 p-2 text-outline hover:text-error transition-colors"
          >
            <span className="material-symbols-outlined">delete</span>
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-on-surface-variant mb-2 font-label">Project Title</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-4 flex items-center text-outline">
                  <span className="material-symbols-outlined text-xl">article</span>
                </span>
                <input
                  value={project.title}
                  onChange={(e) => handleChange(index, "title", e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
                  placeholder="e.g. Precision Architect AI"
                  type="text"
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-on-surface-variant mb-2 font-label">Description</label>
              <textarea
                value={project.description}
                onChange={(e) => handleChange(index, "description", e.target.value)}
                className="w-full px-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all resize-none"
                placeholder="Briefly describe the project and your impact..."
                rows={4}
              ></textarea>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-on-surface-variant mb-2 font-label">Project Link (Optional)</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-4 flex items-center text-outline">
                  <span className="material-symbols-outlined text-xl">link</span>
                </span>
                <input
                  value={project.link}
                  onChange={(e) => handleChange(index, "link", e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
                  placeholder="e.g. https://github.com/..."
                  type="url"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
      <div
        onClick={handleAdd}
        className="border-2 border-dashed border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center text-outline hover:border-primary hover:text-primary transition-all cursor-pointer bg-surface-container-low/30"
      >
        <span className="material-symbols-outlined text-4xl mb-2">add_circle</span>
        <span className="font-bold text-sm">Add Project</span>
      </div>
    </div>
  );
}
