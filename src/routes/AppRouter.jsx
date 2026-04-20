import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ROUTES from './routePaths';
import Nav from '../components/layout/Nav';
import PrivateRoute   from '../components/layout/PrivateRoute';
import LoginPage      from '../pages/auth/LoginPage';
import RegisterPage   from '../pages/auth/RegisterPage';
import HomePage       from '../pages/blog/HomePage';
import PostDetailPage from '../pages/blog/PostDetailPage';
import DashboardPage  from '../pages/dashboard/DashboardPage';
import EditorPage     from '../pages/dashboard/EditorPage';
import NotFoundPage from '../pages/NotFoundPage';
import ScrollToTop from '../components/common/ScrollToTop';

const AppRouter = () => (
  <BrowserRouter>
  <ScrollToTop/>
  <Nav />
    <Routes>
      <Route path={ROUTES.HOME}        element={<HomePage />} />
      <Route path={ROUTES.LOGIN}       element={<LoginPage />} />
      <Route path={ROUTES.REGISTER}    element={<RegisterPage />} />
      <Route path={ROUTES.POST_DETAIL} element={<PostDetailPage />} />
      <Route element={<PrivateRoute />}>
        <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
        <Route path={ROUTES.NEW_POST}  element={<EditorPage />} />
        <Route path={ROUTES.EDIT_POST} element={<EditorPage />} />
        <Route path = '*' element = {<NotFoundPage/>}/>
      </Route>
    </Routes>
  </BrowserRouter>
);

export default AppRouter;