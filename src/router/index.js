import Vue from "vue";
import Router from "vue-router";

import AddTransaction from "../views/AddTransaction.vue";
import TransactionList from "../views/TransactionList.vue";

Vue.use(Router);

export default new Router({
  mode: "history",
  routes: [
    { path: "/", redirect: "/add" },
    { path: "/add", component: AddTransaction },
    { path: "/list", component: TransactionList },
  ],
});
