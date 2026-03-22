export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-on-surface-variant font-medium animate-pulse">Architecting your career...</p>
    </div>
  );
}
