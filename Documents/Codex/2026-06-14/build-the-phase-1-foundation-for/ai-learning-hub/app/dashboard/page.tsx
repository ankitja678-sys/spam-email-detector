import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { supabase } from "@/src/lib/supabase";

export default async function DashboardPage() {
const { userId } = await auth();

if (!userId) {
redirect("/sign-in");
}

const { data: chats } = await supabase
.from("chat_messages")
.select("*")
.eq("user_id", userId);

const totalChats = chats?.length || 0;

const today = new Date().toISOString().split("T")[0];

const todayChats =
chats?.filter(
(chat) =>
chat.created_at &&
chat.created_at.startsWith(today)
).length || 0;

const remaining = Math.max(25 - todayChats, 0);

return ( <main className="p-6"> <h1 className="text-3xl font-bold mb-6">
AI Learning Hub Dashboard </h1>

```
  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
    <div className="border rounded-lg p-4 shadow">
      <h2 className="text-gray-500">Total Chats</h2>
      <p className="text-3xl font-bold">{totalChats}</p>
    </div>

    <div className="border rounded-lg p-4 shadow">
      <h2 className="text-gray-500">Today's Chats</h2>
      <p className="text-3xl font-bold">{todayChats}</p>
    </div>

    <div className="border rounded-lg p-4 shadow">
      <h2 className="text-gray-500">Remaining Today</h2>
      <p className="text-3xl font-bold">{remaining}</p>
    </div>

    <div className="border rounded-lg p-4 shadow">
      <h2 className="text-gray-500">Plan</h2>
      <p className="text-3xl font-bold">Free</p>
    </div>
  </div>
</main>
);
}
