export default function Sidebar() {
  return (
    <aside className="w-64 bg-black text-white p-5">
      <h2 className="text-xl font-bold mb-6">Dashboard</h2>

      <ul className="space-y-4">
        <li>Home</li>
        <li>Users</li>
        <li>Analytics</li>
        <li>Settings</li>
      </ul>
    </aside>
  );
}