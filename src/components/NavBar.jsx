import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <div className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white">
          🐞 BugTracker
        </h1>

        <div className="flex gap-4">
          <Link
            to="/"
            className="px-4 py-2 rounded-lg hover:bg-gray-800"
          >
            Dashboard
          </Link>

          <Link
            to="/add"
            className="px-4 py-2 rounded-lg hover:bg-gray-800"
          >
            Add Bug
          </Link>

          <Link
            to="/bugs"
            className="px-4 py-2 rounded-lg hover:bg-gray-800"
          >
            Bugs
          </Link>
        </div>
      </div>
    </div>
  )
}
