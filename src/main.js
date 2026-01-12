import { createApp } from "vue";
import App from "./App.vue";       
import router from "./router";     

import { library } from "@fortawesome/fontawesome-svg-core";
import { faExclamationCircle, faTrash, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

library.add(faExclamationCircle, faTrash, faUser);

const app = createApp(App);

app.component("FontAwesomeIcon", FontAwesomeIcon);

app.use(router);

app.mount("#app");
