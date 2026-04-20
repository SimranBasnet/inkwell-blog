import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import ROUTES from '../../routes/routePaths';

const PrivateRoute = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if( !isAuthenticated) {

    return (
   <Navigate 
   to={ROUTES.LOGIN}
   state = {{ from : location.pathname}}
    />
  );
}

return <Outlet/>;
};

export default PrivateRoute;
