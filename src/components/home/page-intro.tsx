/** Inner page intro: title and one sentence, on white. */
export function PageIntro({ title, sub }: { title: string; sub: string }) {
  return (
    <section aria-labelledby="page-title" className="pt-12 pb-14 md:pt-20 md:pb-20">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-6">
        <h1 id="page-title" className="type-h1 col-span-12 lg:col-span-8">{title}</h1>
        <p className="type-lead col-span-12 text-muted lg:col-span-4 lg:self-end">{sub}</p>
      </div>
    </section>
  );
}
