import { ClassCard } from "../../components/ui/ClassCard";

export function ClassesDashboard() {
  return (
    <>
      <section className="w-full h-full max-h-screen flex flex-col mt-8">
        <div className="w-full h-full px-4 py-2">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">Your Classes:</h2>
        </div>
        <article className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] auto-rows-[250px] gap-4 w-full h-full overflow-y-auto px-4 py-2">
          {Array.from({ length: 22 }, (_, i) => (
            <ClassCard key={i} />
          ))}
        </article>
      </section>

      <section className="w-full h-full max-h-screen flex flex-col mt-8 sm:w-3/6 md:w-3/6 lg:w-1/4 xl:w-3/6">
        <div className="w-full h-full px-4 py-2">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">Recent Activity:</h2>
            <p className="text-sm text-stone-600">No recent activity.</p>
        </div>
      </section>
    </>
  );
}