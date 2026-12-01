//IMPORTACIONES DE ARRIBA LAS DE REACT
import { useState } from "react"
//IMPORTACIONES DE TERCEROS ACA


//IMPORTACIONES PERSONALIZADAS

//IMPORTACIONES DE CSS AL FINAL 
import './ContadorProducto.css'



interface DatosProductos {
    name: string
    agregarProducto: number
    restarProducto: number
    cantidadProducto?: number

}




const ContadorProducto = ({ name, agregarProducto, restarProducto, cantidadProducto=2 }: DatosProductos) => {
    const [contador, setContador] = useState(cantidadProducto)



    const handleAdd = () => {
        console.log('Desde el archivo test.tsx')
        setContador(contador + 1)
    }
    const handleSubtract = () => {
        console.log('Desde el archivo test.tsx click en el boton -')
        if (contador === 0) return
        setContador(contador - 1)
    }



    // const handleClick = () => {
    //     console.log(`Lediste click a ${name}`)
    // }

    return (
        <section
            className="listaItems"
        >
            <span className="textoItems">{name}</span>
            
            <button
                onClick={handleAdd}
            >+{agregarProducto}</button>

            <button
                onClick={handleSubtract}
                onMouseEnter={() => console.log(`Pasas por encima de ${name}`)}
            >-{restarProducto}</button>


            <span><strong>{contador}</strong></span>

       
        </section>
    );
}

export default ContadorProducto;
