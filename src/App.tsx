import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ServiceDetail from "./pages/ServiceDetail";
import NewsDetail from "./pages/NewsDetail";
import News from "./pages/News";
import AddNews from "./pages/AddNews";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="layanan/:serviceSlug" element={<ServiceDetail />} />
      <Route path="artikel">
        <Route index element={<News />} />
        <Route path="unggah-artikel" element={<AddNews />} />
        <Route path=":newsSlug" element={<NewsDetail />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
