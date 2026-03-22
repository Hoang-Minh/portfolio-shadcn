import { render, screen } from '@testing-library/react'
import Portfolio from '../Portfolio'

// Mock Project to avoid rendering actual card markup in bulk
vi.mock('../Project', () => ({
  default: ({ title }) => <div data-testid="project-card">{title}</div>,
}))

describe('Portfolio', () => {
  it('renders the Portfolio heading', () => {
    render(<Portfolio />)
    expect(screen.getByRole('heading', { name: /portfolio/i })).toBeInTheDocument()
  })

  it('renders exactly 9 project cards', () => {
    render(<Portfolio />)
    expect(screen.getAllByTestId('project-card')).toHaveLength(9)
  })

  it('renders the YelpCampground project', () => {
    render(<Portfolio />)
    expect(screen.getByText('YelpCampground')).toBeInTheDocument()
  })

  it('renders the Portfolio Website project', () => {
    render(<Portfolio />)
    expect(screen.getByText('Portfolio Website')).toBeInTheDocument()
  })
})
