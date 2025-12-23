<template>
  <v-app>
    <!-- App Bar -->
    <v-app-bar app color="primary" dark elevate-on-scroll>
      <v-toolbar-title class="font-weight-bold">Expense Tracker</v-toolbar-title>
      <v-spacer />

      <!-- Navigation -->
      <v-btn text :to="{ path: '/add' }" router>➕ Add</v-btn>
      <v-btn text :to="{ path: '/list' }" router>📋 List</v-btn>
    </v-app-bar>

    <!-- Main content -->
    <v-main>
      <v-container fluid class="pa-4">
        <router-view />
      </v-container>
    </v-main>

    <!-- Optional footer -->
    <v-footer app padless color="primary" dark>
      <v-col class="text-center white--text py-2">
        &copy; {{ new Date().getFullYear() }} Expense Tracker
      </v-col>
    </v-footer>
  </v-app>
</template>

<script>
export default {
  name: "AppLayout",
};
</script>

<style>
/* Optional: smooth font and spacing */
body {
  font-family: 'Roboto', sans-serif;
}
</style>
