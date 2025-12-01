import { FaCode, FaEye } from 'react-icons/fa'

type Props = {
  project: {
    main_image: string
    name: string
    app_link: string
    github_link: string
  }
}

const Project = ({ project }: Props) => {
  return (
    <div className="flex w-full flex-col items-center justify-center rounded-lg border transition dark:border-neutral-600">
      <img
        src={project.main_image}
        alt=""
        className="overflow-hidden rounded-t-lg"
      />
      <div className="flex w-full flex-col gap-7 py-4 text-center">
        <h2 className="text-xl font-bold ">{project.name}</h2>

        <div className="flex flex-col items-center justify-center gap-6  lg:flex-row">
          <a
            href={project.app_link}
            className="flex items-center gap-2 font-bold transition hover:text-gray-400"
          >
            <FaEye />
            Live Demo
          </a>
          <a
            href={project.github_link}
            className="flex items-center gap-2 font-bold text-orange-500 transition hover:text-orange-300"
          >
            <FaCode />
            View Code
          </a>
        </div>
      </div>
    </div>
  )
}

export default Project
