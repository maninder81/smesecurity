import Link from "next/link";

interface PageHeroProps {
  title: string;
  description: string;
  back?: { href: string; label: string };
}

export function PageHero({ title, description, back }: PageHeroProps) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {back && (
          <Link
            href={back.href}
            className="mb-4 inline-block py-2 text-white/80 underline-offset-4 hover:text-white hover:underline"
          >
            {back.label}
          </Link>
        )}
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-white/80 sm:text-xl">{description}</p>
      </div>
    </section>
  );
}
