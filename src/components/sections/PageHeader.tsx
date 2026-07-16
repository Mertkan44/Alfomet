import { Container } from "@/components/ui/Container";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="bg-brand-black py-14 lg:py-20">
      <Container className="flex flex-col gap-3">
        <span className="text-sm font-bold tracking-widest text-brand-red">
          {eyebrow}
        </span>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl text-sm text-white/60">{description}</p>
        )}
      </Container>
    </section>
  );
}
