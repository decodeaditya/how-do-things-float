import './App.css'
import Header from './components/Header'
import Part1 from './components/Part1'
import Part2 from './components/Part2'
import Part3 from './components/Part3'
import Part4 from './components/Part4'
import Part5 from './components/Part5'
import InteractiveGame from './components/InteractiveGame'

function App() {
  return (
    <div className="min-h-screen p-6 bg-gray-200">
      <div className="p-4 border-2 border-dashed border-gray-400 rounded-3xl bg-white shadow-inner divide-y-4 divide-gray-100">
        <Header />
          <div className={`p-4`}>
            <Part1/>
            <Part2/>
            <Part3/>
            <Part4/>
            <Part5/>
            <InteractiveGame/>
          </div>
      </div>
    </div>
  )
}

export default App
