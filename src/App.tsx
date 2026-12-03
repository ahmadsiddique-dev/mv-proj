import Footer from "./components/elements/Footer";
import { Hero } from "./components/elements/Hero";
import Section1 from "./components/elements/Section1";
import Section2 from "./components/elements/Section2";
import Section3 from "./components/elements/Section3";

const App = () => {
    return (
        <div>
            <Hero />
            <Section1 />
            <Section2 />
            <Section3 />
            <Footer />
        </div>
    );
};

export default App;
