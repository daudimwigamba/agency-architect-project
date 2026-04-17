import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";


export default function FilterBar()
{
    return (
        <div className="bg-card border rounded-xl p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Input placeholder="TXN-0000000" />
                <Input placeholder="All Types"/>
                <Input placeholder="All Partners"/> 
                <Input placeholder="Date Range"/>
            </div>
            <div className="mt-4">
                <Button>Apply</Button>
            </div>
        </div>
    )
}