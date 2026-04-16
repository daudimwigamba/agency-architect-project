export default function Header() {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-3xl font-bold">Dashboard Overview</h1>

      <div className="flex gap-3">
        <button className="bg-gray-200 px-3 py-2 rounded-2xl">
          Last 30 days
        </button>
        <button className="bg-blue-600 text-white px-3 py-2 rounded">
          Export data
        </button>
      </div>
    </div>
  );
}
