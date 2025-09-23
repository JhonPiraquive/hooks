import { useEffect, useState } from "react"
import { useTema } from "../../screens/main";
import './index.css';

function ContadorComponent() {
    const { tema }: any = useTema();
    const [contador, setContador] = useState(0)

    useEffect(() => {
        console.log(`La variable contador se modifico ${contador}`);
    }, [contador])

    useEffect(() => {
        console.log(`El componente se creo y el contador esta en ${contador}`);
    }, [])

    return (
        <>
            <div className="card">
                <button onClick={() => setContador((count) => count + 1)} className={tema == 'dark' ? 'btn-dark' : 'btn-white'}>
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