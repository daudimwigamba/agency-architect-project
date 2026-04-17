import { Card, CardContent } from "@/components/ui/card";

type Props = {
  title: string;
  value: string;
  change: string;
};

export default function StatCard({ title, value, change }: Props) {
  return (
      <Card>
        <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">{title}</p>
            <h2 className="text-2xl font-bold tracking-tight">{value}</h2>
            <span className="text-green-500 text-sm font-medium">{change}</span>
        </CardContent>
      </Card>
  );
}
