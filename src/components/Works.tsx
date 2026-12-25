import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { type Project, projects, tags } from '../data'
import Header from './Header'
import { useDebounce } from 'use-debounce'
import { useSearchParams } from '../hooks/useSearchParams'

const variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { delay: 0.1, duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

const ProjectComponent = ({ project }: { project: Project }) => {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-medium text-2xl">
        <a href={project.url} target="_blank" className="hover:underline">
          {project.name}
        </a>
      </h2>
      {/* TODO: perhaps tracking-wide */}
      <h3 className="text-gray-600">{project.description}</h3>
      <div className="flex justify-start gap-2 overflow-x-auto max-w-full pb-2">
        {project.tags.map((tag, idx) => (
          <div
            key={idx}
            className="whitespace-nowrap text-xs text-green-900 bg-green-200 w-fit py-1 px-2 rounded-xl"
          >
            {tag}
          </div>
        ))}
      </div>
    </div>
  )
}

const SEARCH_QUERY_PARAM = 'search'
const TAG_QUERY_PARAM = 'tag'

const Works = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const updateParams = (updater: (params: URLSearchParams) => void) => {
    const newParams = new URLSearchParams(searchParams)
    updater(newParams)
    newParams.sort()
    setSearchParams(newParams)
  }

  const updateSearchParams = (key: string, value: string) =>
    updateParams((params) => {
      if (value !== '') {
        params.set(key, value)
      } else {
        params.delete(key)
      }
    })

  const setSearchQueryParam = (value: string) =>
    updateSearchParams(SEARCH_QUERY_PARAM, value)

  const removeTagQueryParam = (valueToRemove: string) => {
    updateParams((params) => {
      const newTags = params
        .getAll(TAG_QUERY_PARAM)
        .filter((value) => value !== valueToRemove)

      params.delete(TAG_QUERY_PARAM)
      newTags.forEach((tag) => params.append(TAG_QUERY_PARAM, tag))
    })
  }

  const addTagQueryParam = (valueToAdd: string) => {
    updateParams((params) => {
      const existingTags = params.getAll(TAG_QUERY_PARAM)

      if (!existingTags.includes(valueToAdd)) {
        params.append(TAG_QUERY_PARAM, valueToAdd)
      }
    })
  }

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get(SEARCH_QUERY_PARAM) ?? ''
  )
  const [debouncedSearchQuery] = useDebounce(searchQuery, 200)

  const [selectedTags, setSelectedTags] = useState(() => {
    const paramTags = searchParams.getAll(TAG_QUERY_PARAM)
    return Object.fromEntries(tags.map((tag) => [tag, paramTags.includes(tag)]))
  })

  useEffect(() => {
    setSearchQuery(searchParams.get(SEARCH_QUERY_PARAM) ?? '')

    const paramTags = searchParams.getAll(TAG_QUERY_PARAM)
    setSelectedTags(
      Object.fromEntries(tags.map((tag) => [tag, paramTags.includes(tag)]))
    )
  }, [searchParams])

  const selectedTagsSet = useMemo(
    () =>
      new Set(
        Object.entries(selectedTags)
          .filter((entry) => entry[1])
          .map((entry) => entry[0])
      ),
    [selectedTags]
  )

  const selectedProjects = useMemo(() => {
    let selectedProjects = projects

    // TODO: should selected tags be 'and' or 'or'
    if (selectedTagsSet.size > 0) {
      selectedProjects = selectedProjects.filter(
        (project) =>
          project.tags.filter((tag) => selectedTagsSet.has(tag)).length > 0
      )
    }

    if (debouncedSearchQuery) {
      const normalizedSearchQuery = debouncedSearchQuery.toLowerCase().trim()
      selectedProjects = selectedProjects.filter(
        (project) =>
          project.name.toLowerCase().includes(normalizedSearchQuery) ||
          project.description.toLowerCase().includes(normalizedSearchQuery)
      )
    }

    return selectedProjects
  }, [selectedTagsSet, debouncedSearchQuery])

  return (
    <motion.div
      className={`flex flex-col items-center min-h-screen w-full`}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Header />
      <div className="w-[90%] max-w-200 mt-5 sm:mt-10">
        <div className="mb-3 bg-white py-4">
          <div className="flex justify-between gap-2 mb-3">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQueryParam(e.target.value)
              }}
              className="flex-1 text-base sm:text-sm py-2 px-3 rounded-lg border border-gray-200 min-w-20 focus:outline-none focus:ring-1 focus:ring-gray-300"
            />
          </div>
          <div className="flex justify-start gap-2 overflow-x-auto pb-5 max-w-full">
            {Object.entries(selectedTags).map((tagEntry, idx) => {
              const [tagId, tagSelected] = tagEntry

              return (
                <label
                  key={idx}
                  className={`text-sm text-gray-700 whitespace-nowrap transition-colors duration-150 ${tagSelected ? 'bg-gray-200' : 'hover:bg-gray-50'} hover:cursor-pointer select-none border border-gray-200 py-1.5 px-3 rounded-lg`}
                >
                  <input
                    type="checkbox"
                    className="hidden"
                    onChange={() => {
                      const currentlySelected =
                        selectedTags[tagId as keyof typeof selectedTags]

                      if (currentlySelected) {
                        removeTagQueryParam(tagId)
                      } else {
                        addTagQueryParam(tagId)
                      }
                    }}
                  />
                  {tagId}
                </label>
              )
            })}
          </div>
        </div>
        <div>
          <AnimatePresence>
            {selectedProjects.map((project) => (
              <motion.div
                key={project.name}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ duration: 0.3 }}
              >
                <ProjectComponent project={project} />
                <hr className="mb-10 text-gray-300 my-10" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      <div className="mb-20"></div>
    </motion.div>
  )
}

export default Works
