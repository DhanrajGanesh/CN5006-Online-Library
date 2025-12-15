import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AddBook from './components/AddBook';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h2 className="text-center mt-5">Online Library Frontend</h2>} />
        <Route path="/add" element={<AddBook />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
