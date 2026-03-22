import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'

function Contacts() {
  return (
    <section className="mx-auto max-w-xl px-4 py-16">
      <h2 className="mb-2 text-center text-3xl font-bold text-foreground">Contact Me</h2>
      <p className="mb-8 text-center text-sm text-muted-foreground">
        Fill out the form below and I will get back to you.
      </p>

      {/*
        Native HTML form — Netlify detects data-netlify="true" at build time.
        NO event.preventDefault, NO JavaScript submit handler.
        action="/contacts" redirects the user after a successful submission.
      */}
      <form
        name="contact"
        method="POST"
        action="/contacts"
        data-netlify="true"
        netlify-honeypot="bot-field"
        className="flex flex-col gap-4"
      >
        {/* Required hidden field for Netlify form detection */}
        <input type="hidden" name="form-name" value="contact" />
        {/* Honeypot field to block spam bots */}
        <input type="hidden" name="bot-field" />

        <div className="flex flex-col gap-1">
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Name
          </label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            required
            className="bg-input text-foreground"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="your@email.com"
            required
            className="bg-input text-foreground"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="company" className="text-sm font-medium text-foreground">
            Company
          </label>
          <Input
            id="company"
            name="company"
            type="text"
            placeholder="Your company (optional)"
            className="bg-input text-foreground"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="message" className="text-sm font-medium text-foreground">
            Message
          </label>
          <Textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            rows={5}
            required
            className="bg-input text-foreground"
          />
        </div>

        <Button type="submit" className="w-full">
          Send Message
        </Button>
      </form>
    </section>
  )
}

export default Contacts
