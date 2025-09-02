import heroImage from "../../public/images/heroImage.png";
import { Layers, Globe, Flag } from "lucide-react";
import watermark from "../../public/images/watermark.png";

export default function About() {
  return (
    <>
      <header className="flex flex-col-reverse lg:flex-row-reverse justify-between items-center mx-0 p-6 mt-10 container lg:mx-[8rem]">
        <section className="lg:max-w-[50%] mt-8">
          <span className="uppercase mt-8 mb-8">About printforge</span>
          <h1 className="text-4xl font-bold capitalize mt-8 lg:w-[400px]">
            Empowering makers worldwide
          </h1>
          <p className="text-lg mt-6 lg:w-[500px]">
            Founded in 2023, PrintForge has quickly become the go-to platform
            for 3D printing enthusiasts, makers, and professional designers to
            share and discover amazing STL files for 3D printing.
          </p>

          <p className="text-lg mt-6 lg:w-[500px]">
            Our mission is to foster a vibrant community where creativity meets
            technology, enabling anyone to bring their ideas to life through 3D
            printing.
          </p>

          <button className="uppercase mt-6 bg-transparent hover:bg-orange-300 text-white font-bold py-2 px-4 rounded border-2 border-solid border-gray-300">
            Browse models
          </button>
        </section>
        <section className="mt-6">
          <img
            src={heroImage.src}
            alt="Hero Image"
            className="rounded lg:w-[70%]"
          />
        </section>
      </header>

      <main className="container mx-auto px-4 py-8 border-t border-solid border-gray-300 border-b ">
        <section className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <div className="about-context-model">
            <div className="about-models flex items-center gap-2">
              <Layers className="w-6 h-6" />
              <h3 className="font-bold text-lg">100K+ Models</h3>
            </div>
            <p className="text-lg mt-4 lg:w-[350px]">
              Access our vast library of community-created 3D models, from
              practical tools to artistic creations.
            </p>
          </div>

          {/*horizontal line*/}
          <hr className="lg:my-8 lg:w-full lg:h-0.5 hidden lg:block lg:bg-gray-200 rotate-90" />

          <div className="about-context-community">
            <div className="about-community flex items-center gap-2">
              <Globe className="w-6 h-6" />
              <h3 className="font-bold text-lg">Active Community</h3>
            </div>
            <p className="text-lg mt-4 lg:w-[350px]">
              Join thousands of makers who share tips, provide feedback, and
              collaborate on projects.{" "}
            </p>
          </div>

          {/*horizontal line*/}
          <hr className="lg:my-8 lg:w-full lg:h-0.5 hidden lg:block lg:bg-gray-200 rotate-90" />

          <div className="about-context-use">
            <div className="about-use flex items-center gap-2">
              <Flag className="w-6 h-6" />
              <h3 className="font-bold text-lg">Free to Use</h3>
            </div>
            <p className="text-lg mt-4 lg:w-[350px]">
              Most models are free to download, with optional premium features
              for power users.{" "}
            </p>
          </div>
        </section>
      </main>

      <section className="container px-4 py-8 max-w-[600px] m-auto">
        <h2 className="font-bold text-3xl mb-4">Our vision</h2>
        <p className="mb-4">
          At PrintForge, we believe that 3D printing is revolutionizing the way
          we create, prototype, and manufacture. Our platform serves as a bridge
          between designers and makers, enabling the sharing of knowledge and
          creativity that pushes the boundaries of what's possible with 3D
          printing.
        </p>
        {/*horizontal line*/}
        <hr className="my-8 w-1/2 h-0.5 object-fill bg-gray-200 mx-auto" />
        <p className="mt-10">
          Whether you're a hobbyist looking for your next weekend project, an
          educator seeking teaching materials, or a professional designer
          wanting to share your creations, PrintForge provides the tools and
          community to support your journey in 3D printing.
        </p>
      </section>

      <footer className="flex justify-center items-center">
        <img src={watermark.src} alt="Watermark" className="w-12 h-12" />
      </footer>
    </>
  );
}
