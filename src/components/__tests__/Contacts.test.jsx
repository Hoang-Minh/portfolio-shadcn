import { render, screen } from '@testing-library/react'
import Contacts from '../Contacts'

describe('Contacts', () => {
  it('renders the Contact Me heading', () => {
    render(<Contacts />)
    expect(screen.getByRole('heading', { name: /contact me/i })).toBeInTheDocument()
  })

  it('renders all four form fields', () => {
    render(<Contacts />)
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/company/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument()
  })

  it('renders a submit button', () => {
    render(<Contacts />)
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument()
  })

  it('form has method POST and data-netlify attribute', () => {
    const { container } = render(<Contacts />)
    const form = container.querySelector('form')
    expect(form).toHaveAttribute('method', 'POST')
    expect(form).toHaveAttribute('data-netlify', 'true')
  })

  it('form has hidden form-name input for Netlify', () => {
    const { container } = render(<Contacts />)
    const hidden = container.querySelector('input[name="form-name"]')
    expect(hidden).toHaveAttribute('value', 'contact')
  })

  it('form has honeypot hidden input for spam protection', () => {
    const { container } = render(<Contacts />)
    expect(container.querySelector('input[name="bot-field"]')).toBeInTheDocument()
  })

  it('form has no onSubmit handler (native form submission)', () => {
    const { container } = render(<Contacts />)
    const form = container.querySelector('form')
    expect(form.onsubmit).toBeNull()
  })
})
