const Footer = () => {
    return (
        <>
            <div className="w-full bg-black h-1"></div>
            <div className="flex flex-row justify-between px-6 items-center py-7">
                <div>
                    <h3 className="font-bold">Quick Links</h3>
                    <ul className="flex justify-center items-center gap-3">
                        <li>
                            <a href="/doomsday">Doomsday</a>
                        </li>
                        <li>
                            <a href="/dune">Dune-III</a>
                        </li>
                        <li>
                            <a href="/jumanji">Jumanji</a>
                        </li>
                    </ul>
                </div>
                <p className="text-center justify-center">
                    Built by Ahmad Siddique
                </p>
            </div>
        </>
    );
};

export default Footer;
