import { motion } from 'motion/react'
import { education, type Experience, experiences } from '../data'
import Header from './Header'
import TimelineEntry from './TimelineEntry'

const variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { delay: 0.1, duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

const OrganizationName = ({ name, url }: { name: string; url: string }) => (
  <h3 className="font-medium text-2xl">
    <a href={url} target="_blank" className="hover:underline">
      {name}
    </a>
  </h3>
)

const ExperienceComponent = ({ experience }: { experience: Experience }) => (
  <div className="flex flex-col gap-4">
    <OrganizationName name={experience.organization} url={experience.url} />
    <ol>
      {experience.roles.map((role) => (
        <TimelineEntry key={role.title} {...role} />
      ))}
    </ol>
  </div>
)

const ExperiencePage = () => {
  return (
    <motion.div
      className="flex flex-col items-center min-h-screen w-full"
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Header />
      <main className="w-[90%] max-w-200 mt-10 mb-20">
        <section>
          {experiences.map((experience) => (
            <div key={experience.organization}>
              <ExperienceComponent experience={experience} />
              <hr className="text-gray-300 my-10" />
            </div>
          ))}
        </section>
        <section>
          <h2 className="text-sm uppercase tracking-wide text-gray-500 mb-8">
            Education
          </h2>
          {education.map((entry) => (
            <div key={entry.school} className="flex flex-col gap-2">
              <OrganizationName name={entry.school} url={entry.url} />
              <p className="text-gray-600">{entry.program}</p>
            </div>
          ))}
        </section>
      </main>
    </motion.div>
  )
}

export default ExperiencePage
