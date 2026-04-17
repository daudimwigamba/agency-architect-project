import { Card, CardContent } from "@/components/ui/card"


export default function VolumeCard()
{
    return (
        <Card className="w-full md:w-64">
            <CardContent className="p-4">
             <p className="text-xs text-muted-foreground">
                WEEKLY VOLUME TREND
             </p>
             <h2 className="text-2xl font-bold mb-2">
                $1.2M
                <span className="text-green-500 text-sm ml-2">
                +12.4%
                </span>
             </h2>
            </CardContent>
        </Card>
    )
}