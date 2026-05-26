import { useNavigate } from "react-router-dom";
import Header from "@/components/universal/Header";
import NoDataCard from "@/components/universal/NoDataCard";

export default function PackagesManagement() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <Header title="Package Moderation" description="Manage platform package inventory and approvals" backbtnVisible={false} />
      <NoDataCard title="Package API pending" message="Package-specific endpoints were not included in the super admin reference yet. The page structure is ready for future API binding." btnText="Open reports" redirectFunc={() => navigate("/super-admin/reports")} />
    </div>
  );
}