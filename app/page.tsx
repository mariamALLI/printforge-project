import heroImageRing from "../public/images/heroImageRing.png";

export default function Home() {
  return (
    <header className="flex flex-col lg:flex-row justify-between items-center mx-0 p-6 mt-10 container lg:mx-[11rem]">
      <section className="lg:max-w-[50%]">
        <span className="hidden lg:block uppercase mb-4">
          Your go-to platform for 3D printing files
        </span>
        <h1 className="text-4xl font-bold capitalize lg:w-[400px]">
          Discover what's possible with 3D printing
        </h1>
        <p className="text-lg mt-6 lg:w-[500px]">
          Join our community of creators and explore a vast library of
          user-submitted models.
        </p>

        <button className="uppercase mt-6 bg-transparent hover:bg-orange-300 text-white font-bold py-2 px-4 rounded border-2 border-solid border-gray-300">
          Browse models
        </button>
      </section>
      <section className="mt-6">
        <img
          src={heroImageRing.src}
          alt="Hero Image"
          className="rounded-full lg:w-[70%]"
        />
      </section>
    </header>
  );
}
