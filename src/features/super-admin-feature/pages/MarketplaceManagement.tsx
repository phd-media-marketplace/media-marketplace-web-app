import { useNavigate } from "react-router-dom";
import Header from "@/components/universal/Header";
import NoDataCard from "@/components/universal/NoDataCard";

export default function MarketplaceManagement() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <Header title="Marketplace Oversight" description="High-level marketplace moderation and visibility" backbtnVisible={false} />
      <NoDataCard title="Marketplace API pending" message="Marketplace moderation endpoints were not included in the reference document, so this shell is ready for future wiring." btnText="Manage tenants" redirectFunc={() => navigate("/super-admin/tenants")} />
    </div>
  );
}