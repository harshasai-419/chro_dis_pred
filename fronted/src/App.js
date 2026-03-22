import {BrowserRouter,Route,Routes} from 'react-router-dom'
import {Component} from 'react'
import Home from './components/Home'

class App extends Component {
  render() {
    return (
      <BrowserRouter>
        <Routes>
          <Route exact path='/' element={<Home/>}/>
        </Routes>
      </BrowserRouter>
    )
  }
}

export default App