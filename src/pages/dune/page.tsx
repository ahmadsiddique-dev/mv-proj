const Dune = () => {
    const data = [
        {
            releaseDate: "December 15, 2026",
            country:
                "Colombia, plus early previews/select markets like Sweden and South Africa.",
        },
        {
            releaseDate: "December 16, 2026",
            country:
                "Australia, Georgia, Hong Kong, Indonesia, Philippines, and other international markets.",
        },
        {
            releaseDate: "December 17, 2026",
            country: "Nicaragua and Panama.",
        },
        {
            releaseDate: "December 18, 2026",
            country:
                "United States, Canada, United Kingdom, India, Japan, and Norway",
        },
    ];
    return (
        <div className="pt-20 px-2">
            <h1 className="font-bold text-3xl">Previously:</h1>
            <br />
            <div>
                Emperor <strong>Shaddam IV</strong> ordered{" "}
                <strong>House Atreides</strong> which was ruled by{" "}
                <strong>Duke leto</strong> to go and control{" "}
                <strong>Arrakis </strong>
                where spice was produced. For those who don't know spice is a
                drug which works as a fuel for Navigators to show right path for
                traveling. While it was also used for different purpose and a
                right one can see the future as well.
                <br />
                <br />
            </div>
            <br />
            <h2 className="font-bold text-2xl">Plan:</h2>
            <p>
                House Atreides was getting popularity so Emperor felt Danger and
                he thought a planned. As before Atreides there was another house
                that was controlling the spice bussiness these both houses are{" "}
                <strong>enemies</strong> of each other while Emperor thought
                that <strong>House Harkonnen's ruler Baron</strong> can kill
                Leto and then all will be set and his hands will be clean.
                <br />
                <br />
                So as planned they killed the leto but his son{" "}
                <strong>Paul Atreides</strong> was not killed so he escaped and
                joined <strong>Freman(resident of Arrakis). </strong> Where
                first he killed a man in a duel and then they let him come in
                their army slowly slowly he become the leader of Freman and then
                at the end of the part-II he(Paul) asks for the marriage to the
                Older daughter of Shaddam since Shaddam doesn't have any son so
                Techniqly the new ruler will be Paul Atreides.
                <br />
                <br />
                No in part-III there we will be able to see a lot of deaths
                according to the books (61 Billion people died in this war)
                fremen becomes free now there will be no one to stop this.
                <br />
                <br />
            </p>
            <h2 className="font-bold text-2xl">Release Date:</h2>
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
    );
};

export default Dune;
