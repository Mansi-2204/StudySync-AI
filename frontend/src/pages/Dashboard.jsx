import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Dashboard() {
  return (
    <div>
      <Navbar />

      <section className="min-h-screen bg-gray-100 p-10">
        <h1 className="text-3xl font-bold mb-4">
          Welcome to Your Dashboard
        </h1>

        <p className="text-gray-600 mb-8">
          Manage your study plans and track your progress.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-xl shadow">
            <h2 className="text-xl font-bold">My Subjects</h2>
            <p className="text-gray-600 mt-2">Manage your subjects.</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow">
            <h2 className="text-xl font-bold">My Timetable</h2>
            <p className="text-gray-600 mt-2">View your study schedule.</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow">
            <h2 className="text-xl font-bold">My Progress</h2>
            <p className="text-gray-600 mt-2">Track your learning progress.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Dashboard;