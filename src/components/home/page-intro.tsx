import { SectionHead } from "@/components/ui/section-head";

/** Inner page intro: title and one sentence, centered. */
export function PageIntro({ title, sub }: { title: string; sub: string }) {
  return (
    <section aria-labelledby="page-title" className="pt-14 pb-14 md:pt-24 md:pb-20">
      <div className="page-x">
        <SectionHead id="page-title" as="h1" title={title} sub={sub} />
      </div>
    </section>
  );
}
