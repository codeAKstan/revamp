"use client";

interface EducationProps {
  data: any[];
  onChange: (data: any[]) => void;
}

export default function Education({ data, onChange }: EducationProps) {
  const handleAdd = () => {
    onChange([
      ...data,
      { school: "", degree: "", fieldOfStudy: "", startDate: "", endDate: "", description: "" },
    ]);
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
      {data.map((edu, index) => (
        <div key={index} className="bg-surface-container-lowest p-8 rounded-xl shadow-sm ring-1 ring-outline-variant/10 relative group border border-transparent hover:border-primary/20 transition-all">
          <button
            onClick={() => handleRemove(index)}
            className="absolute top-6 right-6 p-2 text-outline hover:text-error transition-colors"
          >
            <span className="material-symbols-outlined">delete</span>
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">School / University</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-4 flex items-center text-outline">
                  <span className="material-symbols-outlined text-xl">school</span>
                </span>
                <input
                  value={edu.school}
                  onChange={(e) => handleChange(index, "school", e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
                  placeholder="e.g. Stanford University"
                  type="text"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">Degree</label>
              <input
                value={edu.degree}
                onChange={(e) => handleChange(index, "degree", e.target.value)}
                className="w-full px-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
                placeholder="e.g. Bachelor of Science"
                type="text"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">Field of Study</label>
              <input
                value={edu.fieldOfStudy}
                onChange={(e) => handleChange(index, "fieldOfStudy", e.target.value)}
                className="w-full px-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
                placeholder="e.g. Computer Science"
                type="text"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">Start Date</label>
              <input
                value={edu.startDate}
                onChange={(e) => handleChange(index, "startDate", e.target.value)}
                className="w-full px-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
                type="date"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">End Date (or Expected)</label>
              <input
                value={edu.endDate}
                onChange={(e) => handleChange(index, "endDate", e.target.value)}
                className="w-full px-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
                type="date"
              />
            </div>
          </div>
        </div>
      ))}
      <div
        onClick={handleAdd}
        className="border-2 border-dashed border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center text-outline hover:border-primary hover:text-primary transition-all cursor-pointer bg-surface-container-low/30"
      >
        <span className="material-symbols-outlined text-4xl mb-2">add_circle</span>
        <span className="font-bold text-sm">Add Education</span>
      </div>
    </div>
  );
}
