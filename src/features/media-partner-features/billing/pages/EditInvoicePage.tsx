import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/universal/Header";
import { WorkOrderSegmentsTable } from "@/features/agency-client-features/work-orders/components";
import { getInvoice, updateInvoice } from "@/features/media-partner-features/billing/api";
import { getErrorMessage } from "@/utils/error-handler";
import { formatCurrency, formatDate } from "@/utils/formatters";
import { toast } from "sonner";
import type { Invoice } from "@/types/invoice";
import Loader from "@/components/universal/Loader";
import LoadingError from "@/components/universal/LoadingError";
import InvalidID from "@/components/universal/InvalidID";

export default function EditInvoicePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { id } = useParams<{ id: string }>();
  const invoiceId = id ?? "";
  const invoiceQuery = useQuery({
    queryKey: ["media-partner-billing", "invoice", invoiceId],
    queryFn: () => getInvoice(invoiceId),
    enabled: Boolean(invoiceId),
  });

  const updateMutation = useMutation({
    mutationFn: (payload: { dueDate: string; notes: string | null }) =>
      updateInvoice(invoiceId, payload),
    onSuccess: async () => {
      toast.success("Invoice updated");
      await queryClient.invalidateQueries({ queryKey: ["media-partner-billing"] });
      navigate(`/media-partner/billing/${invoiceId}`);
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "Unable to update invoice."));
    },
  });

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

  async function handleSave(payload: { dueDate: string; notes: string | null }) {
    if (!invoiceId) return;

    await updateMutation.mutateAsync(payload);
  }

  if (!invoiceId) {
    return (
      <InvalidID
        title="Invalid Invoice"
        message="A valid invoice ID is required."
        btnText="Back to Billing"
        redirectPath="/media-partner/billing"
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
        OnReturn={() => navigate("/media-partner/billing")}
        returnBtnText="Back to Billing"
      />
    );
  }

  if (!invoiceQuery.data) {
    return (
      <div className="space-y-4 py-10">
        <p className="text-sm text-slate-600">Invoice not found.</p>
        <Button variant="outline" onClick={() => navigate("/media-partner/billing")}>Back to Billing</Button>
      </div>
    );
  }

  const invoice = invoiceQuery.data;

  return (
    <EditInvoiceForm
      invoice={invoice}
      isSaving={updateMutation.isPending}
      onSave={handleSave}
      onCancel={() => navigate(`/media-partner/billing/${invoice.id}`)}
      onBack={() => navigate("/media-partner/billing")}
      getStatusPillClasses={getStatusPillClasses}
    />
  );
}

interface EditInvoiceFormProps {
  invoice: Invoice;
  isSaving: boolean;
  onSave: (payload: { dueDate: string; notes: string | null }) => Promise<void>;
  onCancel: () => void;
  onBack: () => void;
  getStatusPillClasses: (status: Invoice["status"]) => string;
}

function EditInvoiceForm({
  invoice,
  isSaving,
  onSave,
  onCancel,
  onBack,
  getStatusPillClasses,
}: EditInvoiceFormProps) {
  const [dueDate, setDueDate] = useState(invoice.dueDate.slice(0, 10));
  const [notes, setNotes] = useState(invoice.notes || "");

  const outstandingAmount = useMemo(() => {
    return Math.max(invoice.totalAmount - invoice.paidAmount, 0);
  }, [invoice]);

  async function handleSave() {
    await onSave({
      dueDate,
      notes: notes || null,
    });
  }

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={onBack} className="flex items-center text-sm text-primary hover:bg-primary hover:text-white ">
        <span className="mr-1">Back</span>
      </Button>

      <Header
        title={invoice.invoiceNumber}
        description={`Issued on ${formatDate(invoice.issueDate)}`}
        returnTofunc={onCancel}
        backbtnText="Back to Invoice"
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
                <Input
                  type="date"
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                  className="mt-1 input-field"
                />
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

            <div className="space-y-3">
              <h2 className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Billed To</h2>
              <div>
                <label className="text-xs text-slate-500">Client</label>
                <p className="font-medium text-slate-900">{invoice.clientName}</p>
              </div>
              <div>
                <label className="text-xs text-slate-500">Contact Person</label>
                <p className="font-medium text-slate-900">{invoice.clientContactName ?? "-"}</p>
              </div>
              <div>
                <label className="text-xs text-slate-500">Contact Email</label>
                <p className="font-medium text-slate-900">{invoice.clientContactEmail ?? "-"}</p>
              </div>
              <div>
                <label className="text-xs text-slate-500">Contact Phone</label>
                <p className="font-medium text-slate-900">{invoice.clientContactPhone ?? "-"}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-200 pt-4 text-sm text-slate-600">
            <label className="text-xs text-slate-500">Description</label>
            <p>
              Invoice for {invoice.campaignName ? `campaign "${invoice.campaignName}"` : "services rendered"}
            </p>
          </div>
        </CardContent>

        <CardContent className="border-t border-slate-100 p-6">
          <WorkOrderSegmentsTable segments={invoice.lineItems} />
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:gap-8">
            <div className="w-full md:max-w-md">
              <label className="text-xs text-slate-500">Notes</label>
              <Textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="No additional notes."
                className="mt-1 min-h-20 lg:min-h-40 input-field h-auto resize-none"
              />
            </div>
            <div className="mt-6 ml-auto w-full max-w-xs space-y-3 rounded-lg bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500">Subtotal</p>
                <p className="font-medium text-slate-900">{invoice.currency} {formatCurrency(invoice.subtotal, false)}</p>
              </div>
              {invoice.discount ? (
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">Discount</p>
                  <p className="font-medium text-slate-900">{invoice.currency} {formatCurrency(invoice.discount, false)}</p>
                </div>
              ) : null}
              {invoice.tax?.taxAmount ? (
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">Tax ({invoice.tax.taxRate ?? 0}%)</p>
                  <p className="font-medium text-slate-900">{invoice.currency} {formatCurrency(invoice.tax.taxAmount, false)}</p>
                </div>
              ) : null}
              <div className="border-t border-slate-200 pt-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">Total</p>
                  <p className="font-semibold text-slate-900">{invoice.currency} {formatCurrency(invoice.totalAmount, false)}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500">Outstanding</p>
                <p className="font-semibold text-rose-700">{invoice.currency} {formatCurrency(outstandingAmount, false)}</p>
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex border-t border-slate-100 px-6 py-4">
          <div>
            <label className="text-xs text-slate-500">Issued by:</label>
            <p className="font-medium text-slate-900">{invoice.issuedByName}</p>
            <p>{invoice.issuedByRole.charAt(0).toUpperCase() + invoice.issuedByRole.split("_").join(" ").toLowerCase().slice(1)}</p>
          </div>
        </CardFooter>
      </Card>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button onClick={handleSave} disabled={isSaving || !dueDate} className="bg-primary text-white hover:bg-primary/90">
          {isSaving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  );
}
