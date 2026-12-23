import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Overview from "./pages/Overview";
import Resumes from "./pages/Resumes";
import Jobs from "./pages/Jobs";
import Train from "./pages/Train";

export default function App() {
  return (
    <div className="flex h-screen bg-paper-100">
      <Sidebar />
      <main className="flex-1 overflow-y-auto px-10 py-9">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/resumes" element={<Resumes />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/train" element={<Train />} />
        </Routes>
      </main>
    </div>
  );
}
