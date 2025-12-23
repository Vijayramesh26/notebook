<template>
  <v-container class="my-6">
    <v-card class="pa-6 mx-auto" max-width="650" elevation="6" rounded>
      <v-card-title class="headline font-weight-medium justify-center">
        Add Transaction
      </v-card-title>

      <v-card-text>
        <v-row dense>
          <!-- Date -->
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.date"
              type="date"
              label="Date"
              outlined
              dense
            />
          </v-col>

          <!-- Amount -->
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.amount" label="Amount" outlined dense />
          </v-col>

          <!-- Reason -->
          <v-col cols="12">
            <v-textarea
              v-model="form.reason"
              label="Reason"
              outlined
              rows="2"
              dense
            />
          </v-col>

          <!-- From Account -->
          <v-col cols="12" sm="4">
            <v-combobox
              v-model="form.fromAccount"
              :items="Users"
              label="From Account"
              outlined
              dense
              clearable
            />
          </v-col>

          <!-- To Account -->
          <v-col cols="12" sm="4">
            <v-combobox
              v-model="form.toAccount"
              :items="Users"
              label="To Account"
              outlined
              dense
              clearable
            />
          </v-col>

          <!-- Payment Mode -->
          <v-col cols="12" sm="4">
            <v-combobox
              v-model="form.paymentMode"
              :items="accounts"
              label="Payment Mode"
              outlined
              dense
              clearable
            />
          </v-col>

          <!-- Screenshot -->
          <v-col cols="12">
            <v-file-input
              v-model="screenshot"
              label="Payment Screenshot"
              accept="image/*"
              outlined
              dense
              placeholder="Choose file"
              hide-details
            />
          </v-col>
        </v-row>
      </v-card-text>

      <v-card-actions class="justify-center">
        <v-btn
          color="primary"
          block
          large
          :loading="loading"
          @click="saveTransaction"
        >
          Save Transaction
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script>
import { db, storage } from "@/firebase.js";
import {
  collection,
  addDoc,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default {
  data() {
    return {
      loading: false,
      screenshot: null,
      accounts: ["Cash", "Bank", "GPay", "PhonePe", "Paytm"],
      Users: [
        "Pandiyan",
        "Indhira",
        "Ramesh",
        "Kannammal",
        "Vignesh",
        "Meenatchi",
        "Gowshikan",
        "Navayugan",
        "Vinoth",
        "Nilofer",
        "Mugizhazhagan",
        "Thamizhazhagan",
        "Vikram",
        "Anushiya",
        "Aadhan Maran",
        "Vijay",
      ],
      form: {
        date: "",
        amount: "",
        reason: "",
        fromAccount: "",
        toAccount: "",
        paymentMode: "",
      },
    };
  },

  methods: {
    async saveTransaction() {
      try {
        this.loading = true;
        let screenshotUrl = "";

        if (this.screenshot) {
          const fileRef = ref(
            storage,
            `payments/${Date.now()}_${this.screenshot.name}`
          );
          await uploadBytes(fileRef, this.screenshot);
          screenshotUrl = await getDownloadURL(fileRef);
        }

        let dateTimestamp = null;
        if (this.form.date) {
          const d = new Date(this.form.date + "T00:00:00");
          if (!isNaN(d)) dateTimestamp = Timestamp.fromDate(d);
        }

        await addDoc(collection(db, "transactions"), {
          ...this.form,
          date: dateTimestamp,
          screenshotUrl,
          createdAt: serverTimestamp(),
          isActive: true,
        });

        this.$router.push("/list");
      } catch (e) {
        console.error(e);
        alert("Error saving transaction: " + e.message);
      } finally {
        this.loading = false;
      }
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
.v-btn {
  border-radius: 8px;
}
</style>
