export default function RecipesSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="h-96 animate-pulse rounded-3xl bg-white/10" />
      ))}
    </div>
  );
}
