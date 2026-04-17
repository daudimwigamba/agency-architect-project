import { Card, CardContent } from "@/components/ui/card";


const partners = [
  { name: "MIXX", value: 80 },
  { name: "SELCOM", value: 60 },
  { name: "MPESA", value: 40 },
  { name: "TPESA", value: 30 },
];

export default function List() {
  return (
    <Card>
    <CardContent className="p-6">
    <h2 className="font-semibold mb-4">Partners</h2>
    {partners.map((p, i) => (
      <div key={i} className="mb-3">
        <div className="flex justify-between text-sm">
          <span>{p.name}</span>
          <span>{p.value}%</span>
        </div>
        <div className="w-full bg-muted h2 rounded">
          <div
            className="bg-primary h-2 rounded"
            style={{ width: `${p.value}%` }}
          />
        </div>
      </div>
    ))}
    </CardContent>
    </Card>
  );
}
