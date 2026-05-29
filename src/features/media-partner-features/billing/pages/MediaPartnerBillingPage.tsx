import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, FileText, Wallet, BanknoteX, TrendingUp, BanknoteArrowDown } from "lucide-react";
import { toast } from "sonner";
import Header from "@/components/universal/Header";
import { formatCurrency } from "@/utils/formatters";
import { getErrorMessage } from "@/utils/error-handler";
import type { Invoice, InvoiceRecipientType, InvoiceStatus } from "@/types/invoice";
import type { WorkOrderSegment } from "@/types/work-order";
import {
  cancelInvoice,
  createInvoice,
  listInvoices,
  generateInvoice,
  recordPayment,
  sendInvoice,
} from "@/features/media-partner-features/billing/api";
import { InvoiceCreatePanel, InvoiceFilters, InvoicesTable } from "@/features/media-partner-features/billing/components";
import Loader from "@/components/universal/Loader";
import LoadingError from "@/components/universal/LoadingError";
import SummaryCards from "@/components/universal/SummaryCards";
import type { SummaryCardsProps } from "@/components/universal/SummaryCards";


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

function buildLineItem(segmentName: string, unitRate: number): WorkOrderSegment {
  return {
    segmentId: `seg-${segmentName.toLowerCase().replace(/\s+/g, "-")}`,
    segmentName,
    segmentClass: "STANDARD",
    adType: "COMMERCIAL",
    days: ["MONDAY", "WEDNESDAY", "FRIDAY"],
    timeSlot: "18:00 - 20:00",
    totalSpots: 1,
    unitRate,
    totalAmount: unitRate,
  };
}

export default function MediaPartnerBillingPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // filter states
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | InvoiceStatus>("ALL");
  const [creating, setCreating] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [createPopupOpen, setCreatePopupOpen] = useState(false);

  // Media partner only controls for create/generate.
  const [recipientType] = useState<InvoiceRecipientType>("AGENCY");
  const [recipientId, setRecipientId] = useState("");
  const [workOrderNumber, setWorkOrderNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");

  const invoicesQuery = useQuery({
    queryKey: ["media-partner-billing", "invoices"],
    queryFn: () => listInvoices({ page: 1, limit: 1000, sortBy: "createdAt", sortOrder: "desc" }),
  });

  const invoices = useMemo(() => invoicesQuery.data?.invoices ?? [], [invoicesQuery.data?.invoices]);

  const workOrderNumbers = useMemo(() => {
    if (!invoices) return [];
    const uniqueNumbers = new Set<string>();
    invoices.forEach((invoice) => {
      if (invoice.workOrderNumber) {
        uniqueNumbers.add(invoice.workOrderNumber);
      }
    });
    return Array.from(uniqueNumbers);
  }, [invoices]);

  const filteredInvoices = useMemo(() => {
    const basedFiltered = invoices.filter((invoice) => {
      if (statusFilter !== "ALL") {
        return invoice.status === statusFilter;
      }

      if (search.trim()) {
        const query = search.toLowerCase();
        const matchesClient = invoice.clientName.toLowerCase().includes(query);
        const matchesInvoiceNumber = invoice.invoiceNumber.toLowerCase().includes(query);

        if (!matchesClient && !matchesInvoiceNumber) {
          return false;
        }
      }

      return true;
    });

    return basedFiltered;
  }, [invoices, search, statusFilter]);

  const summary = useMemo(() => {
    const totalInvoiced = filteredInvoices.reduce((sum, invoice) => sum + invoice.totalAmount, 0);
    const totalReceived = filteredInvoices.reduce((sum, invoice) => sum + invoice.paidAmount, 0);
    const totalOutstanding = Math.max(totalInvoiced - totalReceived, 0);
    const sentCount = filteredInvoices.filter((invoice) => invoice.status === "SENT").length;

    return {
      totalInvoices: filteredInvoices.length,
      totalInvoiced,
      totalReceived,
      totalOutstanding,
      sentCount,
    };
  }, [filteredInvoices]);

  const billingSummaryCardsData = useMemo<SummaryCardsProps[]>(() => {
    return [
      {
        title: "Total Invoices",
        value: summary.totalInvoices,
        icon: FileText,
        change: '12%',
        trendIcon: TrendingUp,
        footerText: "Matching current filters",
        bgColor: "from-indigo-500 to-blue-700",
      },
      {
        title: "Total Invoiced",
        value: `GHS ${formatCurrency(summary.totalInvoiced, false)}`,
        icon: Wallet,
        footerText: "Gross billed amount",
        change: '12%',
        trendIcon: TrendingUp,
        bgColor: "from-amber-500 to-orange-700",
      },
      {
        title: "Total Received",
        value: `GHS ${formatCurrency(summary.totalReceived, false)}`,
        icon: BanknoteArrowDown,
        footerText: "Payments recorded",
        change: '12%',
        trendIcon: TrendingUp,
        bgColor: "from-emerald-500 to-green-700",
      },
      {
        title: "Outstanding",
        value: `GHS ${formatCurrency(summary.totalOutstanding, false)}`,
        icon: BanknoteX,
        footerText: `${summary.sentCount} sent invoice(s)`,
        change: '12%',
        trendIcon: TrendingUp,
        bgColor: "from-rose-500 to-red-700",
      },
    ];
  }, [summary]);


  async function handleCreateInvoice() {
    setCreating(true);
    try {
      await createInvoice({
        clientId: recipientId,
        workOrderNumber,
        issueDate: new Date().toISOString(),
        dueDate,
        lineItems: [
          buildLineItem(`Manual invoice for ${workOrderNumber}`, Number(amount)),
        ],
        tax: { taxRate: 0, taxAmount: 0 },
        discount: 0,
        currency: "GHS",
        notes: notes || null,
        recipientType,
        metadata: { source: "MANUAL" },
      });

      toast.success("Invoice created successfully");
      setRecipientId("");
      setWorkOrderNumber("");
      setAmount("");
      setDueDate("");
      setNotes("");
      setCreatePopupOpen(false);
      await queryClient.invalidateQueries({ queryKey: ["media-partner-billing"] });
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to create invoice."));
    } finally {
      setCreating(false);
    }
  }

  async function handleGenerateInvoice() {
    setGenerating(true);
    try {
      await generateInvoice({
        workOrderNumber,
        dueDate: dueDate || undefined,
        currency: "GHS",
        notes: notes || undefined,
      });
      toast.success("Invoice generated successfully");
      setCreatePopupOpen(false);
      await queryClient.invalidateQueries({ queryKey: ["media-partner-billing"] });
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to generate invoice."));
    } finally {
      setGenerating(false);
    }
  }

  async function handleSendInvoice(invoice: Invoice) {
    try {
      await sendInvoice(invoice.id, {});
      toast.success(`${invoice.invoiceNumber} sent`);
      await queryClient.invalidateQueries({ queryKey: ["media-partner-billing"] });
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to send invoice."));
    }
  }

  async function handleRecordPayment(invoice: Invoice) {
    try {
      await recordPayment(invoice.id, {
        amount: Math.max(invoice.totalAmount - invoice.paidAmount, 0),
        paymentDate: new Date().toISOString(),
        method: "BANK_TRANSFER",
      });
      toast.success(`Payment recorded for ${invoice.invoiceNumber}`);
      await queryClient.invalidateQueries({ queryKey: ["media-partner-billing"] });
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to record payment."));
    }
  }

  async function handleCancelInvoice(invoice: Invoice) {
    try {
      await cancelInvoice(invoice.id, { reason: "Cancelled by billing operator" });
      toast.success(`${invoice.invoiceNumber} cancelled`);
      await queryClient.invalidateQueries({ queryKey: ["media-partner-billing"] });
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to cancel invoice."));
    }
  }

  if (invoicesQuery.isLoading) {
    return <Loader title="Loading invoices..." message="Fetching billing records from the server." />;
  }

  if (invoicesQuery.isError) {
    return (
      <LoadingError
        title="Unable to Load Billing"
        message={getErrorMessage(invoicesQuery.error, "We could not load the invoice list.")}
        onRetry={() => invoicesQuery.refetch()}
        OnReturn={() => navigate("/media-partner")}
        returnBtnText="Back to Dashboard"
      />
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <Header
        title="Media Partner Billing"
        description="Create, generate, send, and track invoices across agency and direct clients."
        backbtnVisible={true}
        ctaFunc={() => setCreatePopupOpen(true)}
        ctabtnText="Generate New Invoice"
        ctaIcon={Plus}

      />

      <InvoiceCreatePanel
        open={createPopupOpen}
        onOpenChange={setCreatePopupOpen}
        workOrderNumber={workOrderNumber}
        dueDate={dueDate}
        notes={notes}
        onNotesChange={setNotes}
        onWorkOrderNumberChange={setWorkOrderNumber}
        // amount={amount}
        // onAmountChange={setAmount}
        onDueDateChange={setDueDate}
        onGenerateInvoiceAndSaveAsDraft={handleCreateInvoice}
        onGenerateInvoiceAndSend={handleGenerateInvoice}
        saving={creating}
        generating={generating}
        items={workOrderNumbers}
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
            resultsCount={filteredInvoices.length}
          />

          <InvoicesTable
            invoices={filteredInvoices}
            onViewInvoice={(invoice: Invoice) => navigate(`/media-partner/billing/${invoice.id}`)}
            onSendInvoice={handleSendInvoice}
            onRecordPayment={handleRecordPayment}
            onCancelInvoice={handleCancelInvoice}
            showActions
          />
        </CardContent>
      </Card>
    </div>
  );
}
