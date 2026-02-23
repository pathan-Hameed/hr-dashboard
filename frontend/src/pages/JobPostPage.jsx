import JobPostForm from "../components/job/JobPostForm";
import ListJobs from "../components/ListJobs";
import Sidebar from "../components/Sidebar";

export default function JobPostPage() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-6">
      <Sidebar />
      <div className="flex flex-col items-baseline gap-4 md:gap-8">
      <JobPostForm />
      <ListJobs />
      </div>
    </div>
  );
}