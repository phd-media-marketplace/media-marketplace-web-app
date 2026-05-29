import { useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { CreditCard, FileText, ReceiptText, TrendingUp, Wallet } from "lucide-react";
import { toast } from "sonner";
import Header from "@/components/universal/Header";
import { formatCurrency } from "@/utils/formatters";
import { getErrorMessage } from "@/utils/error-handler";
import { useAuthStore } from "@/features/auth/store/auth-store";
import Loader from "@/components/universal/Loader";
import LoadingError from "@/components/universal/LoadingError";
import { InvoicesTable } from "@/features/agency-client-features/billing/components";
import SummaryCards from "@/components/universal/SummaryCards";
import type { SummaryCardsProps } from "@/components/universal/SummaryCards";
import { InvoiceFilters } from "@/features/media-partner-features/billing/components";
import {
  cancelInvoice,
  listInvoices,
  recordPayment,
  sendInvoice,
} from "@/features/agency-client-features/billing/api";
import type { Invoice, InvoiceStatus } from "@/types/invoice";


const STATUS_FILTERS: Array<{ label: string; value: "ALL" | InvoiceStatus }> = [
  { label: "All statuses", value: "ALL" },
  { label: "Draft", value: "DRAFT" },
  { label: "Sent", value: "SENT" },
  { label: "Pending", value: "PENDING" },
  { label: "Partially Paid", value: "PARTIALLY_PAID" },
  { label: "Paid", value: "PAID" },
  { label: "Overdue", value: "OVERDUE" },
  { label: "Cancelled", value: "CANCELLED" },
];


export default function BillingPage() {
  const [statusFilter, setStatusFilter] = useState<"ALL" | InvoiceStatus>("ALL");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  const workspaceTitle = user?.tenantType === "CLIENT" ? "Client Billing" : "Agency Billing";
  const returnPath = user?.tenantType === "CLIENT" ? "/client/dashboard" : "/agency/dashboard";

  const invoicesQuery = useQuery({
    queryKey: ["agency-billing", "invoices", { search, statusFilter }],
    queryFn: () =>
      listInvoices({
        search: search || undefined,
        status: statusFilter === "ALL" ? undefined : statusFilter,
        page: 1,
        limit: 1000,
        sortBy: "createdAt",
        sortOrder: "desc",
      }),
  });

  const sendMutation = useMutation({
    mutationFn: (invoice: Invoice) => sendInvoice(invoice.id, {}),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["agency-billing"] });
      toast.success("Invoice sent successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Unable to send invoice."));
    },
  });

  const paymentMutation = useMutation({
    mutationFn: (invoice: Invoice) =>
      recordPayment(invoice.id, {
        amount: Math.max(invoice.totalAmount - invoice.paidAmount, 0),
        paymentDate: new Date().toISOString(),
        method: "BANK_TRANSFER",
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["agency-billing"] });
      toast.success("Payment recorded successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Unable to record payment."));
    },
  });

  const cancelMutation = useMutation({
    mutationFn: (invoice: Invoice) => cancelInvoice(invoice.id, { reason: "Cancelled by billing operator" }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["agency-billing"] });
      toast.success("Invoice cancelled successfully");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Unable to cancel invoice."));
    },
  });

  const invoices = useMemo(() => invoicesQuery.data?.invoices ?? [], [invoicesQuery.data?.invoices]);

  const summary = useMemo(() => {
    const totalInvoices = invoices.length;
    const totalDue = invoices.reduce((sum, invoice) => sum + Math.max(invoice.totalAmount - invoice.paidAmount, 0), 0);
    const totalPaid = invoices.reduce((sum, invoice) => sum + invoice.paidAmount, 0);
    const openInvoices = invoices.filter((invoice) => !["PAID", "CANCELLED"].includes(invoice.status)).length;

    return { totalInvoices, totalDue, totalPaid, openInvoices };
  }, [invoices]);

  const billingSummaryCardsData = useMemo<SummaryCardsProps[]>(() => {
    return [
      {
        title: "Total Invoices",
        value: summary.totalInvoices,
        icon: FileText,
        change: "Live",
        trendIcon: TrendingUp,
        footerText: "Matching current filters",
        bgColor: "from-indigo-500 to-blue-700",
      },
      {
        title: "Total Due",
        value: `GHS ${formatCurrency(summary.totalDue, false)}`,
        icon: Wallet,
        change: "Live",
        trendIcon: TrendingUp,
        footerText: "Outstanding balance",
        bgColor: "from-amber-500 to-orange-700",
      },
      {
        title: "Paid",
        value: `GHS ${formatCurrency(summary.totalPaid, false)}`,
        icon: CreditCard,
        change: "Live",
        trendIcon: TrendingUp,
        footerText: "Recorded payments",
        bgColor: "from-emerald-500 to-green-700",
      },
      {
        title: "Open Invoices",
        value: summary.openInvoices,
        icon: ReceiptText,
        change: "Live",
        trendIcon: TrendingUp,
        footerText: "Awaiting settlement",
        bgColor: "from-rose-500 to-red-700",
      },
    ];
  }, [summary]);


  if (invoicesQuery.isLoading) {
    return <Loader title="Loading invoices..." message="Fetching your invoices from the server." />;
  }

  if (invoicesQuery.isError) {
    return (
      <LoadingError
        title="Unable to Load Invoices"
        message={getErrorMessage(invoicesQuery.error, "We could not load your invoices.")}
        onRetry={() => invoicesQuery.refetch()}
        OnReturn={() => navigate(returnPath)}
        returnBtnText="Back to Dashboard"
      />
    );
  }
  return (
    <div className="space-y-6 pb-10">
      <Header
        title={workspaceTitle}
        description="Create, review, and track invoices across your billing workspace."
        backbtnVisible={true}
        returnTofunc={() => navigate(returnPath)}
        backbtnText="Dashboard"
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {billingSummaryCardsData.map((card, index) => (
          <SummaryCards key={index} {...card} />
        ))}
      </div>

      <Card className="border border-violet-100">
        <CardContent className="space-y-4 p-4 sm:p-6">
          <InvoiceFilters
            searchQuery={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            statusOptions={STATUS_FILTERS}
            resultsCount={invoices.length}
          />

          <InvoicesTable
            invoices={invoices}
            onViewInvoice={(invoice) => navigate(`/agency/billing/${invoice.id}`)}
            onSendInvoice={(invoice) => sendMutation.mutate(invoice)}
            onRecordPayment={(invoice) => paymentMutation.mutate(invoice)}
            onCancelInvoice={(invoice) => cancelMutation.mutate(invoice)}
            showActions
          />
        </CardContent>
      </Card>
    </div>
  );
}
