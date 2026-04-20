import { Provider } from 'react-redux';
import store from './app/store';
import AppRouter from './routes/AppRouter';
import './assets/styles/global.css';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { useEffect, useState } from 'react';
import LoadingScreen from './components/common/LoadingScreen';

const App = () => {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setReady(true), 300);
        return () => clearTimeout(t);
}, []);

if (!ready) return <LoadingScreen/>;

return (
        <Provider store={store} >
            <ThemeProvider>
            <AppRouter />
            </ThemeProvider>
        </Provider>
    );
};
    

  export default App;