export default function Card({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition">
      <h2 className="font-bold text-lg">{title}</h2>
      {subtitle && (
        <p className="text-gray-500">{subtitle}</p>
      )}
    </div>
  );
}