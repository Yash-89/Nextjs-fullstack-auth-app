export default async function ProfileBadge({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <span className="p-2 ml-2 rounded bg-orange-500 text-black">{id}</span>
  );
}