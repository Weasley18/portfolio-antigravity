import { Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Layout from './components/layout/Layout';
import ScrollManager from './components/layout/ScrollManager';
import PageMeta from './components/layout/PageMeta';
import { pages } from './routes';

// The router itself is supplied by main.jsx (browser) or entry-server.jsx
// (build-time prerender), so this tree is identical in both.
function App() {
    return (
        <MotionConfig reducedMotion="user">
            <ScrollManager />
            <PageMeta />
            <Routes>
                <Route path="/" element={<Layout />}>
                    {pages.map(({ path, Page }) =>
                        path === '/' ? <Route key={path} index element={<Page />} /> : <Route key={path} path={path === '*' ? '*' : path.slice(1)} element={<Page />} />,
                    )}
                    <Route path="projects" element={<Navigate to="/work" replace />} />
                </Route>
            </Routes>
        </MotionConfig>
    );
}

export default App;
