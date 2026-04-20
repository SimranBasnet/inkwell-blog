import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  loginUser,
  registerUser,
  logoutUser,
  clearAuthError,
} from '../features/auth/authSlice';
import ROUTES from '../routes/routePaths';

const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, token, loading, error, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const login = async (credentials) => {
    const result = await dispatch(loginUser(credentials));
    if (loginUser.fulfilled.match(result)) {

      const redirectTo = 
      location.state?.from || ROUTES.DASHBOARD;
      return { success: true };
    }
    return { success: false, error: result.payload };
  };

  const register = async (credentials) => {
    const result = await dispatch(registerUser(credentials));
    if (registerUser.fulfilled.match(result)) {
      navigate(ROUTES.DASHBOARD);
      return { success: true };
    }
    return { success: false, error: result.payload };
  };

  const logout = async () => {
    await dispatch(logoutUser());
    navigate(ROUTES.LOGIN);
  };

  const clearError = () => {
    dispatch(clearAuthError());
  };

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    clearError,
  };
};

export default useAuth;