import { Link } from "react-router-dom"

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold">Dashboard</h2>
        <p className="text-gray-400 mt-2">
          Track, save and search your debugging solutions
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Link
          to="/add"
          className="bg-gray-900 border border-gray-800 p-8 rounded-2xl hover:border-blue-500 transition"
        >
          <h3 className="text-xl font-semibold mb-2">
            Add New Bug
          </h3>
          <p className="text-gray-400">
            Save error messages and their fixes
          </p>
        </Link>

        <Link
          to="/bugs"
          className="bg-gray-900 border border-gray-800 p-8 rounded-2xl hover:border-green-500 transition"
        >
          <h3 className="text-xl font-semibold mb-2">
            View Bugs
          </h3>
          <p className="text-gray-400">
            Browse your saved solutions
          </p>
        </Link>
      </div>
    </div>
  )
}
