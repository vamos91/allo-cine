import { Navigate, Outlet } from "react-router";
import NavigationBar from "../navigation/NavigationBar";

const AdminLayout = () => {
    //get from context component
    const user = {token: true, admin: true}
    return (
        <div>
            <NavigationBar admin={user.admin} />
            Admin nav bar
           {user.admin ? <Outlet /> : <Navigate to="/"/>} 
        </div>
    );
};

export default AdminLayout;