import { useState } from 'react'
import './App.css'
import InputText from './components/InputText'
import Boton from './components/Boton'


function App() {

  const [numero1, setNumero1] = useState (0);
  const [numero2, setNumero2] = useState (0);
  const[resultado, setResultado] = useState(0);


const sumar = () => {
 let sumatoria=numero1+numero2;
  setResultado(sumatoria);
}


const restar = () => {
 let restarn=numero1-numero2;
  setResultado(restarn);
}


const multiplicar = () => {
 let multiplicacion=numero1*numero2;
  setResultado(multiplicacion);
}


const dividir = () => {
 let divicion=numero1/numero2;
  setResultado(divicion);
}


const [tarea, setTarea] = useState ("");
const [tareas, setTareas] = useState ([]);


const agregarTarea = () => {
  if (tarea.trim() !== ""){
    setTareas ([...tareas, tarea]);
    setTarea("");
  }
}


  return (
    <div>
    <h1>Ejemplo de uso de Hook UsesState</h1>
    
    <InputText 
    label="Ingrese numero 1"
    placeHolder="Ingrese numero 1"
    value = {numero1}
    onChange = {(e) => setNumero1 (Number(e.target.value))}
    type="number"


    />
     <InputText 
    label="Ingrese numero 2"
    placeHolder="Ingrese numero 2"
    value = {numero2}
    onChange = {(e) => setNumero2 (Number(e.target.value))}
    type="number"
    />
    <Boton label="Sumar" onClick = {sumar}/>

    <Boton label="Restar" onClick = {restar}/>

    <Boton label="Multiplicar" onClick = {multiplicar}/>

    <Boton label="Dividir" onClick = {dividir}/>

    <Boton label="Agregar tarea"
    onClick={agregarTarea}/>



<h2>Resultado: {resultado}</h2>




    <h2>Lista de tareas:</h2>
      <ul>
        {tareas.map((tarea, index) => (
          <li key={index}>{tarea}</li>
        ))}
      </ul>

   

<h1>Administrador de tareas</h1>
      <InputText
        label="Ingrese tarea"
        placeholder="Ingrese tarea"
        value={tarea}
        onChange={(e) => setTarea (e.target.value)}
        type="text"
      />
 
      <Boton label="Agregar tarea"
       onClick={agregarTarea} />

    </div>



  )

  
}



    




export default App;
