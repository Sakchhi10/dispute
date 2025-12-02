import { useEffect, useState } from "react";
import {
  Home,
  HandCoins,
  BellDot,
  List,
  Lock,
  ArrowUpRight,
  Warehouse,
  UserRoundCheck,
  ShieldCheck,
  ClipboardCheck,
  AlertTriangle,
  CheckCircle,
  Clock,
  CircleUserRound,
} from "lucide-react";

// --- API Endpoints ---
const API_OVERVIEW = "https://mockshivalik.cashwize.in/api/disputes/overview";
const API_DISPUTES = "https://mockshivalik.cashwize.in/api/disputes";
// ---------------------

export default function DisputeDashboard() {
  const [overview, setOverview] = useState(null);
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(5);

  const activeSidebarIndex = 1;

  useEffect(() => {
    fetchOverview();
    fetchDisputes(currentPage);
  }, [currentPage]);

  async function fetchOverview() {
    try {
      const res = await fetch(API_OVERVIEW);
      if (!res.ok) throw new Error("Failed to fetch overview data");
      const data = await res.json();
      setOverview(data.data);
    } catch (err) {
      console.error("Overview API Error:", err);
      setOverview({ totalDisputes: 0, open: 0, escalated: 0, resolved: 0 });
    }
  }

  async function fetchDisputes(page) {
    setLoading(true);
    try {
      const res = await fetch(`${API_DISPUTES}?page=${page}&limit=10`);
      if (!res.ok) throw new Error("Failed to fetch disputes data");
      const data = await res.json();
      setDisputes(data.data.disputes);
      setTotalPages(Math.ceil(data.data.total / 10));
    } catch (err) {
      console.error("Disputes API Error:", err);
      setDisputes([]);
    } finally {
      setLoading(false);
    }
  }

  if (loading || !overview)
    return <div className="p-6 text-xl font-semibold">Loading...</div>;


  const sidebarIcons = [
    "IMAGE",
    Home,
    CircleUserRound,
    HandCoins,
    ArrowUpRight,
    Warehouse,
    UserRoundCheck,
    ShieldCheck,
    ClipboardCheck,
    List,
    AlertTriangle,
  ];

  return (
    <div className="flex w-full min-h-screen bg-gray-100 font-sans text-gray-700">
      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 h-full w-16 bg-white shadow-md flex flex-col items-center z-10 rounded-4xl">
        {sidebarIcons.map((Icon, index) => (
          <div key={index} className="relative ">
            {/* Highlight marker */}
            {index === activeSidebarIndex && index !== 0 && (
              <div className="absolute left-0 top-1/2 -translate-x-full -translate-y-1/2 w-2 h-2 rotate-45 bg-indigo-600"></div>
            )}

            {Icon === "IMAGE" ? (
              <img
                src="/65.png"
                alt="Logo"
                className="w-8 h-8 mt-4 rounded-full object-cover"
              />
            ) : (
              <button
                className={`p-2 rounded-lg transition-colors 
                ${index === activeSidebarIndex
                    ? "hover:bg-indigo-700"
                    : "hover:bg-gray-100"
                  }`}
              >
                <Icon size={24} />
              </button>
            )}
          </div>
        ))}

        <div className="mt-auto p-2">
          <div className="w-8 h-8 rounded-full"></div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 ml-16">
        {/* TOPBAR */}
        <div className="flex justify-between items-center mb-6 bg-white rounded-4xl p-2 px-6 shadow-md">
          <div className="text-xl font-semibold">
            Dispute <span className="text-gray-400 text-sm">• Sunday, Mar 04</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 py-2 rounded-full"><BellDot /></div>
            <img src="/1.jpg" className="w-10 h-10 rounded-full object-cover" />
          </div>
        </div>

        {/* OVERVIEW CARDS */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <OverviewCard
            title="Total Disputes"
            value={overview.totalDisputes}
            color="gray"
          />
          <OverviewCard title="Open" value={overview.open} color="purple" />
          <OverviewCard title="Escalated" value={overview.escalated} color="red" />
          <OverviewCard title="Resolved" value={overview.resolved} color="green" />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-xl p-6 shadow-xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">All Disputes</h2>

            <div className="flex items-center gap-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search"
                  className="px-3 py-2 border rounded-lg pl-10 focus:ring-indigo-500 focus:border-indigo-500"
                />
                <svg
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <button className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">
                Filter
              </button>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold">
                + Dispute
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-gray-500 bg-gray-50 border-b">
                  {[
                    "DISPUTE ID",
                    "UID",
                    "TYPE",
                    "DESCRIPTION",
                    "STATUS",
                    "DURATION",
                    "CREATED ON",
                    "CREATED BY",
                    "IRN",
                  ].map((t) => (
                    <th
                      key={t}
                      className="py-3 text-xs font-semibold px-4 uppercase tracking-wider"
                    >
                      {t}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {disputes.map((d) => (
                  <tr key={d.id} className="border-b hover:bg-gray-50">
                    <td className="py-4 text-indigo-600 cursor-pointer font-medium px-4">
                      {d.disputeId}
                    </td>
                    <td className="py-4 text-indigo-600 px-4 font-medium">
                      {d.id || "-"}
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${typeColor(d.type)}`}>
                        {d.type}
                      </span>
                    </td>
                    <td className="py-4 text-gray-800">{d.description}</td>

                    <td className="py-4 flex items-center gap-2 px-4">
                      <span
                        className={`w-2 h-2 rounded-full ${statusDotColor(
                          d.status
                        )}`}
                      ></span>
                      <span className="text-sm font-medium">{d.status}</span>
                    </td>

                    <td className="py-4 px-4">
                      <div className="text-orange-500 font-semibold">
                        {d.duration?.hours ?? 0}h {d.duration?.minutes ?? 0}m
                      </div>
                      <div className="text-gray-400 text-xs">
                        {d.duration?.ongoing ? "Ongoing" : "Done"}
                      </div>
                    </td>

                    <td className="py-4 px-4 text-sm">
                      {d.createdAt?.date ?? "-"} <br /> {d.createdAt?.time ?? "-"}
                    </td>

                    <td className="py-4 px-4 text-sm font-medium">
                      {d.creator?.role ?? "-"}
                    </td>

                    <td className="py-4 px-4 text-blue-600 cursor-pointer">
                      {d.internalIrn ?? "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="flex items-center justify-end gap-2 mt-4 text-sm">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1 rounded border hover:bg-gray-100 text-gray-500 disabled:opacity-50"
              disabled={currentPage === 1}
            >
              &lt;
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`px-3 py-1 rounded font-medium transition-colors 
                ${p === currentPage
                    ? "bg-gray-200 text-gray-800"
                    : "bg-white border text-gray-600 hover:bg-gray-50"
                  }`}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1 rounded border hover:bg-gray-100 text-gray-500 disabled:opacity-50"
              disabled={currentPage === totalPages}
            >
              &gt;
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

// FUNCTIONS FOR CARD COLORS
const typeColor = (type) => {
  switch (type) {
    case "IP Whitelisting":
      return "bg-green-100 text-green-800";
    case "Email Change":
      return "bg-blue-100 text-blue-800";
    case "Mobile Change":
      return "bg-teal-100 text-teal-800";
    case "General":
      return "bg-purple-100 text-purple-800";
    case "Transactional":
      return "bg-orange-100 text-orange-800";
    case "Others":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const statusDotColor = (status) => {
  return status === "Open" ? "bg-indigo-500" : "bg-green-500";
};

// OVERVIEW CARD COMPONENT
function OverviewCard({ title, value, color }) {
  const cardStyles = {
    gray: { icon: Clock, iconColor: "text-gray-500", textColor: "text-black" },
    purple: { icon: Lock, iconColor: "text-purple-600", textColor: "text-purple-600" },
    red: { icon: AlertTriangle, iconColor: "text-red-600", textColor: "text-red-600" },
    green: { icon: CheckCircle, iconColor: "text-green-600", textColor: "text-green-600" },
  };

  const safeValue = value ?? "-";

  const { icon: Icon, iconColor, textColor } =
    cardStyles[color] || cardStyles.gray;

  return (
    <div className="bg-white p-5 rounded-xl shadow flex flex-col gap-2 border-l-4 border-b-2">
      <div className="flex justify-between items-start">
        <div className={`text-xl font-bold ${textColor}`}>{safeValue}</div>
        <Icon size={20} className={iconColor} />
      </div>
      <div className="text-gray-500 text-sm font-medium">{title}</div>
    </div>
  );
}
