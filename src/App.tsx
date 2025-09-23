import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ContadorComponent from './components/Contador'
import { useTema } from './screens/main'

function App() {
  const { tema }: any = useTema();

  console.log(tema);

  return (
    <>
      <div className={tema == 'dark' ? 'container-dark' : 'container-white'}>
        <a href="#" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="#" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <ContadorComponent />
      {/* <ContadorComponent/> */}
    </>
  )
}

export default App
