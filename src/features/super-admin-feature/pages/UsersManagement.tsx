import { useNavigate } from "react-router-dom";
import Header from "@/components/universal/Header";
import NoDataCard from "@/components/universal/NoDataCard";

export default function UsersManagement() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <Header title="User Management" description="Role and account administration across the platform" backbtnVisible={false} />
      <NoDataCard title="Users API pending" message="The provided super admin reference does not yet define user-management endpoints, so this page is scaffolded for future integration." btnText="Back to dashboard" redirectFunc={() => navigate("/super-admin/dashboard")} />
    </div>
  );
}