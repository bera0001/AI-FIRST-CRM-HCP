import { Link } from "react-router-dom";
import { FaUserMd, FaClipboardList, FaRobot, FaHistory } from "react-icons/fa";

export default function Dashboard() {
  const cards = [
    { title: "Doctors", value: "142", icon: <FaUserMd size={28} />, color: "bg-blue-500" },
    { title: "Interactions", value: "956", icon: <FaClipboardList size={28} />, color: "bg-green-500" },
    { title: "AI Insights", value: "27", icon: <FaRobot size={28} />, color: "bg-purple-500" },
    { title: "Follow-ups", value: "18", icon: <FaHistory size={28} />, color: "bg-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-indigo-700 text-white p-5 shadow-md">
        <h1 className="text-3xl font-bold">AI First CRM</h1>
        <p className="text-indigo-200">Healthcare Professional Module</p>
      </div>

      <div className="p-8">
        <h2 className="text-2xl font-semibold mb-6">Dashboard</h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`${card.color} text-white rounded-xl p-6 shadow-lg`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-lg">{card.title}</p>
                  <h2 className="text-3xl font-bold mt-2">{card.value}</h2>
                </div>

                {card.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-10 flex gap-4">
          <Link to="/log">
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">
              Log Interaction
            </button>
          </Link>

          <Link to="/history">
            <button className="bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-800">
              View History
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}