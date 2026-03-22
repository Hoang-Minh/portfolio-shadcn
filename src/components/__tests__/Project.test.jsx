import { render, screen } from '@testing-library/react'
import Project from '../Project'

const props = {
  title: 'Test Project',
  image: 'test.png',
  link: 'https://example.com',
  code: 'https://github.com/test',
  content: 'A test project description.',
}

describe('Project', () => {
  it('renders the project title', () => {
    render(<Project {...props} />)
    expect(screen.getByText('Test Project')).toBeInTheDocument()
  })

  it('renders the project description', () => {
    render(<Project {...props} />)
    expect(screen.getByText('A test project description.')).toBeInTheDocument()
  })

  it('renders the Live Demo link with correct href', () => {
    render(<Project {...props} />)
    const liveLink = screen.getByRole('link', { name: /live demo/i })
    expect(liveLink).toHaveAttribute('href', 'https://example.com')
  })

  it('renders the GitHub link with correct href', () => {
    render(<Project {...props} />)
    const codeLink = screen.getByRole('link', { name: /github/i })
    expect(codeLink).toHaveAttribute('href', 'https://github.com/test')
  })

  it('renders the project image with alt text', () => {
    render(<Project {...props} />)
    const img = screen.getByRole('img', { name: 'Test Project' })
    expect(img).toHaveAttribute('src', '/images/test.png')
  })
})
