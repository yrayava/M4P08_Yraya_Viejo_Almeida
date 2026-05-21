import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Result from './components/Result';
import Keyboard from './components/Keyboard';

function App() {
  const [TextoActual, setTextoActual] = useState(' ');
  const handleKeyPress = (caracter) => {
    setTextoActual (textoAnterior => textoAnterior + caracter);
  };
  const handleDelete = () => {
    setTextoActual (textoAnterior=> textoAnterior.slice(0, -1));
  };
  return (
    <div className="app">
      <h1> Mi Teclado</h1>
      <Result texto ={TextoActual}/>
      <Keyboard
      onKeyPress={handleKeyPress}
      onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
