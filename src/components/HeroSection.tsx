import HeroImage from "../assets/vanilla-panda-OdBFUurPHjo-unsplash.jpg";

export default function HeroSection() {
  return (
    <section className="bg-white rounded-2xl shadow-lg px-6 py-12 md:px-16 md:py-20">
      <div className="mx-auto max-w-7xl flex flex-col-reverse md:flex-row items-center gap-12">

        <div className="w-full md:w-1/2">
        
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 transition-transform duration-500 hover:scale-105">
            UNLOCK YOUR CREATIVE FLOW
          </h1>

          
          <p className="mt-4 text-lg md:text-xl text-slate-600 max-w-xl transition-transform duration-500 hover:translate-y-1">
            Simplify your projects, collaborate effortlessly, and bring ideas to
            life with our intuitive platform.
          </p>

          
          <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
            <a
              href="#get-started"
              className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold shadow-lg transition transform duration-300 hover:scale-105 hover:shadow-xl hover:from-blue-600 hover:to-indigo-600"
            >
              Get Started
            </a>
            <button
              type="button"
              className="px-5 py-3 rounded-lg border border-slate-300 bg-white text-slate-700 shadow-sm transition transform duration-300 hover:scale-105 hover:shadow-md hover:bg-slate-50"
              onClick={() => console.log("Watch Demo clicked")}
            >
              Watch Demo
            </button>
          </div>
        </div>
      
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img
             src={HeroImage}
             alt="Creative Flow Illustration"
             className="w-full max-w-md md:max-w-lg h-auto object-contain rounded-lg shadow-md transition-transform duration-500 hover:scale-105 hover:shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}