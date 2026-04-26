import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import ROUTES from '../../routes/routePaths';

const PrivateRouter = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated
    ? <Outlet />
    : <Navigate to={ROUTES.LOGIN} replace />;
};

export default PrivateRouter;