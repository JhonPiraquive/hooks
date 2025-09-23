import { useState } from "react"

function ContadorComponent() {
    const [contador, setContador] = useState(0)

    return (
        <>
            <div className="card">
                <button onClick={() => setContador((count) => count + 1)}>
                    count is {contador}
                </button>
                <p>
                    Edit <code>src/App.tsx</code> and save to test HMR
                </p>
            </div>
            <p className="read-the-docs">
                Click on the Vite and React logos to learn more
            </p>
        </>
    )
}

export default ContadorComponent