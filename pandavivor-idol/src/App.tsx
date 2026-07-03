import { useMemo, useState } from 'react'
import './App.css'

function App() {
  const [activeLetter, setActiveLetter] = useState<string | null>(null)

  const totalButtons = 10000

  const hiddenLetters = useMemo<Record<number, string>>(
    () => ({
      137: 'A',
      911: 'A',
      1954: 'B',
      2743: 'L',
      4932: 'M',
      5683: 'N',
      7910: 'O',
      9264: 'R',
    }),
    [],
  )

  const handleButtonClick = (buttonNumber: number) => {
    const letter = hiddenLetters[buttonNumber]
    if (letter) {
      setActiveLetter(letter)
    }
  }

  return (
    <main className="app-shell">
      <h1 className="title">Pandavivor Idol Hunt</h1>
      <p className="subtitle">Enjoy!</p>

      <section className="button-grid" aria-label="Grid of 10,000 buttons">
        {Array.from({ length: totalButtons }, (_, idx) => {
          const buttonNumber = idx + 1

          return (
            <button
              key={buttonNumber}
              type="button"
              className="grid-button"
              onClick={() => handleButtonClick(buttonNumber)}
            >
              {buttonNumber}
            </button>
          )
        })}
      </section>

      {activeLetter && (
        <div
          className="letter-widget-backdrop"
          role="button"
          tabIndex={0}
          onClick={() => setActiveLetter(null)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              setActiveLetter(null)
            }
          }}
          aria-label="Close letter widget"
        >
          <div
            className="letter-widget"
            role="dialog"
            aria-modal="true"
            aria-label={`Hidden letter ${activeLetter}`}
            onClick={(event) => event.stopPropagation()}
          >
            <p className="widget-label">Hidden letter found</p>
            <p className="widget-letter">{activeLetter}</p>
            <button
              type="button"
              className="close-widget"
              onClick={() => setActiveLetter(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
