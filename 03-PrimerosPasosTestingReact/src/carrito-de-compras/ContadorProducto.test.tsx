import { screen } from "@testing-library/dom";
import { render } from "@testing-library/react";
import { describe, test } from "vitest";
import ContadorProducto from "./ContadorProducto";


//Prueba con SNAPSHOT 
describe('ContadorProducto', () => {
    test('mostrar los valores por defecto', () => {
        render(<ContadorProducto  name='prueba test' agregarProducto={0} restarProducto={0} /> )

        screen.debug();
    })
})