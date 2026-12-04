type PageHeaderProps = {
  title: string;
  description?: string;
  eyebrow?: string;
};

export default function PageHeader({
  title,
  description,
  eyebrow,
}: PageHeaderProps) {
  return (
    <header>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
          {eyebrow}
        </p>
      )}

      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>

      {description && <p className="mt-3 text-slate-600">{description}</p>}
    </header>
  );
}
