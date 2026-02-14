import { RouterProvider } from 'react-router-dom';
import './App.css';
import {Router} from '../src/Route/index';
// import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
      <div>
        <RouterProvider router={Router}/>
       </div>
  )
}

export default App
