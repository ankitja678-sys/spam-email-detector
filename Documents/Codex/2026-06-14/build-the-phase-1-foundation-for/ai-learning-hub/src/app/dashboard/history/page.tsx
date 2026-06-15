import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { supabase } from "@/src/lib/supabase";

export default async function HistoryPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const { data: chats, error } = await supabase
    .from("chat_messages")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="p-6">
        Error loading chat history.
      </div>
    );
  }

  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Chat History
      </h1>

      {!chats?.length && (
        <div className="border rounded-lg p-6">
          No chat history found.
        </div>
      )}

      <div className="space-y-4">
        {chats?.map((chat) => (
          <div
            key={chat.id}
            className="border rounded-lg p-4 shadow-sm"
          >
            <h3 className="font-bold mb-2">
              Question
            </h3>

            <p>{chat.message}</p>

            <h3 className="font-bold mt-4 mb-2">
              AI Response
            </h3>

            <p>{chat.response}</p>

            <p className="text-xs text-gray-500 mt-4">
              {new Date(
                chat.created_at
              ).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}