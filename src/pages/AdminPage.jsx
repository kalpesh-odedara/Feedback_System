import { useState, useMemo, useEffect } from "react";
import { Search, Trash2, Lock, LogIn, LogOut, Star, BarChart3, User, Mail, Award, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { getFeedbackList, deleteFeedback } from "@/lib/feedback";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import Layout from "@/components/Layout";

const ADMIN_PASSWORD = "12345";

const AdminPage = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("feedback"); // 'login', 'feedback', 'contact', 'highest'
  const [data, setData] = useState({
    feedback: [],
    login: [],
    contact: []
  });

  const loadData = () => {
    try {
      const feedback = getFeedbackList();
      const login = JSON.parse(localStorage.getItem("login_data") || "[]");
      const contact = JSON.parse(localStorage.getItem("contact_data") || "[]");
      setData({ feedback, login, contact });
    } catch {
      setData({ feedback: [], login: [], contact: [] });
    }
  };

  useEffect(() => {
    if (loggedIn) loadData();
  }, [loggedIn]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setLoggedIn(true);
      toast.success("Logged in as Admin");
    } else {
      toast.error("Invalid password");
    }
    setPassword("");
  };

  const handleDeleteFeedback = (id) => {
    deleteFeedback(id);
    loadData();
    toast.success("Feedback entry deleted");
  };

  const filteredFeedback = useMemo(() =>
    data.feedback.filter((f) =>
      f.facultyName.toLowerCase().includes(search.toLowerCase()) ||
      f.subject.toLowerCase().includes(search.toLowerCase())
    ), [data.feedback, search]);

  const chartData = useMemo(() => {
    const map = {};

    data.feedback.forEach((f) => {
      if (!map[f.facultyName]) {
        map[f.facultyName] = {
          totalScore: 0,
          count: 0,
          scores: [] // Store individual averages for distribution if needed
        };
      }

      // Calculate average for this specific feedback entry
      let entrySum = 0;
      let entryCount = 0;

      // Handle new detailed ratings
      if (f.ratings) {
        const values = Object.values(f.ratings);
        if (values.length > 0) {
          entrySum += values.reduce((a, b) => a + b, 0);
          entryCount += values.length;
        }
      }
      // Handle legacy ratings (fallback)
      else if (f.teachingRating || f.punctualityRating || f.supportRating) {
        const t = f.teachingRating || 0;
        const p = f.punctualityRating || 0;
        const s = f.supportRating || 0;
        // Count only non-zero or assume 3 if structure exists
        let c = 0;
        if (f.teachingRating) c++;
        if (f.punctualityRating) c++;
        if (f.supportRating) c++;

        if (c > 0) {
          entrySum += (t + p + s);
          entryCount += c;
        }
      }

      if (entryCount > 0) {
        const entryAvg = entrySum / entryCount;
        map[f.facultyName].totalScore += entryAvg;
        map[f.facultyName].count += 1;
      }
    });

    return Object.entries(map).map(([name, data]) => {
      const overallAvg = data.count > 0 ? (data.totalScore / data.count).toFixed(1) : "0.0";
      return {
        name: name, // Full name for list, or short for chart
        displayName: name.split(" ").slice(-1)[0],
        Average: +overallAvg,
        ReviewCount: data.count
      };
    });
  }, [data.feedback]);

  const highestRated = useMemo(() => {
    return [...chartData].sort((a, b) => b.Average - a.Average).slice(0, 5);
  }, [chartData]);

  if (!loggedIn) {
    return (
      <Layout>
        <section className="py-20 min-h-[60vh] flex items-center justify-center">
          <div className="card-academic w-full max-w-sm text-center">
            <Lock className="h-12 w-12 text-gold mx-auto mb-4" />
            <h1 className="text-2xl font-bold font-serif mb-1">Admin Access</h1>
            <p className="text-muted-foreground text-sm mb-6">Enter password to continue.</p>
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                placeholder="Password"
                className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-navy text-white py-2.5 rounded-md font-medium hover:bg-navy-light transition"
              >
                <LogIn className="h-4 w-4" /> Login
              </button>
            </form>
          </div>
        </section>
      </Layout>
    );
  }

  const TabButton = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all ${activeTab === id
        ? "bg-navy text-gold shadow-md"
        : "bg-white text-gray-600 hover:bg-gray-100"
        }`}
    >
      <Icon className="h-4 w-4" /> {label}
    </button>
  );

  return (
    <Layout>
      <section className="py-10 md:py-16 bg-gray-50/50 min-h-screen">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h1 className="text-3xl font-bold font-serif text-navy">
              Admin <span className="text-gold">Dashboard</span>
            </h1>
            <button
              onClick={() => setLoggedIn(false)}
              className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 transition font-medium bg-red-50 px-3 py-2 rounded-md"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 p-1 bg-gray-200/50 rounded-xl w-fit">
            <TabButton id="feedback" label="FEEDBACK DATA" icon={MessageSquare} />
            <TabButton id="login" label="LOGIN DATA" icon={User} />
            <TabButton id="contact" label="CONTACT DATA" icon={Mail} />
            <TabButton id="highest" label="HIGHEST RATING" icon={Award} />
          </div>

          {/* Content */}
          <div className="card-academic bg-white shadow-sm border border-gray-100 p-6 rounded-xl">
            {activeTab === "login" && (
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <User className="text-gold" /> Login History
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600 uppercase font-medium">
                      <tr>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {data.login.length === 0 ? (
                        <tr><td colSpan="3" className="px-4 py-8 text-center text-gray-500">No login data found.</td></tr>
                      ) : (
                        data.login.slice().reverse().map((l, i) => (
                          <tr key={i} className="hover:bg-gray-50 transition">
                            <td className="px-4 py-3 font-medium text-navy">{l.name}</td>
                            <td className="px-4 py-3 text-gray-600">{l.email}</td>
                            <td className="px-4 py-3 text-gray-500">{new Date(l.timestamp).toLocaleString()}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "contact" && (
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Mail className="text-gold" /> Contact Inquiries
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600 uppercase font-medium">
                      <tr>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Message</th>
                        <th className="px-4 py-3">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {data.contact.length === 0 ? (
                        <tr><td colSpan="4" className="px-4 py-8 text-center text-gray-500">No contact messages found.</td></tr>
                      ) : (
                        data.contact.slice().reverse().map((c, i) => (
                          <tr key={i} className="hover:bg-gray-50 transition">
                            <td className="px-4 py-3 font-medium text-navy">{c.name}</td>
                            <td className="px-4 py-3 text-gray-600">{c.email}</td>
                            <td className="px-4 py-3 text-gray-700 max-w-md truncate" title={c.message}>{c.message}</td>
                            <td className="px-4 py-3 text-gray-500">{new Date(c.timestamp).toLocaleString()}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "highest" && (
              <div>
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Award className="text-gold" /> Top Rated Faculty
                </h2>

                {highestRated.length > 0 && (
                  <div className="mb-8 p-6 border rounded-xl bg-white shadow-sm">
                    <h3 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Rankings Overview</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={highestRated} layout="vertical" margin={{ left: 40 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#eee" />
                        <XAxis type="number" domain={[0, 5]} hide />
                        <YAxis dataKey="displayName" type="category" width={100} tick={{ fill: '#1e293b', fontSize: 13, fontWeight: 500 }} />
                        <Tooltip
                          cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Bar dataKey="Average" fill="#cca43b" radius={[0, 4, 4, 0]} barSize={20} name="Avg Score">
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}

                {highestRated.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {highestRated.map((f, i) => (
                      <div key={i} className="border border-gold/20 rounded-lg p-6 bg-gradient-to-br from-white to-gold/5 shadow-sm relative overflow-hidden transition-all hover:shadow-md">
                        <div className="absolute top-0 right-0 bg-gold text-white text-xs font-bold px-3 py-1 rounded-bl-lg">Rank #{i + 1}</div>
                        <h3 className="text-xl font-bold text-navy mb-2 truncate" title={f.name}>{f.name}</h3>
                        <div className="flex items-baseline gap-2 mb-4">
                          <span className="text-4xl font-bold text-gold">{f.Average}</span>
                          <span className="text-sm text-gray-500 font-medium">/ 5.0</span>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between items-center bg-white/50 p-2 rounded">
                            <span className="text-gray-600 font-medium">Total Reviews</span>
                            <span className="font-bold text-navy">{f.ReviewCount}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div
                              className="bg-gold h-2 rounded-full transition-all duration-1000"
                              style={{ width: `${(f.Average / 5) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-500 py-12">Not enough data to determine rankings.</p>
                )}
              </div>
            )}

            {activeTab === "feedback" && (
              <div>
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <MessageSquare className="text-gold" /> Feedback Entries
                  </h2>
                  <div className="relative w-full md:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search faculty..."
                      className="w-full rounded-full border border-gray-200 bg-gray-50 pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>

                {chartData.length > 0 && (
                  <div className="mb-8 p-6 border rounded-xl bg-white shadow-sm">
                    <h3 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Overall Performance</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                        <XAxis dataKey="displayName" axisLine={false} tickLine={false} tick={{ fill: '#666', fontSize: 12 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#666', fontSize: 12 }} domain={[0, 5]} />
                        <Tooltip
                          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                          cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                        />
                        <Legend />
                        <Bar name="Overall Score" dataKey="Average" fill="#1e293b" radius={[4, 4, 0, 0]} maxBarSize={50} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}

                <div className="overflow-x-auto rounded-lg border border-gray-100">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-navy text-white">
                      <tr>
                        <th className="px-4 py-3 font-medium">Faculty</th>
                        <th className="px-4 py-3 font-medium">Subject</th>
                        <th className="px-4 py-3 text-center font-medium">Ratings (Avg)</th>
                        <th className="px-4 py-3 font-medium">Comments</th>
                        <th className="px-4 py-3 font-medium">Date</th>
                        <th className="px-4 py-3 text-center font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredFeedback.length === 0 ? (
                        <tr><td colSpan="6" className="px-4 py-8 text-center text-gray-500">No feedback found.</td></tr>
                      ) : (
                        filteredFeedback.map((f, i) => {
                          // Calculate average of detailed ratings if available, else use legacy fields
                          let avgRating = 0;
                          if (f.ratings) {
                            const values = Object.values(f.ratings);
                            avgRating = values.reduce((a, b) => a + b, 0) / values.length;
                          } else {
                            avgRating = (f.teachingRating + f.punctualityRating + f.supportRating) / 3;
                          }

                          return (
                            <tr key={f.id} className="hover:bg-gray-50 transition">
                              <td className="px-4 py-3 font-medium text-navy">{f.facultyName}</td>
                              <td className="px-4 py-3 text-gray-600">{f.subject}</td>
                              <td className="px-4 py-3 text-center">
                                <span className="inline-flex items-center gap-1 bg-gold/10 text-gold-dark px-2 py-1 rounded-full text-xs font-bold">
                                  {avgRating.toFixed(1)} <Star className="h-3 w-3 fill-gold" />
                                </span>
                              </td>
                              <td className="px-4 py-3 text-gray-600 max-w-[200px] truncate" title={f.comments}>{f.comments || "—"}</td>
                              <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{new Date(f.timestamp).toLocaleDateString()}</td>
                              <td className="px-4 py-3 text-center">
                                <button
                                  onClick={() => handleDeleteFeedback(f.id)}
                                  className="text-gray-400 hover:text-red-500 transition p-1 hover:bg-red-50 rounded"
                                  title="Delete Entry"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AdminPage;
