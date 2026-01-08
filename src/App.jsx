import './App.css';
import ImcCalc from './components/ImcCalc';

// data
import { data } from './data/data';

function App() {
  return (
    <div className='container'>
      <ImcCalc data={data} />
    </div>
  );
}

export default App;