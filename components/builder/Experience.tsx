"use client";

interface ExperienceProps {
  data: any[];
  onChange: (data: any[]) => void;
}

export default function Experience({ data, onChange }: ExperienceProps) {
  const handleAdd = () => {
    onChange([
      ...data,
      { jobTitle: "", companyName: "", location: "", startDate: "", endDate: "", isCurrent: false, description: "" },
    ]);
  };

  const handleRemove = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const handleChange = (index: number, field: string, value: any) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      {data.map((exp, index) => (
        <div key={index} className="bg-surface-container-lowest p-8 rounded-xl shadow-sm ring-1 ring-outline-variant/10 relative group border border-transparent hover:border-primary/20 transition-all">
          <button
            onClick={() => handleRemove(index)}
            className="absolute top-6 right-6 p-2 text-outline hover:text-error transition-colors"
          >
            <span className="material-symbols-outlined">delete</span>
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">Job Title</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-4 flex items-center text-outline">
                  <span className="material-symbols-outlined text-xl">work</span>
                </span>
                <input
                  value={exp.jobTitle}
                  onChange={(e) => handleChange(index, "jobTitle", e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
                  placeholder="e.g. Software Engineer"
                  type="text"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">Company Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-4 flex items-center text-outline">
                  <span className="material-symbols-outlined text-xl">corporate_fare</span>
                </span>
                <input
                  value={exp.companyName}
                  onChange={(e) => handleChange(index, "companyName", e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
                  placeholder="e.g. Google"
                  type="text"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">Location</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-4 flex items-center text-outline">
                  <span className="material-symbols-outlined text-xl">location_on</span>
                </span>
                <input
                  value={exp.location}
                  onChange={(e) => handleChange(index, "location", e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
                  placeholder="e.g. New York, NY"
                  type="text"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">Start Date</label>
              <input
                value={exp.startDate}
                onChange={(e) => handleChange(index, "startDate", e.target.value)}
                className="w-full px-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
                type="date"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">End Date</label>
              <input
                value={exp.endDate}
                onChange={(e) => handleChange(index, "endDate", e.target.value)}
                disabled={exp.isCurrent}
                className="w-full px-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all disabled:opacity-50"
                type="date"
              />
              <label className="flex items-center gap-2 mt-3 cursor-pointer">
                <input
                  checked={exp.isCurrent}
                  onChange={(e) => handleChange(index, "isCurrent", e.target.checked)}
                  className="rounded border-outline-variant text-primary focus:ring-primary"
                  type="checkbox"
                />
                <span className="text-xs font-medium text-on-surface-variant">I currently work here</span>
              </label>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">Description & Key Achievements</label>
              <textarea
                value={exp.description}
                onChange={(e) => handleChange(index, "description", e.target.value)}
                className="w-full px-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all resize-none"
                placeholder="Managed a team of 5 designers and increased user retention by 24%..."
                rows={4}
              ></textarea>
            </div>
          </div>
        </div>
      ))}
      <div
        onClick={handleAdd}
        className="border-2 border-dashed border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center text-outline hover:border-primary hover:text-primary transition-all cursor-pointer bg-surface-container-low/30"
      >
        <span className="material-symbols-outlined text-4xl mb-2">add_circle</span>
        <span className="font-bold text-sm">Add Experience</span>
      </div>
    </div>
  );
}
