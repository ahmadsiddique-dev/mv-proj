import { Link } from "react-router";

const Section1 = () => {
    return (
        <div
            id="doomsday"
            className="min-h-[50vh] flex items-center justify-between px-7 flex-col sm:flex-row md:px-16 lg:px-24 gap-10"
        >
            <div className="max-w-xl">
                <h2 className="mt-3 text-5xl md:text-7xl font-black tracking-tight">
                    Avengers: Doomsday
                </h2>

                <p className="mt-5 text-lg leading-relaxed text-green-900/80">
                    Tony stark in a fantastic four universe goes out of mind (jk
                    doom has no relation with tony he just looks like him) and
                    along with technology he learns Magic and get's ready to
                    kick Avenger's ass
                </p>

                <a
                    href={
                        "https://chatgpt.com/?q=Before%20explaining%20you%20have%20to%20search%20on%20the%20internet%20before%20telling%20about%20doomsday%0Ayou%20have%20to%20tell%20about%20movie%20back%20story%20every%20thing%20i%20need%20to%20know%20before%20watching%20upcomming%20movie.%0A"
                    }
                    target="_blank"
                >
                    <button className="mt-7 bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-green-900">
                        Ask GPT to explain
                    </button>
                </a>
                <Link to={"/doomsday"}>
                    <button className="mt-7 ml-7 bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-green-900">
                        Learn More
                    </button>
                </Link>
            </div>

            <div className="flex-1 flex justify-end">
                <img
                    src="/hero/image1.png"
                    alt="Doomsday"
                    className="w-full max-w-md object-contain drop-shadow-2xl"
                />
            </div>
        </div>
    );
};

export default Section1;
