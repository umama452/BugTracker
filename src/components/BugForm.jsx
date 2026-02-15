import { useState } from "react"

export default function BugForm({ onAddBug }) {
  const [form, setForm] = useState({
    title: "",
    error: "",
    fix: "",
    language: "",
    severity: "Medium"
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.title || !form.error || !form.fix) {
      alert("Please fill all required fields")
      return
    }

    const bugData = {
      ...form,
      createdAt: new Date().toISOString()
    }

    // safe call — prevents crash if prop missing
    if (onAddBug) {
      onAddBug(bugData)
    }

    alert("Bug saved ✅")

    // reset form
    setForm({
      title: "",
      error: "",
      fix: "",
      language: "",
      severity: "Medium"
    })
  }

  const inputStyle =
    "w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-2 focus:border-blue-500 outline-none"

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5"
    >
      <h2 className="text-xl font-semibold text-white">
        Add New Bug
      </h2>

      {/* Title */}
      <div>
        <label className="text-sm text-gray-400">Bug Title *</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. React state not updating"
          className={inputStyle}
        />
      </div>

      {/* Error */}
      <div>
        <label className="text-sm text-gray-400">Error Message *</label>
        <textarea
          name="error"
          value={form.error}
          onChange={handleChange}
          rows="3"
          placeholder="Paste error message"
          className={inputStyle}
        />
      </div>

      {/* Fix */}
      <div>
        <label className="text-sm text-gray-400">Fix / Solution *</label>
        <textarea
          name="fix"
          value={form.fix}
          onChange={handleChange}
          rows="4"
          placeholder="Explain how you solved it"
          className={inputStyle}
        />
      </div>

      {/* Language */}
      <div>
        <label className="text-sm text-gray-400">Technology</label>
        <select
          name="language"
          value={form.language}
          onChange={handleChange}
          className={inputStyle}
        >
          <option value="">Select</option>
          <option>JavaScript</option>
          <option>React</option>
          <option>Node</option>
          <option>Java</option>
          <option>Android</option>
          <option>Other</option>
        </select>
      </div>

      {/* Severity */}
      <div>
        <label className="text-sm text-gray-400">Severity</label>
        <select
          name="severity"
          value={form.severity}
          onChange={handleChange}
          className={inputStyle}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-medium transition"
      >
        Save Bug
      </button>
    </form>
  )
}
