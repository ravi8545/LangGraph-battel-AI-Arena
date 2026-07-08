/** Input Bar Component */
function InputBar({ value, onChange, onSend, isLoading }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSend()
    }
  }

  return (
    <div className="input-bar-wrapper">
      <div className="input-bar glass-panel">
        <button className="add-btn" id="attach-button">
          <span className="material-symbols-outlined">add_circle</span>
        </button>
        <input
          type="text"
          placeholder="Ask anything..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          id="chat-input"
        />
        <button
          className="send-btn"
          onClick={onSend}
          disabled={isLoading || !value.trim()}
          id="send-button"
        >
          <span className="material-symbols-outlined filled">send</span>
        </button>
      </div>
    </div>
  )
}

export default InputBar
