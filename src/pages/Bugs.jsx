export default function Bugs({ bugs }) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Saved Bugs</h2>

      {bugs.length === 0 && (
        <p className="text-gray-400">No bugs yet</p>
      )}

      {bugs.map((b, i) => (
        <div key={i} className="bg-gray-900 border border-gray-800 p-5 rounded-xl">
          <h3 className="font-semibold">{b.title}</h3>
          <p className="text-red-400 mt-2">{b.error}</p>
          <p className="text-green-400 mt-2">{b.fix}</p>
        </div>
      ))}
    </div>
  )
}
