// shared by the projects and experience pages
const Tags = ({ tags }: { tags: string[] }) => (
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
)

export default Tags
