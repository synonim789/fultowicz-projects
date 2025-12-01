import Project from './components/Project'

function App() {
  return (
    <main className="flex items-center justify-center gap-10 flex-col h-full min-h-screen bg-[#">
      <h2 className="text-center font-semibold text-4xl">
        Oskar Fultowicz's Projects
      </h2>
      <div className="mx-auto w-full max-w-7xl px-2.5 md:px-20">
        <div className="flex flex-col md:flex-row items-center justify-center gap-20">
          <Project
            project={{
              name: 'Lost And Found',
              app_link: 'https://lost-and-found.fultowiczprojects.ovh',
              github_link: 'https://github.com/synonim789/lost-and-found',
              main_image: '/laf.png',
            }}
          />
          <Project
            project={{
              name: 'InstaPoll',
              app_link: 'https://instapoll.fultowiczprojects.ovh',
              github_link: 'https://github.com/synonim789/instapoll',
              main_image: '/ip.png',
            }}
          />
        </div>
      </div>
    </main>
  )
}

export default App
