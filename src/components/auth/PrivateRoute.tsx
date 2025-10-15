
import { Navigate, Outlet } from "react-router";


const PrivateRoute = () => {
    const user = {token: true}
    return (
        <div>
            {user.token ? <Outlet /> : <Navigate to="/signin"/>}
        </div>
    );
};

export default PrivateRoute;