import { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Modal,
} from "react-native";
import Toast from "react-native-toast-message";
import { useUpdateTicketStatus } from "../../../features/tickit/hooks/useUpdateTicketStatus";
import { useGetTickets } from "../../../features/tickit/hooks/useGetTickets";



type TicketStatus = "pending" | "complete";

type TicketRow = {
  _id: string;
  storeId: string;
  subject: string;
  decription: string;
  email: string;
  number: string;
  status: TicketStatus;
};

type TicketsResponse = {
  data: TicketRow[];
  page: number;
  totalPages: number;
  total: number;
};

function normalizeResponse(data: any): TicketsResponse {
  return data?.msg ?? data;
}

function StatusBadge({ status }: { status: TicketStatus }) {
  return (
    <View
      style={[
        styles.statusBadge,
        status === "pending" ? styles.pendingBadge : styles.completeBadge,
      ]}
    >
      <Text
        style={[
          styles.statusText,
          status === "pending" ? styles.pendingText : styles.completeText,
        ]}
      >
        {status}
      </Text>
    </View>
  );
}

function TicketDetailsModal({
  open,
  onClose,
  ticket,
}: {
  open: boolean;
  onClose: () => void;
  ticket: TicketRow | null;
}) {
  if (!ticket) return null;

  return (
    <Modal visible={open} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.detailsModal}>
          <View style={styles.handle} />

          <View style={styles.modalHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.smallTitle}>TICKET DETAILS</Text>
              <Text numberOfLines={1} style={styles.modalTitle}>
                {ticket.subject}
              </Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          <StatusBadge status={ticket.status} />

          <View style={styles.descriptionBox}>
            <Text style={styles.descriptionLabel}>Description</Text>
            <Text style={styles.descriptionText}>{ticket.decription}</Text>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.label}>Ticket ID</Text>
            <Text style={styles.value}>{ticket._id}</Text>

            <Text style={styles.label}>Store ID</Text>
            <Text style={styles.value}>{ticket.storeId}</Text>

            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{ticket.email}</Text>

            <Text style={styles.label}>Number</Text>
            <Text style={styles.value}>{ticket.number}</Text>

            <Text style={styles.label}>Status</Text>
            <StatusBadge status={ticket.status} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

function TicketCard({
  ticket,
  onView,
  onDone,
  isPending,
}: {
  ticket: TicketRow;
  onView: () => void;
  onDone: () => void;
  isPending: boolean;
}) {
  return (
    <View style={styles.ticketCard}>
      <View style={styles.ticketTop}>
        <View style={{ flex: 1 }}>
          <Text style={styles.smallTitle}>TICKET</Text>
          <Text numberOfLines={1} style={styles.ticketSubject}>
            {ticket.subject}
          </Text>
          <Text numberOfLines={1} style={styles.ticketEmail}>
            {ticket.email}
          </Text>
        </View>

        <StatusBadge status={ticket.status} />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Number</Text>
        <Text style={styles.infoValue}>{ticket.number}</Text>
      </View>

      <Text numberOfLines={1} style={styles.storeIdText}>
        Store ID: {ticket.storeId}
      </Text>

      <View style={styles.actionsRow}>
        <TouchableOpacity onPress={onView} style={styles.viewButton}>
          <Text style={styles.viewText}>View</Text>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={isPending}
          onPress={onDone}
          style={[styles.doneButton, isPending && styles.disabledButton]}
        >
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function TicketsList({
  rows,
  setRows,
}: {
  rows: TicketRow[];
  setRows: React.Dispatch<React.SetStateAction<TicketRow[]>>;
}) {
  const [open, setOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  const updateMutation = useUpdateTicketStatus();

  const selectedTicket =
    rows.find((row) => row._id === selectedTicketId) ?? null;

  const openTicket = (id: string) => {
    setSelectedTicketId(id);
    setOpen(true);
  };

  const markAsDone = (id: string) => {
    updateMutation.mutate(
      { _id: id },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: data?.msg || "Ticket marked as done",
          });

          setRows((prev) => prev.filter((row) => row._id !== id));
        },

        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Update Failed",
            text2: error?.response?.data || "Something went wrong",
          });
        },
      }
    );
  };

  if (rows.length === 0) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>No tickets found</Text>
      </View>
    );
  }

  return (
    <View style={styles.list}>
      {rows.map((row) => (
        <TicketCard
          key={row._id}
          ticket={row}
          onView={() => openTicket(row._id)}
          onDone={() => markAsDone(row._id)}
          isPending={updateMutation.isPending}
        />
      ))}

      <TicketDetailsModal
        open={open}
        onClose={() => setOpen(false)}
        ticket={selectedTicket}
      />
    </View>
  );
}

export default function TicketsManagementPage() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<TicketRow[]>([]);

  const { data, isLoading, isError, isFetching } = useGetTickets(page);

  const normalized = normalizeResponse(data);

  useEffect(() => {
    if (normalized?.data) {
      setRows(normalized.data);
    }
  }, [data]);

  const pageInfo = {
    page: normalized?.page ?? 1,
    totalPages: normalized?.totalPages ?? 1,
    total: normalized?.total ?? 0,
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator size="large" />
        <Text style={styles.mutedText}>Loading tickets...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>Something went wrong</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Tickets Management</Text>
          <Text style={styles.subtitle}>
            Review support tickets and mark completed requests.
          </Text>
        </View>

        <View style={styles.content}>
          {isFetching && (
            <Text style={styles.mutedText}>Updating tickets...</Text>
          )}

          <TicketsList rows={rows} setRows={setRows} />

          <View style={styles.pagination}>
            <TouchableOpacity
              disabled={page <= 1}
              onPress={() => setPage((old) => Math.max(1, old - 1))}
            >
              <Text style={[styles.pageArrow, page <= 1 && styles.disabledText]}>
                ‹
              </Text>
            </TouchableOpacity>

            <Text style={styles.pageText}>
              {pageInfo.page} / {pageInfo.totalPages}
            </Text>

            <TouchableOpacity
              disabled={pageInfo.page >= pageInfo.totalPages}
              onPress={() => setPage((old) => old + 1)}
            >
              <Text
                style={[
                  styles.pageArrow,
                  pageInfo.page >= pageInfo.totalPages && styles.disabledText,
                ]}
              >
                ›
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f5f2",
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 16,
  },

  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#18181b",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#71717a",
    lineHeight: 22,
  },

  content: {
    paddingHorizontal: 14,
    paddingBottom: 30,
    gap: 14,
  },

  list: {
    gap: 12,
  },

  ticketCard: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  ticketTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "flex-start",
  },

  smallTitle: {
    fontSize: 11,
    fontWeight: "900",
    color: "#a1a1aa",
    letterSpacing: 1,
  },

  ticketSubject: {
    marginTop: 4,
    fontSize: 21,
    fontWeight: "900",
    color: "#18181b",
  },

  ticketEmail: {
    marginTop: 5,
    fontSize: 13,
    color: "#71717a",
    fontWeight: "700",
  },

  statusBadge: {
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
    alignSelf: "flex-start",
  },

  pendingBadge: {
    backgroundColor: "#fef3c7",
  },

  completeBadge: {
    backgroundColor: "#dcfce7",
  },

  statusText: {
    fontSize: 11,
    fontWeight: "900",
    textTransform: "capitalize",
  },

  pendingText: {
    color: "#b45309",
  },

  completeText: {
    color: "#047857",
  },

  infoBox: {
    backgroundColor: "#f7f5f2",
    borderRadius: 18,
    padding: 14,
    marginTop: 14,
  },

  infoLabel: {
    fontSize: 12,
    color: "#71717a",
    fontWeight: "700",
  },

  infoValue: {
    marginTop: 5,
    fontSize: 15,
    color: "#18181b",
    fontWeight: "900",
  },

  storeIdText: {
    marginTop: 12,
    fontSize: 12,
    color: "#71717a",
    fontWeight: "700",
  },

  actionsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },

  viewButton: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },

  viewText: {
    color: "#ffffff",
    fontWeight: "900",
  },

  doneButton: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#059669",
    justifyContent: "center",
    alignItems: "center",
  },

  doneText: {
    color: "#ffffff",
    fontWeight: "900",
  },

  disabledButton: {
    opacity: 0.6,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },

  detailsModal: {
    maxHeight: "90%",
    backgroundColor: "#f7f5f2",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 18,
  },

  handle: {
    width: 46,
    height: 5,
    borderRadius: 999,
    backgroundColor: "#d4d4d8",
    alignSelf: "center",
    marginBottom: 16,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "flex-start",
    marginBottom: 14,
  },

  modalTitle: {
    marginTop: 4,
    fontSize: 28,
    fontWeight: "900",
    color: "#18181b",
  },

  close: {
    fontSize: 34,
    color: "#71717a",
  },

  descriptionBox: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 16,
    marginTop: 14,
    marginBottom: 14,
  },

  descriptionLabel: {
    fontSize: 12,
    color: "#71717a",
    fontWeight: "800",
    marginBottom: 8,
  },

  descriptionText: {
    fontSize: 14,
    color: "#18181b",
    fontWeight: "700",
    lineHeight: 22,
  },

  detailsCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 16,
  },

  label: {
    fontSize: 12,
    color: "#71717a",
    fontWeight: "800",
    marginTop: 10,
    marginBottom: 7,
  },

  value: {
    fontSize: 14,
    color: "#18181b",
    fontWeight: "800",
  },

  pagination: {
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 30,
  },

  pageArrow: {
    fontSize: 38,
    color: "#18181b",
    fontWeight: "900",
  },

  disabledText: {
    opacity: 0.25,
  },

  pageText: {
    fontSize: 14,
    fontWeight: "900",
    color: "#52525b",
  },

  emptyBox: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 24,
    alignItems: "center",
  },

  emptyText: {
    color: "#71717a",
    fontWeight: "800",
  },

  centerScreen: {
    flex: 1,
    backgroundColor: "#f7f5f2",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  mutedText: {
    marginTop: 10,
    color: "#71717a",
    fontWeight: "700",
    textAlign: "center",
  },

  errorText: {
    color: "#dc2626",
    fontWeight: "900",
    textAlign: "center",
  },
});