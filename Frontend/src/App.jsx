import { useState } from 'react'
import './App.css'

import Sidebar from './components/Sidebar/Sidebar'
import SolutionCard from './components/SolutionCard/SolutionCard'
import JudgePanel from './components/JudgePanel/JudgePanel'
import InputBar from './components/InputBar/InputBar'
import LoadingState from './components/LoadingState/LoadingState'
import EmptyState from './components/EmptyState/EmptyState'
import { startBattle } from './services/api'

/** Main App Component */
function App() {
  const [inputValue, setInputValue] = useState('')
  const [currentBattle, setCurrentBattle] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [chatHistory, setChatHistory] = useState([])

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return

    const question = inputValue.trim()
    setIsLoading(true)
    setCurrentBattle(null)
    setInputValue('')

    try {
      const result = await startBattle(question)
      setCurrentBattle(result)
      setChatHistory((prev) => [question, ...prev])
    } catch (error) {
      console.error('Battle failed:', error)
    } finally {
      setIsLoading(false)
    }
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
          <LoadingState />
        ) : (
          <EmptyState />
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
