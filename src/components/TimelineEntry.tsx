import type { ReactNode } from 'react'

interface Props {
  title?: string
  dateRange?: string
  description?: string
  tags: string[]
}

// a dotted entry under a heading, shared by the projects and experience pages
const TimelineEntry = ({ title, dateRange, description, tags }: Props) => {
  let header: ReactNode = null
  if (title) {
    header = (
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h4 className="font-medium">{title}</h4>
        {dateRange ? (
          <p className="text-sm text-gray-500 whitespace-nowrap">{dateRange}</p>
        ) : null}
      </div>
    )
  }

  return (
    <li className="group relative pl-6 pb-6 last:pb-0">
      {/* the dot, and the line joining it to the next entry */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 h-2 w-2 rounded-full bg-gray-400"
      />
      <span
        aria-hidden="true"
        className="absolute left-[3.5px] top-5 -bottom-1 w-px bg-gray-300 group-last:hidden"
      />
      <div className="flex flex-col gap-2">
        {header}
        {description ? <p className="text-gray-600">{description}</p> : null}
        {tags.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <div
                key={tag}
                className="whitespace-nowrap text-xs text-green-900 bg-green-200 py-1 px-2 rounded-xl"
              >
                {tag}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </li>
  )
}

export default TimelineEntry
