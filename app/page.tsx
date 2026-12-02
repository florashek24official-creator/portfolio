import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { IntroShell } from "@/components/sections/intro-shell"
import { About } from "@/components/sections/about"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
// import { Blog } from "@/components/sections/blog"
// import { Testimonials } from "@/components/sections/testimonials"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/sections/footer"
import { ScrollProgress } from "@/components/sections/scroll-progress"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <ScrollProgress />
      <IntroShell>
        <Header />
        <Hero />
      </IntroShell>
      <About />
      <Experience />
      <Projects />
      {/* <Blog /> */}
      {/* <Testimonials /> */}
  
      <Contact />
      <Footer />
    </main>
  )
}

