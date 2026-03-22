import { render, screen } from '@testing-library/react'
import Footer from '../Footer'

describe('Footer', () => {
  it('renders copyright text', () => {
    render(<Footer />)
    expect(screen.getByText(/Minh Nguyen\. All rights reserved\./)).toBeInTheDocument()
  })

  it('renders three decorative social icon containers', () => {
    const { container } = render(<Footer />)
    const svgs = container.querySelectorAll('svg[aria-hidden="true"]')
    expect(svgs).toHaveLength(3)
  })

  it('does not render any anchor tags (icons are decorative)', () => {
    const { container } = render(<Footer />)
    expect(container.querySelectorAll('a')).toHaveLength(0)
  })
})
