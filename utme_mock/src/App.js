import Appview from "./components/AppView";
import "bootstrap/dist/css/bootstrap.css"
import { HashRouter as Router} from 'react-router-dom';

function App() {
  const api = "http://localhost/jamb_mock/utme_mock_api/"
  return (
    <div className="App">
      <Router> 
        <Appview api={api}/>
      </Router>
    </div>
  );
}

export default App;
