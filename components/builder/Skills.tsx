"use client";

interface SkillsProps {
  data: any[];
  onChange: (data: any[]) => void;
}

export default function Skills({ data, onChange }: SkillsProps) {
  const handleAdd = () => {
    onChange([...data, { name: "", level: "Beginner" }]);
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {data.map((skill, index) => (
          <div key={index} className="flex items-center gap-3 bg-surface-container-low p-4 rounded-xl ring-1 ring-outline-variant/10">
            <div className="flex-1 space-y-2">
              <input
                value={skill.name}
                onChange={(e) => handleChange(index, "name", e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 p-0 text-on-surface font-semibold placeholder:text-outline"
                placeholder="Skill name (e.g. React)"
              />
              <select
                value={skill.level}
                onChange={(e) => handleChange(index, "level", e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 p-0 text-xs text-on-surface-variant font-medium"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
            <button
              onClick={() => handleRemove(index)}
              className="text-outline hover:text-error transition-colors"
            >
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>
        ))}
        <div
          onClick={handleAdd}
          className="border-2 border-dashed border-outline-variant rounded-xl p-4 flex items-center justify-center text-outline hover:border-primary hover:text-primary transition-all cursor-pointer min-h-[72px]"
        >
          <span className="material-symbols-outlined mr-2">add_circle</span>
          <span className="font-bold text-sm">Add Skill</span>
        </div>
      </div>
    </div>
  );
}
