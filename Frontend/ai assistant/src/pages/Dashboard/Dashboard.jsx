import React, { useState, useEffect } from 'react';
import Spinner from '../../components/common/Spinner';
import progressService from "../../services/progressService";
import toast from 'react-hot-toast';
import { FileText, BookOpen, BrainCircuit, TrendingUp, Clock } from "lucide-react";
import { Link } from "react-router-dom";
const Dashboard = () => {

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await progressService.getDashboardData();
        
        setDashboardData(data.data);

      } catch (error) {
        toast.error("Failed to fetch dashboard data");
        console.error(error);
      } finally {
        setLoading(false)
      }
    };
    fetchDashboardData()
  }, []);

  if (loading) {
    return <Spinner />
  }

  if (!dashboardData || !dashboardData.overview) {
    return (
      <div className='min-h-screen bg-linear-to-r from-slate-50 via-white to-slate-50 flex items-center justify-center'>
        <div className='text-center'>
          <div className='inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-100 mb-4'>
            <TrendingUp className='w-8 h-8 text-slate-400' />
          </div>
          <p className='text-slate-600 text-sm'>No dashboard data available</p>
        </div>
      </div>
    );
  }

  const stats = [
    {
      label: "Total Documents",
      value: dashboardData.overview.totalDocuments,
      icon: FileText,
      gradient: "from-blue-400 to-cyan-500",
      shadowColor: "shadow-blue-500/25"
    },
    {
      label: "Total Flashcards",
      value: dashboardData.overview.totalFlashcards,
      icon: BookOpen,
      gradient: "from-purple-400 to-pink-500",
      shadowColor: "shadow-purple-500/25"
    },
    {
      label: "Total Quizzes",
      value: dashboardData.overview.totalQuizzes,
      icon: BrainCircuit,
      gradient: "from-emerald-400 to-teal-500",
      shadowColor: "shadow-emerald-500/25"
    },
  ];

  return (
    <div className="p-6 bg-slate-50 min-h-screen">

      <div className="max-w-7xl mx-auto space-y-6">

        {/*header*/}
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Dashboard
          </h1>
          <p className="text-sm text-slate-500">
            Track your learning progress and activity
          </p>
        </div>

        {/*stats Grid*/}
        <div className="grid md:grid-cols-3 gap-6">

          {stats.map((stat, index) => {
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex justify-between items-center
        transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02] cursor-pointer"
              >

                <div>
                  <span className="text-xs font-medium text-slate-500 uppercase">
                    {stat.label}
                  </span>

                  <div className="text-3xl font-bold text-slate-800 mt-2">
                    {stat.value}
                  </div>
                </div>

                <div className={`w-11 h-11 rounded-xl bg-linear-to-br ${stat.gradient} shadow-lg ${stat.shadowColor} flex items-center justify-center`}>
                  <stat.icon className="text-white" strokeWidth={2} />
                </div>

              </div>
            )
          })}

        </div>
        {/*recent activity*/}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm">

          <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">

            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
              <Clock className="w-5 h-5 text-slate-500" strokeWidth={2} />
            </div>

            <h3 className="font-semibold text-slate-700">
              Recent Activity
            </h3>

          </div>

          {dashboardData.recentActivity && (dashboardData.recentActivity.documents.length > 0 || dashboardData.recentActivity.quizzes.length < 0) ? (

            <div className="p-4 space-y-3">

              {
                [
                  ...(dashboardData.recentActivity.documents || []).map(doc => ({
                    id: doc._id,
                    description: doc.title,
                    timestamp: doc.lastAccessed,
                    link: `/documents/${doc._id}`,
                    type: "document"
                  })),
                  ...(dashboardData.recentActivity.quizzes || []).map(quiz => ({
                    id: quiz._id,
                    description: quiz.title,
                    timestamp: quiz.lastAttempted,
                    link: `/quizzes/${quiz._id}`,
                    type: "quiz"
                  })),
                ]
                  .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                  .map((activity, index) => {
                    return <div
                      key={activity.id || index}
                      className="flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition p-4 rounded-lg"
                    >

                      <div className="flex items-start gap-3">

                        <div className={`w-2 h-2 mt-2 rounded-full ${activity.type == "document" ?
                            "bg-blue-500"
                            : "bg-emerald-500"
                          }`}></div>

                        <div>

                          <p className="text-sm text-slate-700">
                            {activity.type === "document" ? "Accessed document" : "Attempted quiz"}
                            <span className="ml-1 font-medium">{activity.description}</span>
                          </p>

                          <p className="text-xs text-slate-500">
                            {new Date(activity.timestamp).toLocaleString()}
                          </p>

                        </div>

                      </div>

                      {activity.link && (
                       <Link
  to={activity.link}
  className="text-emerald-600 text-sm font-medium px-3 py-1 rounded-md hover:bg-emerald-100 transition"
>
  View
</Link>
                      )}

                    </div>
                  })}

            </div>

          ) : (

            <div className="text-center py-10">

              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Clock className="text-slate-400 w-5 h-5" />
              </div>

              <p className="text-slate-600 text-sm font-medium">
                No recent activity yet
              </p>

              <p className="text-slate-400 text-xs mt-1">
                start learning to see your progress here
              </p>

            </div>

          )}

        </div>

      </div>

    </div>
  )
}

export default Dashboard