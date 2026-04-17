"use client"
import { LayoutDashboard, BarChart, Users, DollarSign, Coins } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";


export default function NavigationBar() {

  const pathname = usePathname();

  return (
    <aside className="hidden md:block w-64 bg-white p-5 shadow">
      <h2 className="text-xl font-bold mb-6">MHB Project</h2>
      <ul className="space-y-4">
        <li className="flex items-center gap-2 font-medium">
          <LayoutDashboard size={18}/>
          <Link href="/">Dashboard</Link>
          </li>
        <li className="flex items-center gap-2">
          <DollarSign size={18}/>
          <Link href="/transactions" className={clsx("flex items-center gap-2", pathname === "/transactions" && "text-blue-600 font-semibold")}>Transactions</Link>
        </li>
        <li className="flex items-center gap-2">
          <BarChart size={18}/>
          <Link href="/analytics" className={clsx("flex items-center gap-2", pathname === "/analytics" && "text-blue-600 font-semibold")}>Analytics</Link>
        </li>
        <li className="flex items-center gap-2">
          <Coins size={18}/>
          <Link href="/partner-balances" className={clsx("flex items-center gap-2", pathname === "/partner-balances" && "text-blue-600 font-semibold")}>Partner Balances</Link>
          </li>
        <li className="flex items-center gap-2">
          <Users size={18}/>
          <Link href="/admin" className={clsx("flex items-center gap-2", pathname === "/admin" && "text-blue-600 font-semibold")}>Admin</Link>
        </li>
      </ul>
    </aside>
  );
}
