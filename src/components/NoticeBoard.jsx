import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import NoticeCard from './NoticeCard'
import NoticeForm from './NoticeForm'

function NoticeBoard({ session }) {
  const [notices, setNotices] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [dateFilter, setDateFilter] = useState('all')
  const [showPostForm, setShowPostForm] = useState(false)

  const categories = [
    { value: 'all', label: 'All Notices', icon: '📋' },
    { value: 'academic', label: 'Academic', icon: '📚' },
    { value: 'event', label: 'Events', icon: '🎉' },
    { value: 'urgent', label: 'Urgent', icon: '⚠️' },
    { value: 'general', label: 'General', icon: 'ℹ️' },
    { value: 'placement', label: 'Placement', icon: '💼' },
    { value: 'admin', label: 'Admin', icon: '⚙️' }
  ]

  const fetchNotices = async () => {
    setLoading(true)
    let query = supabase
      .from('notices')
      .select(`
        *,
        profiles!inner(email)
      `)
      .order('created_at', { ascending: false })
    
    const { data, error } = await query
    
    if (!error && data) {
      setNotices(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchNotices()

    const channel = supabase
      .channel('notices-channel')
      .on('postgres_changes', 
        { event: 'INSERT', schema: 'public', table: 'notices' },
        () => fetchNotices()
      )
      .on('postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'notices' },
        () => fetchNotices()
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  // Filter notices
  const filteredNotices = notices.filter(notice => {
    const matchesCategory = selectedCategory === 'all' || notice.category === selectedCategory
    const matchesSearch = searchQuery === '' || 
      notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.body.toLowerCase().includes(searchQuery.toLowerCase())
    
    // Date filter logic
    let matchesDate = true
    if (dateFilter !== 'all') {
      const noticeDate = new Date(notice.created_at)
      const now = new Date()
      const daysDiff = (now - noticeDate) / (1000 * 60 * 60 * 24)
      
      if (dateFilter === 'week') matchesDate = daysDiff <= 7
      else if (dateFilter === 'month') matchesDate = daysDiff <= 30
      else if (dateFilter === 'year') matchesDate = daysDiff <= 365
    }
    
    return matchesCategory && matchesSearch && matchesDate
  })

  const totalRecords = filteredNotices.length
  const totalPages = Math.ceil(totalRecords / 10)

  return (
    <div className="notice-board-container">
      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>Important Notices</h1>
          <p>From Director, Clerks, DODW & University Administration</p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="filters-bar">
        <div className="filters-container">
          <div className="filter-group">
            <label>📅 Date Filter</label>
            <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
              <option value="all">All Time</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
              <option value="year">Last Year</option>
            </select>
          </div>

          <div className="filter-group search-group">
            <label>🔍 Search Notices</label>
            <input 
              type="text" 
              placeholder="Search by title or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {session && (
            <button className="post-notice-btn" onClick={() => setShowPostForm(!showPostForm)}>
              {showPostForm ? '✖ Cancel' : '+ Post New Notice'}
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat.value}
              className={`category-tab ${selectedCategory === cat.value ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.value)}
            >
              <span className="tab-icon">{cat.icon}</span>
              <span className="tab-label">{cat.label}</span>
              {cat.value !== 'all' && (
                <span className="tab-count">
                  {notices.filter(n => n.category === cat.value).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Post Form (Conditional) */}
      {showPostForm && session && (
        <div className="post-form-container">
          <NoticeForm session={session} onNoticePosted={() => {
            fetchNotices()
            setShowPostForm(false)
          }} />
        </div>
      )}

      {/* Notices Table */}
      <div className="notices-table-container">
        <div className="table-header">
          <h3>All Notices</h3>
          <div className="table-stats">
            <span>📊 Total Records: {totalRecords}</span>
            <span>📄 Total Pages: {totalPages || 1}</span>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading notices...</p>
          </div>
        ) : filteredNotices.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h4>No notices found</h4>
            <p>Try adjusting your filters or check back later</p>
          </div>
        ) : (
          <div className="notices-table">
            <div className="table-grid">
              {/* Table Header */}
              <div className="table-row header-row">
                <div className="col-sno">#</div>
                <div className="col-department">Department</div>
                <div className="col-title">Notice Title</div>
                <div className="col-category">Category</div>
                <div className="col-date">Posted Date</div>
                <div className="col-actions">Actions</div>
              </div>

              {/* Table Body */}
              {filteredNotices.map((notice, index) => (
                <NoticeCard 
                  key={notice.id} 
                  notice={notice} 
                  session={session}
                  index={index + 1}
                  onDelete={() => fetchNotices()}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default NoticeBoard