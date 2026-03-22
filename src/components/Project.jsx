import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'

function Project({ title, image, link, code, content }) {
  return (
    <Card className="flex flex-col overflow-hidden border-border bg-card shadow-md transition-shadow hover:shadow-lg">
      <div className="aspect-video overflow-hidden">
        <img
          src={`/images/${image}`}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-base text-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground">{content}</p>
      </CardContent>
      <CardFooter className="flex gap-2 pt-2">
        <Button asChild size="sm" variant="default">
          <a href={link} target="_blank" rel="noopener noreferrer">
            Live Demo
          </a>
        </Button>
        <Button asChild size="sm" variant="outline">
          <a href={code} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}

export default Project
