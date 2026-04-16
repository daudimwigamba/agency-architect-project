export default function NavigationBar() {
  return (
    <aside className="w-64 bg-white p-5 shadow">
      <h2 className="text-xl font-bold mb-6">MHB Project</h2>
      <ul className="space-y-4">
        <li className="font-semibold text-blue-500">Dashboard</li>
        <li>Transaction</li>
        <li>Analytics</li>
        <li>Partner Balances</li>
        <li>Admin</li>
      </ul>
    </aside>
  );
}
