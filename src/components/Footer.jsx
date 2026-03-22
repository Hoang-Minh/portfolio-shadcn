function FacebookIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M22 12a10 10 0 1 0-11.563 9.876v-6.988h-2.54V12h2.54V9.797c0-2.506 1.493-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.888h-2.33v6.988A10.003 10.003 0 0 0 22 12z" />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        fillRule="evenodd"
        d="M12 4c-2.174 0-2.445.01-3.298.048-.851.039-1.432.174-1.941.372a3.921 3.921 0 0 0-1.417.923 3.921 3.921 0 0 0-.923 1.417c-.198.509-.333 1.09-.372 1.941C4.01 9.555 4 9.826 4 12s.01 2.445.048 3.298c.039.851.174 1.432.372 1.941a3.921 3.921 0 0 0 .923 1.417 3.921 3.921 0 0 0 1.417.923c.509.198 1.09.333 1.941.372C9.555 19.99 9.826 20 12 20s2.445-.01 3.298-.048c.851-.039 1.432-.174 1.941-.372a3.921 3.921 0 0 0 1.417-.923 3.921 3.921 0 0 0 .923-1.417c.198-.509.333-1.09.372-1.941C19.99 14.445 20 14.174 20 12s-.01-2.445-.048-3.298c-.039-.851-.174-1.432-.372-1.941a3.921 3.921 0 0 0-.923-1.417 3.921 3.921 0 0 0-1.417-.923c-.509-.198-1.09-.333-1.941-.372C14.445 4.01 14.174 4 12 4zm0 1.802c2.136 0 2.39.008 3.233.047.78.035 1.203.166 1.485.276.374.145.64.318.92.598.28.28.453.546.598.92.11.282.24.705.276 1.485.039.844.047 1.097.047 3.233s-.008 2.39-.047 3.233c-.035.78-.166 1.203-.276 1.485a2.48 2.48 0 0 1-.598.92 2.48 2.48 0 0 1-.92.598c-.282.11-.705.24-1.485.276-.843.039-1.097.047-3.233.047s-2.39-.008-3.233-.047c-.78-.035-1.203-.166-1.485-.276a2.48 2.48 0 0 1-.92-.598 2.48 2.48 0 0 1-.598-.92c-.11-.282-.24-.705-.276-1.485C5.81 14.39 5.802 14.136 5.802 12s.008-2.39.047-3.233c.035-.78.166-1.203.276-1.485.145-.374.318-.64.598-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276C9.61 5.81 9.864 5.802 12 5.802zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 1.802a2.198 2.198 0 1 1 0 4.396A2.198 2.198 0 0 1 12 9.802zm4.204-3.144a.936.936 0 1 0 0 1.872.936.936 0 0 0 0-1.872z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4">
        <div className="flex gap-5 text-muted-foreground">
          <span className="cursor-default transition-colors hover:text-foreground">
            <FacebookIcon />
          </span>
          <span className="cursor-default transition-colors hover:text-foreground">
            <TwitterIcon />
          </span>
          <span className="cursor-default transition-colors hover:text-foreground">
            <InstagramIcon />
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Minh Nguyen. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
