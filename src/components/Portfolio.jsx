import Project from './Project'

const projects = [
  {
    title: 'YelpCampground',
    image: 'campground.png',
    link: 'https://stark-waters-27841.herokuapp.com/',
    code: 'https://github.com/Hoang-Minh/YelpCamp',
    content:
      'Looking for a beautiful campground in the US? Built with mongodb, express and nodejs. Implemented with Google OAuth2.',
  },
  {
    title: 'Movie App',
    image: 'movieApp.png',
    link: 'https://agile-forest-75094.herokuapp.com/',
    code: 'https://github.com/Hoang-Minh/mern_movie_app',
    content: 'A movie app using themoviedb api. MERN stack with JSON web token security.',
  },
  {
    title: 'Survey App',
    image: 'emailMe.png',
    link: 'https://cryptic-sea-54086.herokuapp.com/',
    code: 'https://github.com/Hoang-Minh/Emaily',
    content: 'Create surveys and send to recipients. Built with MERN stack and Google OAuth 2.0.',
  },
  {
    title: 'Covid 19 Stats',
    image: 'covid19.png',
    link: 'https://nameless-taiga-47211.herokuapp.com/',
    code: 'https://github.com/Hoang-Minh/covid-19-tracking',
    content: 'Display a graph showing Covid 19 stats on global scale.',
  },
  {
    title: 'Chat App',
    image: 'chatApp.png',
    link: 'https://nameless-taiga-47211.herokuapp.com/',
    code: 'https://github.com/Hoang-Minh/chat_app',
    content: 'Real-time chat using socket.io.',
  },
  {
    title: 'Simple Advice App',
    image: 'adviceApp.png',
    link: 'https://hopeful-benz-d6952b.netlify.app/',
    code: 'https://github.com/Hoang-Minh/free-advice-app-react',
    content: 'Generates random advice/inspiring quotes.',
  },
  {
    title: 'PWA Weather App',
    image: 'weatherApp.png',
    link: 'https://quizzical-galileo-95cd9d.netlify.app/',
    code: 'https://github.com/Hoang-Minh/weather-pwa-react',
    content: 'Displays current temperature based on user input.',
  },
  {
    title: 'Simple Youtube Cloner',
    image: 'youtubeApp.png',
    link: 'https://unruffled-gates-5c1209.netlify.app/',
    code: 'https://github.com/Hoang-Minh/YoutubeClone',
    content: 'Search for your favorite videos.',
  },
  {
    title: 'Portfolio Website',
    image: 'portfolioApp.png',
    link: 'https://mighty-spire-59999.herokuapp.com/',
    code: 'https://github.com/Hoang-Minh/mern_portfolio.git',
    content: 'Built with React and Material UI.',
  },
]

function Portfolio() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="mb-10 text-center text-3xl font-bold text-foreground">Portfolio</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}

export default Portfolio
