import { supabase } from '../supabaseClient'

function NoticeCard({ notice, session, index, onDelete }) {
  const isAuthor = session?.user?.id === notice.user_id

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this notice?')) {
      const { error } = await supabase
        .from('notices')
        .delete()
        .eq('id', notice.id)
      
      if (!error) onDelete()
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }
  }

  const { date, time } = formatDate(notice.created_at)

  const getDepartmentIcon = () => {
    const icons = {
      academic: '📚',
      event: '🎉',
      urgent: '⚠️',
      general: 'ℹ️',
      placement: '💼',
      admin: '⚙️'
    }
    return icons[notice.category] || '📢'
  }

  const getDepartmentName = () => {
    const names = {
      academic: 'Academic Office',
      event: 'Events Council',
      urgent: 'Administration',
      general: 'General Section',
      placement: 'Placement Office',
      admin: 'Admin Infosight'
    }
    return names[notice.category] || 'University'
  }

  return (
    <div className="table-row notice-row">
      <div className="col-sno">
        <span className="sno-badge">{index}</span>
      </div>
      
      <div className="col-department">
        <div className="department-info">
          <span className="dept-icon">{getDepartmentIcon()}</span>
          <span className="dept-name">{getDepartmentName()}</span>
        </div>
      </div>
      
      <div className="col-title">
        <div className="title-info">
          <strong>{notice.title}</strong>
          <p className="title-preview">{notice.body.substring(0, 80)}...</p>
        </div>
      </div>
      
      <div className="col-category">
        <span className={`category-badge ${notice.category}`}>
          {notice.category.toUpperCase()}
        </span>
      </div>
      
      <div className="col-date">
        <div className="date-info">
          <span className="date-day">{date}</span>
          <span className="date-time">{time}</span>
        </div>
      </div>
      
      <div className="col-actions">
        {isAuthor && (
          <button onClick={handleDelete} className="action-btn delete" title="Delete Notice">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
          </button>
        )}
        <button className="action-btn view" title="View Details">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default NoticeCard