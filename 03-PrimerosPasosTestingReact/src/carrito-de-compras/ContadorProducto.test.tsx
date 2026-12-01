import { fireEvent, screen } from "@testing-library/dom";
import { render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import ContadorProducto from "./ContadorProducto";


//Prueba con SNAPSHOT 
describe('ContadorProducto', () => {
    test('mostrar los valores por defecto', () => {

        const name = 'Control de nintendo'
        const cantidadProducto = 2;


        render(<ContadorProducto name={name}  cantidadProducto={cantidadProducto} agregarProducto={0} restarProducto={0}  />)
        screen.debug()
        
        expect(screen.getByText(cantidadProducto)).toBeDefined();


    
    })
    test('mostrar los valores por defecto', () => {

        const name = 'Test1'


        render(<ContadorProducto name={name} agregarProducto={0} restarProducto={0} />)
        screen.debug()
        expect(screen.getByText(name)).toBeDefined();
        expect(screen.getByText(name)).not.toBeNull();

    })
    test('Mostrar incremento al boton +', () => {

        render(<ContadorProducto name={name} agregarProducto={0} restarProducto={0} />)

        const [buttonAdd] = screen.getAllByRole('button')
        console.log(buttonAdd.innerHTML)

        fireEvent.click(buttonAdd)

        expect(screen.getByText('3')).toBeDefined();
    })

    test('Mostrar el decremento al boton -', () => {
        const name = 'Test decrementar producto'
        const cantidadProducto = 6
    
        render(<ContadorProducto name={name} cantidadProducto={cantidadProducto} agregarProducto={0} restarProducto={0} />)
        
        const [buttonSubtract] = screen.getAllByRole('button', { name: /-/i })
        fireEvent.click(buttonSubtract)
    
        expect(screen.getByText('5')).toBeDefined()
    })

    test('Mostrar que el boton decremento no puede ser menor a 0 ', () => {
        const name = 'Test decrementar producto'
        const cantidadProducto = 0
    
        render(<ContadorProducto name={name} cantidadProducto={cantidadProducto} agregarProducto={0} restarProducto={0} />)
        
        const [buttonSubtract] = screen.getAllByRole('button', { name: /-/i })
        fireEvent.click(buttonSubtract)
    
        expect(screen.getByText('0')).toBeDefined()
    })

   

   
})