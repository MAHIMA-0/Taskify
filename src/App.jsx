import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Homepage from './Homepage';
import Formpage from './Formpage';
import Taskview from './Taskview';

function App(){
  return(
    <Router>
      <Routes>
        <Route path='/' element={<Homepage/>}/>
        <Route path='/formpage' element={<Formpage/>}/>
        <Route path='/taskview' element={<Taskview/>}/>
      </Routes>
    </Router>
  );
}
export default App;