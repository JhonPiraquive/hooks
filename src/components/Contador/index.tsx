import { useEffect, useRef, useState } from "react"

function ContadorComponent() {
    const [contador, setContador] = useState(0)

    useEffect(() => {
        console.log(`La variable contador se modifico ${contador}`);
    }, [contador])

    useEffect(() => {
        console.log(`El componente se creo y el contador esta en ${contador}`);
    }, [])

     const inputRef = useRef(null)

    const enfocar = () => {
        if (inputRef != null) {
            inputRef.current.focus();
        }
    }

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
            <input ref={inputRef}></input>
            <button onClick={enfocar}>Enfocar</button>
        </>
    )
}

export default ContadorComponent