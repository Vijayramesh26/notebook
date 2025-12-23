<template>
  <v-container class="my-6">
    <v-card class="pa-6 mx-auto" max-width="900" elevation="6" rounded>
      <v-card-title class="headline font-weight-medium justify-space-between">
        Transactions
        <div>
          <v-btn small color="primary" @click="downloadCSV">CSV</v-btn>
          <v-btn small color="secondary" class="ml-2" @click="printTable">
            Print
          </v-btn>
        </div>
      </v-card-title>

      <v-card-text>
        <v-data-table
          :headers="headers"
          :items="items"
          :items-per-page="10"
          class="elevation-1"
          dense
          hide-default-footer
        >
          <!-- Date column formatted -->
          <template v-slot:item.date="{ item }">
            {{ formatDate(item.date) }}
          </template>

          <!-- Screenshot column -->
          <template v-slot:item.screenshotUrl="{ item }">
            <v-img
              v-if="item.screenshotUrl"
              :src="item.screenshotUrl"
              max-width="60"
              max-height="40"
              class="rounded"
            />
          </template>

          <!-- Actions column -->
          <template v-slot:item.actions="{ item }">
            <v-btn
              icon
              color="red"
              @click="deactivate(item.id)"
              small
              title="Deactivate"
            >
              <v-icon>mdi-delete</v-icon>
            </v-btn>
          </template>
        </v-data-table>
      </v-card-text>

      <!-- Pagination -->
      <v-card-actions class="justify-center">
        <v-pagination
          v-model="page"
          :length="pageCount"
          total-visible="5"
          color="primary"
        />
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script>
import { db } from "@/firebase.js";
import {
  collection,
  getDocs,
  query,
  orderBy,
  where,
  doc,
  updateDoc,
} from "firebase/firestore";

export default {
  data() {
    return {
      items: [],
      page: 1,
      itemsPerPage: 10,
      headers: [
        { text: "Date", value: "date" },
        { text: "Amount", value: "amount" },
        { text: "Reason", value: "reason" },
        { text: "From", value: "fromAccount" },
        { text: "To", value: "toAccount" },
        { text: "Mode", value: "paymentMode" },
        { text: "Image", value: "screenshotUrl", sortable: false },
        { text: "Actions", value: "actions", sortable: false },
      ],
    };
  },

  computed: {
    pageCount() {
      return Math.ceil(this.items.length / this.itemsPerPage);
    },
  },

  mounted() {
    this.loadData();
  },

  methods: {
    formatDate(ts) {
      if (!ts) return "";
      if (ts.toDate) return ts.toDate().toLocaleDateString();
      return ts;
    },

    async loadData() {
      const q = query(
        collection(db, "transactions"),
        where("isActive", "==", true),
        orderBy("createdAt", "desc")
      );
      const snap = await getDocs(q);
      this.items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    },

    async deactivate(id) {
      if (!confirm("Are you sure you want to deactivate this record?")) return;

      await updateDoc(doc(db, "transactions", id), {
        isActive: false,
        deletedAt: new Date(),
      });

      this.loadData();
    },

    downloadCSV() {
      const csvHeader = "Date,Amount,Reason,From,To,Mode\n";
      const csvBody = this.items
        .map((i) => {
          const dateStr = this.formatDate(i.date);
          return `"${dateStr}","${i.amount}","${i.reason}","${i.fromAccount}","${i.toAccount}","${i.paymentMode}"`;
        })
        .join("\n");

      const blob = new Blob([csvHeader + csvBody], { type: "text/csv" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "transactions.csv";
      link.click();
    },

    printTable() {
      window.print();
    },
  },
};
</script>

<style scoped>
.v-card {
  background-color: #ffffff;
  border-radius: 12px;
}
.v-card-title {
  color: #1e88e5;
}
.v-data-table {
  border-radius: 8px;
  overflow: hidden;
}
.v-btn {
  border-radius: 8px;
}
</style>
