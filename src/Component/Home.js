import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

function Home(){

    const {theme,setTheme} = useContext(ThemeContext);
      // console.log();
    return(
        <>
        <p>THis is Home page</p>
        </>
    )
}

export default Home;