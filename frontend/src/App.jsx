import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />

      <section className="py-16 px-8 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">
          Explore StudySync
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card title="Study Planning" description="Manage your daily study schedule." />
          <Card title="Progress Tracking" description="Track your learning progress." />
          <Card title="AI Study Planner" description="Generate personalized study plans." />
        </div>
      </section>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
      
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;