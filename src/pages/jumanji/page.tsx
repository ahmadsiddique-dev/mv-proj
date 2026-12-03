const Jumanji = () => {
    const data = [
        {
            releaseDate: "December 23, 2026",
            country:
                "Belgium, France, Germany, Indonesia, and the United Kingdom (and several additional markets)",
        },
        {
            releaseDate: "December 24, 2026",
            country: "India",
        },
        {
            releaseDate: "December 25, 2026",
            country: " United States",
        },
        {
            releaseDate: "December 26, 2026",
            country: "New Zealand (Boxing Day)",
        },
    ];
    return (
        <div className="pt-20 px-2">
            <div>
                <h1 className="font-bold text-3xl ">BackGround of Movie</h1>
                <br />
                <p>
                    Jumanji already has two parts released. This movie theme is
                    based on a movie game that looks like real world. When you
                    start the game it takes characters inside of the game and
                    you have to pass the level or you die.
                    <br />
                    <br />
                    The main character of game is <strong>Bravestone</strong>
                    In part-I of jumanji that character was assigned to a boy
                    named <strong>Spencer</strong> He becomes strong in the game
                    and in part-1 they all decide to destroy the game.
                    <br />
                    <br />
                    But spencer takes that game back to his house without
                    telling his friends. He fixes it. His life after High School
                    was totaly full of shit. So he decides to go into game again
                    because in game he is really cool guy and powerfull. In
                    part-II his grandpa and granpa's friend Marven also goes
                    into the game second time they also win the game and game
                    ends.
                    <br />
                    <br />
                    Right after they all decide to meet in spencer's grandpa old
                    hotel where they where sitting and suddenly they realize
                    that jumanji has came out of the game.
                    <br />
                    <br />
                    This is where the third part of movie starts now they have
                    to stop them.
                </p>
            </div>
            <div>
                <br />
                <h2 className="font-bold text-2xl ">Release Date</h2>
                <br />
                <ul>
                    {data.map((e) => (
                        <li key={e.country}>
                            <strong>{e.releaseDate}</strong>
                            <p>{e.country}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Jumanji;
