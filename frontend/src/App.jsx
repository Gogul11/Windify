import {BrowserRouter, Route, Routes} from 'react-router'
import Home from './pages/Home.jsx'
import Windify from './pages/windify.jsx'

function App() {

  return (
    <BrowserRouter>
		<Routes>
			<Route path='/' element={<Home />} />
        	<Route path='/windify' element={<Windify />} />
		</Routes>
    </BrowserRouter>
  )
}

export default App
