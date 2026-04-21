import './App.css';
import Home from './components/Home';
import {Routes,Route} from 'react-router-dom'
import About from './About';
import Contact from './contact';
import CoffeeDropdown from './Dropdown';
function App() {
  return (
  
    <div className="App">
      <ul>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path='About' element={<About/>}/>
        <Route path='contact' element={<Contact/>}/>
        <Route path='coffeedropdown' element={<CoffeeDropdown/>}/>
      </Routes>
      
      </ul>
    </div>
   
  );
}

export default App;
