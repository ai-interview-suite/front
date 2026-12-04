type SectionHeaderProps = {
  title: string;
  description?: string;
};

export default function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
      {description && (
        <p className="mx-auto mt-3 max-w-xl text-slate-600">{description}</p>
      )}
    </div>
  );
}
