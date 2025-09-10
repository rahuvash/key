// src/components/features/dashboard/Dashboard (updated)
import StatsCard from "./StatsCard/StatsCard";
import AnswerStats from "./AnswerStats/AnswerStats";
import RecentAnswers from "./RecentAnswers/RecentAnswers";
import ProgramStats from "./ProgramStats/ProgramStats";

const Dashboard = () => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Analytics</h1>
        <div className="text-sm text-gray-500">
          January, 2023 - December, 2023
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard
          title="Sales Revenues"
          value="$220,123k"
          change="12%"
          changePositive={true}
        />
        <StatsCard title="Total Clients" value={477} />
        <StatsCard title="Total Programs" value={10} />
      </div>

      {/* Program Statistics */}
      <ProgramStats />

      {/* Answer Statistics */}
      <AnswerStats />

      {/* Recent Answers Section */}
      <RecentAnswers />

      <div className="text-center text-gray-500 text-sm mt-8">
        <p>2025 © KeyBridge Admin Panel</p>
      </div>
    </div>
  );
};

export default Dashboard;
