const partners = [
  { name: "MIXX", value: 80 },
  { name: "SELCOM", value: 60 },
  { name: "MPESA", value: 40 },
  { name: "TPESA", value: 30 },
];

export default function List() {
  return (
  <div className="bg-white p-4 rounded-xl shadow">
    <h2 className="font-semibold mb-4">Partners</h2>
    {partners.map((p, i) => (
      <div key={i} className="mb-3">
        <div className="flex justify-between text-sm">
          <span>{p.name}</span>
          <span>{p.value}%</span>
        </div>
        <div className="w-full bg-gray-100 h2 rounded">
          <div
            className="bg-blue-600 h-2 rounded"
            style={{ width: `${p.value}%` }}
          />
        </div>
      </div>
    ))}
  </div>
  );
}
