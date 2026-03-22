import { ReactTyped } from 'react-typed'
import { Badge } from './ui/badge'

const roles = [
  'Full Stack Web Developer',
  'MERN Stack',
  'Software Engineer',
  'Automation Engineer',
]

function Header() {
  return (
    <div className="flex flex-col items-center gap-6 px-4 py-16 text-center">
      {/* Avatar */}
      <img
        src="/images/avatar.jpg"
        alt="Minh Nguyen"
        className="h-36 w-36 rounded-full border-4 border-border object-cover shadow-lg"
      />

      {/* Title */}
      <h1 className="max-w-2xl text-3xl font-bold leading-snug text-foreground md:text-4xl">
        Hi, I am Minh Nguyen. Welcome to my Portfolio website
      </h1>

      {/* Typewriter role */}
      <div className="flex items-center gap-2 text-lg text-muted-foreground">
        <span>I am a</span>
        <ReactTyped
          strings={roles}
          typeSpeed={60}
          backSpeed={40}
          loop
          className="font-semibold text-foreground"
        />
      </div>

      {/* Role badges */}
      <div className="flex flex-wrap justify-center gap-2">
        {roles.map((role) => (
          <Badge key={role} variant="secondary">
            {role}
          </Badge>
        ))}
      </div>
    </div>
  )
}

export default Header
