import { Outlet } from "react-router-dom";
import Header from "../Header/Header";


const Root = () => {
    return (
        <div className="mx-3 mt-3 mb-3 md:mx-12">
            <Header></Header>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;