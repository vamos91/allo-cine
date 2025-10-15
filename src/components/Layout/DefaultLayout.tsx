import { Outlet } from "react-router";
import NavigationBar from "../navigation/NavigationBar";


const DefaultLayout = () => {
    const user = { token: true, admin: true }
    return (
        <div>
            <NavigationBar admin={user.admin} />
            {<Outlet />}
        </div>
    );
};

export default DefaultLayout;