import { useState } from 'react'
import { supabase } from '../supabaseClient'

function NoticeForm({ session, onNoticePosted }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [category, setCategory] = useState('general')
  const [loading, setLoading] = useState(false)

  const categories = ['academic', 'event', 'urgent', 'general']

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase
      .from('notices')
      .insert({
        title,
        body,
        category,
        user_id: session.user.id
      })

    if (!error) {
      setTitle('')
      setBody('')
      setCategory('general')
      onNoticePosted()
    }
    setLoading(false)
  }

  return (
    <div className="notice-form">
      <h3>Post a New Notice</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Notice body..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          rows="3"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat.toUpperCase()}</option>
          ))}
        </select>
        <button type="submit" disabled={loading}>
          {loading ? 'Posting...' : 'Post Notice'}
        </button>
      </form>
    </div>
  )
}

export default NoticeForm