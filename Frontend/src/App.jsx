import { useState } from 'react'
import './App.css'

// Sample data matching the provided structure
const SAMPLE_DATA = {
  problem: "Who is Bhagat Singh?",
  solution_1: `Bhagat Singh (1907–1931) was a **revolutionary freedom fighter** and one of the most iconic figures in India's struggle for independence from British colonial rule. His courage, intellectual depth, and sacrifice made him a symbol of resistance and patriotism.

---

### Early Life and Influences
- **Born**: September 28, 1907, in Banga, Punjab (now in Pakistan), into a Sikh family with a history of activism.
- **Family Background**: His father (Kishan Singh) and uncles (Ajit Singh and Swaran Singh) were involved in the **Ghadar Movement** and other nationalist struggles.
- **Education**: Studied at **National College, Lahore** (founded by Lala Lajpat Rai), where he was exposed to revolutionary ideas.
- **Influences**: Inspired by **socialist and Marxist ideologies**, as well as figures like **Karl Marx, Lenin, and Irish revolutionary Terence MacSwiney**.

---

### Revolutionary Activities
1. **Non-Cooperation Movement (1921)**: Joined as a teenager but was disillusioned by Gandhi's sudden withdrawal after the **Chauri Chaura incident (1922)**. Turned toward **armed revolution** as a means to overthrow British rule.

2. **Hindustan Socialist Republican Association (HSRA)**: Co-founded the **HSRA** in 1928 with **Chandrashekhar Azad**, **Sukhdev Thapar**, and others. The group aimed to **avenge British atrocities** and inspire mass rebellion.

3. **Assassination of J.P. Saunders (1928)**: Bhagat Singh and **Shivaram Rajguru** shot Saunders, a British police officer, to avenge the death of **Lala Lajpat Rai**.

4. **Bombing the Central Legislative Assembly (1929)**: Along with **Batukeshwar Dutt**, he threw non-lethal bombs in the assembly to protest repressive laws. They courted arrest, using the trial to propagate revolutionary ideas.

5. **Hunger Strike in Jail (1929)**: Protested the **inhumane treatment of political prisoners** by going on a **116-day hunger strike**.

---

### Trial and Execution
- **Defiance in Court**: Used the trial to expose British oppression, famously declaring:
> *"The sword of revolution is sharpened on the whetstone of ideas."*
- **Sentenced to Death**: Along with **Sukhdev** and **Rajguru**, he was sentenced to hanging on **March 23, 1931**, in Lahore Central Jail.

---

### Legacy and Impact
- Bhagat Singh became an **eternal icon for Indian youth**, representing fearlessness and sacrifice.
- His slogan **"Inquilab Zindabad"** ("Long Live the Revolution") remains a rallying cry.
- Advocated for **socialism** and **secularism**, opposing both British rule and communal divisions.
- Wrote extensively on **freedom, atheism, and class struggle** (e.g., *"Why I Am an Atheist"*).

### Key Quotes
- *"They may kill me, but they cannot kill my ideas."*
- *"Revolution is an inalienable right of mankind. Freedom is an imperishable birthright of all."*
- *"I am a man and all that affects mankind concerns me."*`,

  solution_2: `Bhagat Singh (September 27, 1907 – March 23, 1931) was a prominent Indian revolutionary and freedom fighter who played a significant role in the Indian independence movement against British colonial rule. Born in Lyallpur (now in Pakistan), Singh was deeply influenced by the nationalist movements and the Jallianwala Bagh massacre of 1919, which fueled his determination to fight for India's freedom.

Singh is best known for his involvement in the assassination of John Saunders, a British police officer, in 1928, in retaliation for the death of Lala Lajpat Rai, a prominent Indian leader who died during a protest march. He also participated in the bombing of the Central Legislative Assembly in Delhi in 1929, a symbolic act of protest against the Public Safety Bill and the Trade Disputes Bill, which he viewed as oppressive.

After the bombing, Singh and his associate Batukeshwar Dutt surrendered and used their trial as a platform to advocate for India's independence. They were sentenced to life imprisonment. However, during the trial of the Saunders murder case, Singh was sentenced to death. He was executed by hanging on March 23, 1931, at the age of 23, along with his comrades Rajguru and Sukhdev.

Bhagat Singh's bravery, sacrifice, and commitment to the cause of freedom made him a martyr and an iconic figure in India's struggle for independence. His actions and writings continue to inspire generations, symbolizing the spirit of resistance and the fight for justice and liberty. He is widely regarded as a symbol of courage and patriotism in India.`,

  judge: {
    solution_1_score: 9.5,
    solution_2_score: 8.5,
    solution_1_reasoning: "Solution 1 provides an exceptionally detailed, well-structured, and comprehensive overview of Bhagat Singh's life, his revolutionary activities, trial, ideological contributions (such as his socialist and Marxist leanings), legacy, and famous quotes. The formatting is excellent and makes it very easy to read. However, it contains a minor historical error: it states he was executed on March 22, 1931, whereas he was actually executed on March 23, 1931.",
    solution_2_reasoning: "Solution 2 is a solid, concise, and historically accurate summary of Bhagat Singh's life, correctly identifying his execution date as March 23, 1931. While it is accurate, it is much less comprehensive than Solution 1, omitting important aspects such as his socialist ideology, the 116-day hunger strike, and his intellectual contributions (like his famous writings and quotes)."
  }
}

/** Simple markdown-to-HTML converter for display */
function renderMarkdown(text) {
  if (!text) return ''

  let html = text
    // Horizontal rules
    .replace(/^---$/gm, '<hr/>')
    // Headers
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h3>$1</h3>')
    // Blockquotes
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Unordered list items
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    // Numbered list items
    .replace(/^\d+\.\s(.+)$/gm, '<li>$1</li>')

  // Wrap consecutive <li> in <ul>
  html = html.replace(/((?:<li>.+<\/li>\n?)+)/g, '<ul>$1</ul>')

  // Paragraphs: wrap remaining lines
  const lines = html.split('\n')
  const processed = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i].trim()
    if (
      line === '' ||
      line.startsWith('<h') ||
      line.startsWith('<hr') ||
      line.startsWith('<ul') ||
      line.startsWith('<li') ||
      line.startsWith('</ul') ||
      line.startsWith('<blockquote')
    ) {
      processed.push(lines[i])
    } else {
      processed.push(`<p>${lines[i]}</p>`)
    }
    i++
  }

  return processed.join('')
}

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

/** Solution Card Component */
function SolutionCard({ title, score, content, variant = 'primary', animClass = '' }) {
  const isPrimary = variant === 'primary'

  return (
    <div className={`solution-card glass-panel ${!isPrimary ? 'secondary' : ''} ${animClass}`}>
      <div className={`accent-line ${isPrimary ? 'primary-accent' : 'secondary-accent'}`} />

      <div className="solution-header">
        <div className="solution-title-group">
          <div className={`solution-icon ${isPrimary ? 'primary-icon' : 'secondary-icon'}`}>
            <span className="material-symbols-outlined">smart_toy</span>
          </div>
          <h3 className={`solution-title ${isPrimary ? 'primary-text' : 'secondary-text'}`}>{title}</h3>
        </div>

        <div className="score-badge">
          <span className={`material-symbols-outlined filled ${isPrimary ? 'primary-star' : 'secondary-star'}`}>
            {isPrimary ? 'star' : 'star_half'}
          </span>
          <span className="score-value">{score}/10</span>
        </div>
      </div>

      <div
        className="solution-body"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
      />
    </div>
  )
}

/** Judge Panel Component */
function JudgePanel({ judge, animClass = '' }) {
  const winner = judge.solution_1_score > judge.solution_2_score ? 'Solution 1' : 'Solution 2'

  return (
    <div className={`judge-panel glass-panel ${animClass}`}>
      <div className="judge-bg" />

      <div className="judge-inner">
        <div className="judge-content">
          <div className="judge-header">
            <span className="material-symbols-outlined filled">gavel</span>
            <h2>Judge Recommendation</h2>
          </div>

          <div className="judge-reasoning sol1">
            <h4>⚡ Solution 1 — Score: {judge.solution_1_score}/10</h4>
            <p>{judge.solution_1_reasoning}</p>
          </div>

          <div className="judge-reasoning sol2">
            <h4>🔮 Solution 2 — Score: {judge.solution_2_score}/10</h4>
            <p>{judge.solution_2_reasoning}</p>
          </div>
        </div>

        <div className="verdict-box">
          <span className="verdict-label">Verdict</span>
          <div className="verdict-badge">🏆 Winner: {winner}</div>
        </div>
      </div>
    </div>
  )
}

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

/** Main App Component */
function App() {
  const [inputValue, setInputValue] = useState('')
  const [currentBattle, setCurrentBattle] = useState(SAMPLE_DATA)
  const [isLoading, setIsLoading] = useState(false)
  const [chatHistory] = useState([
    'Who is Bhagat Singh?',
    'AI Ethics Debate',
    'Top Strategies',
    'Arena Rankings'
  ])

  const handleSend = () => {
    if (!inputValue.trim() || isLoading) return

    setIsLoading(true)
    setCurrentBattle(null)

    // Simulate API response after delay
    setTimeout(() => {
      setCurrentBattle({
        ...SAMPLE_DATA,
        problem: inputValue
      })
      setIsLoading(false)
      setInputValue('')
    }, 2000)
  }

  const handleNewChat = () => {
    setCurrentBattle(null)
    setInputValue('')
  }

  return (
    <div className="app-layout">
      <Sidebar
        chatHistory={chatHistory}
        activeChatIndex={0}
        onNewChat={handleNewChat}
      />

      <main className="main-content">
        {currentBattle && !isLoading ? (
          <>
            {/* User Question */}
            <div className="user-question-area">
              <div className="user-question-bubble glass-panel animate-in">
                <p>"{currentBattle.problem}"</p>
              </div>
            </div>

            {/* Arena Content */}
            <div className="arena-scroll">
              {/* Solutions */}
              <div className="solutions-grid">
                <SolutionCard
                  title="Solution 1"
                  score={currentBattle.judge.solution_1_score}
                  content={currentBattle.solution_1}
                  variant="primary"
                  animClass="animate-in-delay"
                />
                <SolutionCard
                  title="Solution 2"
                  score={currentBattle.judge.solution_2_score}
                  content={currentBattle.solution_2}
                  variant="secondary"
                  animClass="animate-in-delay"
                />
              </div>

              {/* Judge Recommendation */}
              <JudgePanel
                judge={currentBattle.judge}
                animClass="animate-in-delay-2"
              />
            </div>
          </>
        ) : isLoading ? (
          <div className="loading-container">
            <div className="loading-spinner" />
            <span className="loading-text">AI models are battling it out...</span>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <span className="material-symbols-outlined filled">swords</span>
            </div>
            <h2>Welcome to Battle AI Arena</h2>
            <p>Ask any question and watch two AI models compete. A judge will evaluate and pick the winner.</p>
          </div>
        )}

        <InputBar
          value={inputValue}
          onChange={setInputValue}
          onSend={handleSend}
          isLoading={isLoading}
        />
      </main>
    </div>
  )
}

export default App
