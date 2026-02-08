import './App.scss'
import Header from './components/Header'
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom';
import TA from './components/TA';
import Working from './components/Working';
import Maitn from './components/Maitn';
import Home from './components/Home';
import BidList from './components/BidList';


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element = {
            <>
            <Header/>
            <Home/>
            </>
        }/>
        <Route path='/ta' element = {
            <>
            <Header/>
            <TA/>
            </>
        }/>
        <Route path='/working' element = {
            <>
            <Header/>
            <Working/>
            </>
        }/>
        <Route path='/maintenances' element = {
            <>
            <Header/>
            <div style={{display: 'flex'}}>
              <Maitn/>
              <BidList/>
            </div>
            </>
        }/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
