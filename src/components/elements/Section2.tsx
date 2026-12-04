import { Link } from "react-router";

const Section2 = () => {
    return (
        <div
            id="dune"
            className="min-h-[50vh] flex items-center justify-between flex-col sm:flex-row px-7 md:px-16 lg:px-24 gap-10"
        >
            <div className="max-w-xl">
                <h2 className="mt-3 text-5xl md:text-7xl font-black tracking-tight">
                    Dune - III
                </h2>

                <p className="mt-5 text-lg leading-relaxed text-amber-900/80">
                    (Copied from Google) Years after seizing the throne, Emperor
                    Paul Atreides struggles to contain the bloody holy war waged
                    in his name. Haunted by dark visions, he faces a deadly
                    conspiracy from old enemies while trying to protect Chani
                    and his unborn heirs from his own legacy.
                </p>

                <a href={`https://chatgpt.com/?q=Before%20explaining%20you%20have%20to%20search%20on%20the%20internet%20before%20telling%20about%20dune%0Ayou%20have%20to%20tell%20about%20movie%20back%20story%20every%20thing%20i%20need%20to%20know%20before%20watching%20upcomming%20movie.%0A`}>
                    <button className="mt-7 bg-amber-600 px-7 py-3 font-semibold text-white transition hover:bg-amber-900">
                        Ask AI to explain
                    </button>
                </a>
                <Link to={"/dune"}>
                    <button className="mt-7 ml-7 bg-amber-600 px-7 py-3 font-semibold text-white transition hover:bg-amber-900">
                        Learn More
                    </button>
                </Link>
            </div>

            <div className="flex-1 flex justify-end">
                <img
                    src="/hero/image2.png"
                    alt="Doomsday"
                    className="w-full max-w-md object-contain drop-shadow-2xl"
                />
            </div>
        </div>
    );
};

export default Section2;
