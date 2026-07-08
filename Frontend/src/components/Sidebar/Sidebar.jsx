/** Sidebar Component */
function Sidebar({ chatHistory, activeChatIndex, onNewChat }) {
  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <span className="material-symbols-outlined filled" style={{ fontSize: '20px' }}>swords</span>
        </div>
        <span className="logo-text">Battle AI Arena</span>
      </div>

      <button className="new-chat-btn" onClick={onNewChat} id="new-chat-button">
        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>add</span>
        + New Chat
      </button>

      <div className="sidebar-history">
        {chatHistory.map((item, idx) => (
          <a
            key={idx}
            className={`history-item ${idx === activeChatIndex ? 'active' : ''}`}
            href="#"
            onClick={(e) => e.preventDefault()}
            id={`history-item-${idx}`}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
              {idx === activeChatIndex ? 'history' : idx % 2 === 0 ? 'psychology' : 'military_tech'}
            </span>
            {item}
          </a>
        ))}
      </div>

      <div className="sidebar-footer">
        <a className="history-item" href="#" onClick={(e) => e.preventDefault()} id="settings-link">
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>settings</span>
          Account Settings
        </a>
      </div>
    </nav>
  )
}

export default Sidebar
