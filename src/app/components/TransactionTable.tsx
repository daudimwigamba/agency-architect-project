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
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="font-semibold mb-4">Critical Transactions</h2>
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-500 text-sm">
            <th>ENTITY</th>
            <th>TRANSACTION ID</th>
            <th>STATUS</th>
            <th>AMOUNT</th>
            <th>TIMESTAMPS</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx, i) => (
            <tr key={i} className="border-t">
              <td>{tx.entity}</td>
              <td>{tx.id}</td>
              <td className="text-green-600">{tx.status}</td>
              <td>{tx.amount}</td>
              <td>{tx.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
