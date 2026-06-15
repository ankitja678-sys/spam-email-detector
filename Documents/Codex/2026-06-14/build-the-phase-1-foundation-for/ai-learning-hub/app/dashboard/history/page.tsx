export default function DashboardPage() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="border rounded-lg p-4">
          <h2 className="font-semibold">Total Chats</h2>
          <p className="text-2xl font-bold">0</p>
        </div>

        <div className="border rounded-lg p-4">
          <h2 className="font-semibold">Used Today</h2>
          <p className="text-2xl font-bold">0</p>
        </div>

        <div className="border rounded-lg p-4">
          <h2 className="font-semibold">Remaining</h2>
          <p className="text-2xl font-bold">25</p>
        </div>

        <div className="border rounded-lg p-4">
          <h2 className="font-semibold">Plan</h2>
          <p className="text-2xl font-bold">Free</p>
        </div>
      </div>
    </main>
  );
}