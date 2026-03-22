import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

const experience = [
  {
    period: '2016 - Present',
    role: 'Full Stack Developer',
    company: 'Home',
    description:
      'Built a bunch of projects, mostly in MERN stack to improve my skill sets since I have been transitioned myself into a full stack developer.',
  },
  {
    period: '2018 – July 2020',
    role: 'Software Engineer Developer in Test - SDET',
    company: 'CCC Information Services',
    description:
      'Used appium .Net framework to develop and automate test cases for Android and IOS. Worked with MS test to write test for API testing and micro services.',
  },
  {
    period: '2016 - April 2018',
    role: 'Software Automation Engineer',
    company: 'Schneider Electric',
    description:
      'Identified defects based on reading user stories. Managed and automated the automation framework in .NET',
  },
  {
    period: '2014 - March 2016',
    role: 'Intern - Software Engineer',
    company: 'Invensys (merged with Schneider Electric later)',
    description:
      'Worked with other full time developers to manage and develop software application in .Net',
  },
]

function Resume() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="mb-10 text-center text-3xl font-bold text-foreground">Resume</h2>
      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2" />

        <ol className="flex flex-col gap-10">
          {experience.map((entry, index) => (
            <li
              key={entry.company + entry.period}
              className={`relative pl-12 md:w-1/2 ${
                index % 2 === 0 ? 'md:ml-auto md:pl-12 md:pr-0' : 'md:pl-0 md:pr-12 md:text-right'
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute top-3 h-3 w-3 rounded-full bg-primary ${
                  index % 2 === 0
                    ? 'left-[calc(theme(spacing.4)-6px)] md:left-[-6px]'
                    : 'left-[calc(theme(spacing.4)-6px)] md:left-auto md:right-[-6px]'
                }`}
              />

              <Card className="border-border bg-card shadow-md">
                <CardHeader className="pb-1">
                  <p className="text-xs font-medium text-muted-foreground">{entry.period}</p>
                  <CardTitle className="text-base text-foreground">{entry.role}</CardTitle>
                  <p className="text-sm font-semibold text-primary">{entry.company}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{entry.description}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Resume
