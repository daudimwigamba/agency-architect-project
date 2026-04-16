type Props = {
  title: string;
  value: string;
  change: string;
};

export default function Card({ title, value, change }: Props) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-xl font-bold">{value}</h2>
      <span className="text-green-500 text-sm">{change}</span>
    </div>
  );
}
