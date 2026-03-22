import { render, screen } from '@testing-library/react'
import Header from '../Header'

// react-typed uses requestAnimationFrame / timers; mock it so tests don't time out
vi.mock('react-typed', () => ({
  ReactTyped: ({ strings }) => <span data-testid="typed">{strings[0]}</span>,
}))

describe('Header', () => {
  it('renders the greeting title', () => {
    render(<Header />)
    expect(
      screen.getByText(/Hi, I am Minh Nguyen\. Welcome to my Portfolio website/i)
    ).toBeInTheDocument()
  })

  it('renders the avatar image', () => {
    render(<Header />)
    const img = screen.getByRole('img', { name: /minh nguyen/i })
    expect(img).toHaveAttribute('src', '/images/avatar.jpg')
  })

  it('renders the first typed role', () => {
    render(<Header />)
    expect(screen.getByTestId('typed')).toHaveTextContent('Full Stack Web Developer')
  })

  it('renders a badge for each role', () => {
    render(<Header />)
    expect(screen.getByText('MERN Stack')).toBeInTheDocument()
    expect(screen.getByText('Software Engineer')).toBeInTheDocument()
    expect(screen.getByText('Automation Engineer')).toBeInTheDocument()
  })
})
