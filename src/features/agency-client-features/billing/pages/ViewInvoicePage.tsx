import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/universal/Header";
import { WorkOrderSegmentsTable } from "@/features/agency-client-features/work-orders/components";
import { getInvoice } from "@/features/agency-client-features/billing/api";
import { getErrorMessage } from "@/utils/error-handler";
import { formatCurrency, formatDate } from "@/utils/formatters";
import type { Invoice } from "@/types/invoice";
import { ArrowLeft, Download } from "lucide-react";
import Loader from "@/components/universal/Loader";
import LoadingError from "@/components/universal/LoadingError";
import InvalidID from "@/components/universal/InvalidID";

export default function ViewInvoicePage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const invoiceId = id ?? "";
  const location = useLocation();

  const redirectPath = location.pathname.startsWith("/client/") ? "/client/billing" : "/agency/billing";

  const invoiceQuery = useQuery({
    queryKey: ["agency-billing", "invoice", invoiceId],
    queryFn: () => getInvoice(invoiceId),
    enabled: Boolean(invoiceId),
  });

  const invoice = invoiceQuery.data ?? null;

  const getStatusPillClasses = (status: Invoice["status"]) => {
    const styles: Record<Invoice["status"], string> = {
      DRAFT: "bg-slate-100 text-slate-700",
      SENT: "bg-indigo-100 text-indigo-700",
      PENDING: "bg-amber-100 text-amber-700",
      PARTIALLY_PAID: "bg-blue-100 text-blue-700",
      PAID: "bg-emerald-100 text-emerald-700",
      OVERDUE: "bg-rose-100 text-rose-700",
      CANCELLED: "bg-gray-100 text-gray-600",
    };

    return styles[status];
  };

  const outstandingAmount = useMemo(() => {
    if (!invoice) return 0;
    return Math.max(invoice.totalAmount - invoice.paidAmount, 0);
  }, [invoice]);

  const handleDownloadInvoice = () => {
    if (!invoice) return;

    // Create CSV data
    const csvData = [
      ["Invoice Details"],
      ["Invoice Number", invoice.invoiceNumber],
      ["Issue Date", formatDate(invoice.issueDate)],
      ["Due Date", formatDate(invoice.dueDate)],
      ["Status", invoice.status],
      [],
      ["Billed By"],
      ["Name", invoice.issuedByName],
      ["Role", invoice.issuedByRole],
      [],
      ["Line Items"],
      ["Segment Name", "Segment Class", "Ad Type", "Days", "Time Slot", "Total Spots", "Unit Rate", "Total Amount"],
      ...invoice.lineItems.map((item) => [
        item.segmentName,
        item.segmentClass,
        item.adType,
        item.days.join(","),
        item.timeSlot,
        item.totalSpots,
        item.unitRate,
        item.totalAmount,
      ]),
      [],
      ["Summary"],
      ["Subtotal", invoice.subtotal],
      ["Tax (%)", invoice.tax?.taxRate ?? 0],
      ["Tax Amount", invoice.tax?.taxAmount ?? 0],
      ["Discount", invoice.discount ?? 0],
      ["Total Amount", invoice.totalAmount],
      ["Paid Amount", invoice.paidAmount],
      ["Outstanding", outstandingAmount],
      [],
      ["Notes"],
      [invoice.notes ?? "No additional notes"],
    ];

    const csvString = csvData.map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${invoice.invoiceNumber}-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  if (!invoiceId) {
    return (
      <InvalidID
        title="Invalid Invoice"
        message="A valid invoice ID is required."
        btnText="Back to Billing"
        redirectPath={redirectPath}
      />
    );
  }

  if (invoiceQuery.isLoading) {
    return <Loader title="Loading invoice..." message="Fetching invoice details from the server." />;
  }

  if (invoiceQuery.isError) {
    return (
      <LoadingError
        title="Unable to Load Invoice"
        message={getErrorMessage(invoiceQuery.error, "We could not load this invoice.")}
        onRetry={() => invoiceQuery.refetch()}
          OnReturn={() => navigate(redirectPath)}
        returnBtnText="Back to Billing"
      />
    );
  }

  if (!invoice) {
    return (
      <div className="space-y-4 py-10">
        <p className="text-sm text-slate-600">Invoice not found.</p>
        <Button variant="outline" onClick={() => navigate(redirectPath)}>
          Back to Billing
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        className="flex items-center text-sm text-primary hover:bg-primary hover:text-white "
        onClick={() => navigate(redirectPath)}
      >
        <ArrowLeft className="mr-1" />
        Back to Billing
      </Button>
      <Header
        title={invoice.invoiceNumber}
        description={`Issued on ${formatDate(invoice.issueDate)}`}
        ctaFunc={handleDownloadInvoice}
        ctabtnText="Download Invoice"
        ctaIcon={Download}
      />

      <Card className="border border-violet-100 shadow-sm lg:px-6">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Invoice Details</h2>
              <div>
                <label className="text-xs text-slate-500">Invoice #</label>
                <p className="font-medium text-slate-900">{invoice.invoiceNumber}</p>
              </div>
              <div>
                <label className="text-xs text-slate-500">Issue Date</label>
                <p className="font-medium text-slate-900">{formatDate(invoice.issueDate)}</p>
              </div>
              <div>
                <label className="text-xs text-slate-500">Due Date</label>
                <p className="font-medium text-slate-900">{formatDate(invoice.dueDate)}</p>
              </div>
              <div>
                <label className="text-xs text-slate-500">Status</label>
                <p>
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusPillClasses(invoice.status)}`}>
                    {invoice.status.replace("_", " ")}
                  </span>
                </p>
              </div>
            </div>
            {/* Issuer Info */}
            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Issued By</h2>
              <div>
                <label className="text-xs text-slate-500">Name</label>
                <p className="font-medium text-slate-900">{invoice.issuedByName}</p>
              </div>
              <div>
                <label className="text-xs text-slate-500">Role</label>
                <p className="font-medium text-slate-900">
                  {invoice.issuedByRole.charAt(0).toUpperCase() + invoice.issuedByRole.split("_").join(" ").toLowerCase().slice(1)}
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 border-t border-slate-200 pt-4 text-sm text-slate-600">
            <label className="text-xs text-slate-500">Description</label>
            <p>
              Invoice for {invoice.campaignName ? `"${invoice.campaignName}" campaign associated with the work order number ${invoice.workOrderNumber}` : "services rendered"}
            </p>
          </div>
          {/* Invoice details */}
        </CardContent>
        <CardContent className="border-t border-slate-100 p-6">
          <WorkOrderSegmentsTable segments={invoice.lineItems} />
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:gap-8">
            <div>
              <label className="text-xs text-slate-500">Notes</label>
              <p className="text-sm text-slate-600">{invoice.notes ?? "No additional notes."}</p>
            </div>
            <div className="mt-6 ml-auto w-full max-w-xs space-y-3 rounded-lg bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500">Subtotal</p>
                <p className="font-medium text-slate-900">
                  {invoice.currency} {formatCurrency(invoice.subtotal, false)}
                </p>
              </div>
              {invoice.discount ? (
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">Discount</p>
                  <p className="font-medium text-slate-900">
                    {invoice.currency} {formatCurrency(invoice.discount, false)}
                  </p>
                </div>
              ) : null}
              {invoice.tax?.taxAmount ? (
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">Tax ({invoice.tax.taxRate ?? 0}%)</p>
                  <p className="font-medium text-slate-900">
                    {invoice.currency} {formatCurrency(invoice.tax.taxAmount, false)}
                  </p>
                </div>
              ) : null}
              <div className="border-t border-slate-200 pt-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">Total</p>
                  <p className="font-semibold text-slate-900">
                    {invoice.currency} {formatCurrency(invoice.totalAmount, false)}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500">Paid</p>
                <p className="font-semibold text-emerald-600">
                  {invoice.currency} {formatCurrency(invoice.paidAmount, false)}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500">Outstanding</p>
                <p className="font-semibold text-rose-500">
                  {invoice.currency} {formatCurrency(outstandingAmount, false)}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
