import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">

          <section className="text-center py-30 gap-10">
            <h1 className="text-4xl font-bold">LHORELYN P. DALAGUIT</h1>
              <p className="text-gray-800 mt-2  ">
                BSIT 3-B.
              </p>
          </section>
           <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 grid md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          <Card title="About Me" description="Hi! I'm a BSIT student. I enjoy learning web development and creating simple websites." buttonLabel="Read More" buttonVariant="primary" />
          <Card title="My Project" description="Check out the websites and design layouts I’ve made using HTML, CSS, and Figma." buttonLabel="View Project" buttonVariant="secondary" />
          <Card title="Contact Me" description="Feel free to contact me for questions or more information." buttonLabel="Say Hello" buttonVariant="tertiary" />
        </section>
      </main>
      <Footer />
    </>
  )
}