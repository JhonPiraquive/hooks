import { createContext, useContext, useState } from "react";
import App from "../../App";

type TemaContextType = {
    tema: string
    setTema: (value: string) => void
}

const TemaContext = createContext<TemaContextType | undefined>({
    tema: 'dark',
    setTema() { },
});

export const useTema = (): TemaContextType | undefined => {
    const context = useContext(TemaContext);
    return context;
}

function Main() {
    const [tema, setTema] = useState('white');

    return (
        <TemaContext value={{ tema, setTema }}>
            <button onClick={() => {
                if (tema == 'dark') {
                    setTema('white')
                } else {
                    setTema('dark')
                }
            }}>
                Cambiar Tema
            </button>
            <App />
        </TemaContext>
    )
}

export default Main