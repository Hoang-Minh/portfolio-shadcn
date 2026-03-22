import { render, screen } from '@testing-library/react'
import Resume from '../Resume'

describe('Resume', () => {
  it('renders the Resume heading', () => {
    render(<Resume />)
    expect(screen.getByRole('heading', { name: /resume/i })).toBeInTheDocument()
  })

  it('renders all 4 experience entries', () => {
    render(<Resume />)
    expect(screen.getByText('Full Stack Developer')).toBeInTheDocument()
    expect(screen.getByText('Software Engineer Developer in Test - SDET')).toBeInTheDocument()
    expect(screen.getByText('Software Automation Engineer')).toBeInTheDocument()
    expect(screen.getByText('Intern - Software Engineer')).toBeInTheDocument()
  })

  it('renders company names', () => {
    render(<Resume />)
    expect(screen.getByText('CCC Information Services')).toBeInTheDocument()
    expect(screen.getByText('Schneider Electric')).toBeInTheDocument()
    expect(screen.getByText('Invensys (merged with Schneider Electric later)')).toBeInTheDocument()
  })

  it('renders period labels', () => {
    render(<Resume />)
    expect(screen.getByText('2016 - Present')).toBeInTheDocument()
    expect(screen.getByText('2018 – July 2020')).toBeInTheDocument()
  })
})
