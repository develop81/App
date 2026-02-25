import {BrowserRouter, Routes, Route} from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
// import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
        {/* <Router> */}
        <ErrorBoundary>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='*' element={<Error />} />
          </Routes>
        </ErrorBoundary>
        {/* </Router> */}
      </BrowserRouter>
    </>
  )
}

export default App
