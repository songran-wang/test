import { useState, useEffect } from 'react'

const API = '/api'

type Item = { id: number; title: string }

export default function App() {
  const [items, setItems] = useState<Item[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)

  const load = () => {
    fetch(`${API}/items`)
      .then((r) => r.json())
      .then((d) => setItems(d.items || []))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [])

  const add = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    fetch(`${API}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input.trim() }),
    })
      .then((r) => r.json())
      .then(() => {
        setInput('')
        load()
      })
  }

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>简易待办</h1>
      <form onSubmit={add} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入事项"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">添加</button>
      </form>
      {loading ? <p>加载中...</p> : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {items.map((it) => (
            <li key={it.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
              {it.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
