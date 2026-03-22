import { render, screen } from '@testing-library/react'
import Home from '../Home'

vi.mock('../Header', () => ({
  default: () => <div data-testid="header-mock">Header</div>,
}))

describe('Home', () => {
  it('renders the Header component', () => {
    render(<Home />)
    expect(screen.getByTestId('header-mock')).toBeInTheDocument()
  })

  it('applies dot-bg class to the section', () => {
    const { container } = render(<Home />)
    expect(container.querySelector('.dot-bg')).toBeInTheDocument()
  })
})
