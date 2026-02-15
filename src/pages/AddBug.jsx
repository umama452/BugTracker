import BugForm from "../components/BugForm"

export default function AddBug({ onAddBug }) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Add Bug</h2>
      <BugForm onAddBug={onAddBug} />
    </div>
  )
}
