import { motion } from 'motion/react'
import { education, type Experience, experiences } from '../data'
import Header from './Header'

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
        <li key={role.title} className="group relative pl-6 pb-6 last:pb-0">
          {/* the dot, and the line joining it to the next role */}
          <span
            aria-hidden="true"
            className="absolute left-0 top-2 h-2 w-2 rounded-full bg-gray-400"
          />
          <span
            aria-hidden="true"
            className="absolute left-[3.5px] top-5 -bottom-1 w-px bg-gray-300 group-last:hidden"
          />
          <div className="flex flex-col gap-2">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h4 className="font-medium">{role.title}</h4>
              {role.dateRange ? (
                <p className="text-sm text-gray-500 whitespace-nowrap">
                  {role.dateRange}
                </p>
              ) : null}
            </div>
            <p className="text-gray-600">{role.description}</p>
            <div className="flex flex-wrap gap-2">
              {role.tags.map((tag) => (
                <div
                  key={tag}
                  className="whitespace-nowrap text-xs text-green-900 bg-green-200 py-1 px-2 rounded-xl"
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </li>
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
          <h2 className="text-sm uppercase tracking-wide text-gray-500 mb-8">
            Experience
          </h2>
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
