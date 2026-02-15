import { Link } from "react-router-dom"

export default function Dashboard({ bugs = [] }) {
  const total = bugs.length
  const high = bugs.filter(b => b.severity === "High" || b.severity === "Critical").length
  const latest = bugs[0]?.createdAt
    ? new Date(bugs[0].createdAt).toLocaleDateString()
    : "—"

  return (
    <div className="space-y-8">

      <div>
        <h2 className="text-3xl font-bold">Dashboard</h2>
        <p className="text-gray-400 mt-2">
          Overview of your tracked bugs
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
          <p className="text-gray-400 text-sm">Total Bugs</p>
          <p className="text-3xl font-bold mt-2">{total}</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
          <p className="text-gray-400 text-sm">High Severity</p>
          <p className="text-3xl font-bold mt-2 text-red-400">{high}</p>
        </div>

        <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
          <p className="text-gray-400 text-sm">Latest Added</p>
          <p className="text-3xl font-bold mt-2">{latest}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Link
          to="/add"
          className="bg-blue-600 hover:bg-blue-700 p-6 rounded-xl text-center font-semibold"
        >
          Add New Bug
        </Link>

        <Link
          to="/bugs"
          className="bg-gray-800 hover:bg-gray-700 p-6 rounded-xl text-center font-semibold"
        >
          View Bugs
        </Link>
      </div>

    </div>
  )
}
