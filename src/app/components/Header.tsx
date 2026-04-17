import { Button } from "@/components/ui/button";
import { Upload, Calendar } from "lucide-react";

export default function Header() {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-3xl font-bold">Dashboard Overview</h1>

      <div className="flex gap-3">
        <Button variant="outline">
          <Calendar className="w-4 h-4 mr-2"/>
          Last 30 days
        </Button>
        <Button>
          <Upload className="w-4 h-4 mr-2"/>
          Export data
        </Button>
      </div>
    </div>
  );
}
