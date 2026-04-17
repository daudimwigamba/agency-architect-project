import {
  Table,
  TableBody,
  TableRow,
  TableHead,
  TableHeader,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const data = [
  {
    id: "TXN-849201",
    date: "Oct 24, 2023",
    partner: "MIXX",
    type: "Deposit",
    amount: "$12,400",
    charges: "$24",
    status: "Completed",
  },
  {
    id: "TXN-849202",
    date: "Oct 24, 2023",
    partner: "SELCOM",
    type: "Withdrawal",
    amount: "$3,250",
    charges: "$12.50",
    status: "Processing",
  },
  {
    id: "TXN-849203",
    date: "Oct 24, 2023",
    partner: "MIXX",
    type: "Deposit",
    amount: "$42,000",
    charges: "$84",
    status: "Failed",
  },
];

export default function TransactionsTable() {
  return (
    <Card>
      <CardContent className="p-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Charges</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((tx, i) => (
              <TableRow key={i} className="hover: bg-muted/50">
                <TableCell className="text-blue-600 font-medium">
                  {tx.id}
                </TableCell>
                <TableCell>{tx.date}</TableCell>
                <TableCell>{tx.partner}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{tx.type}</Badge>
                </TableCell>
                <TableCell>{tx.amount}</TableCell>
                <TableCell>{tx.charges}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{tx.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
