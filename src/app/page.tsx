import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import StatsCard from "../../components/StatusCard";
import QuoteCard from "../../components/QuoteCard";

export default function Home() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="flex-1 p-6">
          <div className="grid xl:grid-cols-4 md:grid-cols-3 grid-cols-1 gap-6 mb-6">
            <StatsCard number="1209" label="Total Employees" />
            <StatsCard number="340" label="Total Employers" />
            <StatsCard number="1549" label="Total Workers" />

            <QuoteCard />
          </div>

          <div className="grid grid-cols-3 gap-6 h-70">
            <div className="bg-[#EDD1D1] rounded-lg"></div>

            <div className="col-span-2 bg-[#E0E7ED] rounded-lg"></div>
          </div>
        </main>
      </div>
    </div>
  );
}
