
import { Orders } from "@/components/dashboard/order";
import { getToken } from "@/lib/auth";
import { redirect } from "next/navigation";


export default async function Dashboard() {
  const token = await getToken();

  if (!token) {
    redirect("/login")
  }
  return <Orders token={token} />

}
