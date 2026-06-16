type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function TeamPage({
  params,
}: Props) {
  const { id } = await params;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">
        Team ID: {id}
      </h1>
    </div>
  );
}