import { Link } from "react-router";

const Section3 = () => {
    return (
        <div
            id="jumanji"
            className="min-h-[50vh] flex items-center justify-between px-7 flex-col sm:flex-row md:px-16 lg:px-24 gap-10"
        >
            <div className="max-w-xl">
                <h2 className="mt-3 text-5xl md:text-7xl font-black tracking-tight">
                    Jumanji: Open World
                </h2>

                <p className="mt-5 text-lg leading-relaxed text-yellow-900/80">
                    Previously as we saw that when Spencer gets furious of his
                    f***ed up life and turns on Jumanji game so that he can
                    become Mr.Perfect(Bravestone) but he gets a theif as a
                    character. His friends saved him and now Jumanji had came to
                    their real world.
                </p>

                <a href={`https://chatgpt.com/?q=Before%20explaining%20you%20have%20to%20search%20on%20the%20internet%20before%20telling%20about%20Jumanji%0Ayou%20have%20to%20tell%20about%20movie%20back%20story%20every%20thing%20i%20need%20to%20know%20before%20watching%20upcomming%20movie.%0A`} target="_blank">
                    <button className="mt-7 bg-yellow-600 px-7 py-3 font-semibold text-white transition hover:bg-yellow-900">
                        Ask AI to explain
                    </button>
                </a>
                <Link to={"/jumanji"}>
                    <button className="mt-7 ml-7 bg-yellow-600 px-7 py-3 font-semibold text-white transition hover:bg-yellow-900">
                        Learn More
                    </button>
                </Link>
            </div>

            <div className="flex-1 flex justify-end">
                <img
                    src="/hero/image3.png"
                    alt="Doomsday"
                    className="w-full max-w-md object-contain drop-shadow-2xl"
                />
            </div>
        </div>
    );
};

export default Section3;
