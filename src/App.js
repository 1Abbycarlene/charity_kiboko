
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import AddProduct from './components/AddProduct';
import GetProduct from './components/GetProduct';
import MpesaPayment from './components/MpesaPayment';
import { BrowserRouter,Routes,Route, Link } from 'react-router-dom';
import NavBar from './components/NavBar';
function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header bg-success text-light">
        <h1 className='display-3 p-2 text-center fw-bold '>OneStop</h1>
      </header>
      <NavBar/>
     
      <Routes>
       
        <Route path="/signin" element={<SignIn/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/addproduct" element={<AddProduct/>}/>
        <Route path="/getproduct" element={<GetProduct/>}/>
        <Route path="/MpesaPayment" element={<MpesaPayment/>}/>
        
        <Route path="/" element={<GetProduct/>}/>
        </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
