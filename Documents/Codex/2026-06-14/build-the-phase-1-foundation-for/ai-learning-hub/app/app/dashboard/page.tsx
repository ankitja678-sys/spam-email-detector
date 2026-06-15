import { auth } from "@clerk/nextjs/server";

export default async function DashboardPage() {
  const { userId } = await auth();

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border rounded-lg p-4">
          <h2 className="font-bold">
            User ID
          </h2>

          <p>{userId}</p>
        </div>

        <div className="border rounded-lg p-4">
          <h2 className="font-bold">
            Plan
          </h2>

          <p>Free</p>
        </div>

        <div className="border rounded-lg p-4">
          <h2 className="font-bold">
            Daily Limit
          </h2>

          <p>25 Messages</p>
        </div>
      </div>
    </div>
  );
}