import { screen } from "@testing-library/dom";
import { render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import ContadorProducto from "./ContadorProducto";


//Prueba con SNAPSHOT 
describe('ContadorProducto', () => {
    test('mostrar los valores por defecto', () => {

        const name = 'Test1'


        render(<ContadorProducto  name={name} agregarProducto={0} restarProducto={0} /> )
        expect(screen.getByText(name)).toBeDefined();
        expect(screen.getByText(name)).not.toBeNull();


        screen.debug();
    })
})