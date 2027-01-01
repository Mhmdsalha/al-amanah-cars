type SectionHeadingProps = {
  badge?: string;
  description?: string;
  title: string;
};

export function SectionHeading({ badge, description, title }: SectionHeadingProps) {
  return (
    <div className="grid gap-3 text-start">
      {badge ? <p className="text-sm font-bold text-red-500">{badge}</p> : null}
      <h2 className="font-heading text-3xl font-bold text-white md:text-5xl">{title}</h2>
      {description ? <p className="max-w-2xl text-base leading-8 text-body-copy/75">{description}</p> : null}
    </div>
  );
}
