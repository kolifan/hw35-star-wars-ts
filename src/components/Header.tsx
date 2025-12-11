import Navigation from "./Navigation.tsx";
import {useContext} from "react";
import {SWContext} from "../utils/context.ts";
import {characters} from "../utils/constants.ts";
import {useLocation} from "react-router-dom";

const Header = () => {
    const {hero} = useContext(SWContext)
    const {pathname} = useLocation();

    let isMatch = true;
    if (pathname !== "/") {
        const heroLength = hero.length;
        const tail = pathname.slice(-heroLength);
        isMatch = tail === hero;
    }

    return (
        <header className="rounded-t-3xl bg-grey">
            <Navigation/>
            <h1 className="text-center text-4xl py-6">{isMatch ? characters[hero].name : "Error"}</h1>
        </header>
    )
}

export default Header;