import { render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import PrimerComponente from './PrimerComponente'

// Mock del componente hijo para aislar PrimerComponente en pruebas unitarias.
// Se usa un componente ficticio que expone las props recibidas como atributos data-*.
vi.mock('./carrito-de-compras/ContadorProducto', () => ({
  default: ({ name, agregarProducto, cantidadProducto, restarProducto }: {
    name: string
    agregarProducto: number
    cantidadProducto?: number
    restarProducto: number
  }) => (
    <div
      data-testid="contador-producto-ficticio"
      data-name={name}
      data-agregar={agregarProducto}
      data-cantidad={cantidadProducto}
      data-restar={restarProducto}
    >
      {name}
    </div>
  ),
}))

describe('PrimerComponente', () => {
  // 1) Verifica la estructura general del componente con snapshot.
  test('debe coincidir con el snapshot del renderizado inicial', () => {
    const { container } = render(<PrimerComponente />)

    expect(container).toMatchSnapshot()
  })

  // 2) Verifica que el encabezado principal del carrito se renderice correctamente.
  test('debe renderizar el titulo del carrito de compras', () => {
    render(<PrimerComponente />)

    expect(screen.getByRole('heading', { name: /Carrito de Compras - BunkerAmericano/i })).toBeInTheDocument()
  })

  // 3) Verifica que se rendericen 4 componentes hijos ficticios, uno por producto.
  test('debe renderizar la cantidad correcta de productos ficticios', () => {
    render(<PrimerComponente />)

    const productos = screen.getAllByTestId('contador-producto-ficticio')
    expect(productos).toHaveLength(4)
  })

  // 4) Verifica con snapshot que los nombres de productos se pasen al componente ficticio.
  test('debe coincidir con el snapshot de los nombres de productos renderizados', () => {
    render(<PrimerComponente />)

    const nombres = screen.getAllByTestId('contador-producto-ficticio').map((el) => el.getAttribute('data-name'))
    expect(nombres).toMatchSnapshot()
  })

  // 5) Verifica con snapshot las props enviadas al primer producto ficticio.
  test('debe coincidir con el snapshot de las props del primer producto', () => {
    render(<PrimerComponente />)

    const [primerProducto] = screen.getAllByTestId('contador-producto-ficticio')
    expect({
      name: primerProducto.getAttribute('data-name'),
      agregarProducto: primerProducto.getAttribute('data-agregar'),
      cantidadProducto: primerProducto.getAttribute('data-cantidad'),
      restarProducto: primerProducto.getAttribute('data-restar'),
    }).toMatchSnapshot()
  })
})
