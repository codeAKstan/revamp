"use client";

interface PersonalInfoProps {
  data: any;
  onChange: (data: any) => void;
}

export default function PersonalInfo({ data, onChange }: PersonalInfoProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-on-surface-variant mb-2">Full Name</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-4 flex items-center text-outline">
              <span className="material-symbols-outlined text-xl">person</span>
            </span>
            <input
              name="fullName"
              value={data.fullName || ""}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
              placeholder="e.g. Alexander Rivera"
              type="text"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-on-surface-variant mb-2">Email Address</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-4 flex items-center text-outline">
              <span className="material-symbols-outlined text-xl">mail</span>
            </span>
            <input
              name="email"
              value={data.email || ""}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
              placeholder="e.g. alex.rivera@design.com"
              type="email"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-on-surface-variant mb-2">Phone Number</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-4 flex items-center text-outline">
              <span className="material-symbols-outlined text-xl">call</span>
            </span>
            <input
              name="phone"
              value={data.phone || ""}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
              placeholder="e.g. +1 415 555 0192"
              type="tel"
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-on-surface-variant mb-2">Location</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-4 flex items-center text-outline">
              <span className="material-symbols-outlined text-xl">location_on</span>
            </span>
            <input
              name="location"
              value={data.location || ""}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
              placeholder="e.g. San Francisco, CA"
              type="text"
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-on-surface-variant mb-2">Target Role</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-4 flex items-center text-outline">
              <span className="material-symbols-outlined text-xl">work</span>
            </span>
            <input
              name="targetRole"
              value={data.targetRole || ""}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg text-on-surface placeholder:text-outline transition-all"
              placeholder="e.g. Senior Product Designer"
              type="text"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
