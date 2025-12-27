import { useState } from 'react'

function App() {
    const [count, setCount] = useState(0)

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            backgroundColor: '#242424',
            color: 'white',
            fontFamily: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif'
        }}>
            <h1>Vite + React</h1>
            <div style={{ padding: '2em' }}>
                <button
                    onClick={() => setCount((count) => count + 1)}
                    style={{
                        borderRadius: '8px',
                        border: '1px solid transparent',
                        padding: '0.6em 1.2em',
                        fontSize: '1em',
                        fontWeight: 500,
                        fontFamily: 'inherit',
                        backgroundColor: '#1a1a1a',
                        cursor: 'pointer',
                        transition: 'border-color 0.25s',
                        color: 'white'
                    }}
                >
                    count is {count}
                </button>
                <p>
                    Edit <code>src/App.tsx</code> and save to test HMR
                </p>
            </div>
            <p style={{ color: '#888' }}>
                Click on the Vite and React logos to learn more
            </p>
            <p style={{ color: '#646cff', marginTop: '20px' }}>
                Serving on port 8080
            </p>
        </div>
    )
}

export default App
