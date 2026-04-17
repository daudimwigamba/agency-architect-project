import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";


const transactions = [
  {
    entity: "MIXX FINANCIAL",
    id: "TXN-4920-A92",
    status: "SUCCESS",
    amount: "$125,000",
    timestamp: "Oct 24, 14:22",
  },
  {
    entity: "SELCOM DIRECT",
    id: "TXN-8812-b64",
    status: "PENDING",
    amount: "42,900.50",
    timestamp: "Oct 24,13:05",
  },
  {
    entity: "PayWay Gloabl",
    id: "TXN-2210-C11",
    status: "SUCCESS",
    amount: "$218,400",
    timestamp: "Oct 24, 12:48",
  },
];

export default function TransactionTable() {
  return (
      <Card>
        <CardContent className="p-4">
      <h2 className="text-lg font-semibold mb-4">Critical Transactions</h2>
      <Table>
        <TableHeader>
          <TableRow className="hover: bg-muted/50 transition">
            <TableHead>ENTITY</TableHead>
            <TableHead>TRANSACTION ID</TableHead>
            <TableHead>STATUS</TableHead>
            <TableHead>AMOUNT</TableHead>
            <TableHead>TIMESTAMPS</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {transactions.map((tx, i) => (
            <TableRow key={i} className="border-t">
              <TableCell>{tx.entity}</TableCell>
              <TableCell>{tx.id}</TableCell>
              <TableCell>
                <Badge variant="default">{tx.status}</Badge>
              </TableCell>
              <TableCell>{tx.amount}</TableCell>
              <TableCell>{tx.timestamp}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      </CardContent>
    </Card>
  );
}
