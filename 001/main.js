import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import Vant from 'vant';
import 'vant/lib/index.css';
import chartsBlock from "./components/charts.vue";
import 'vant/lib/index.css';
import { Button, Form, Field, Checkbox, Toast } from 'vant';


Vue.component("charts-block", chartsBlock);
Vue.config.productionTip = false;
Vue.use(Button);
Vue.use(Form);
Vue.use(Field);
Vue.use(Vant);
Vue.use(Checkbox);
Vue.prototype.$toast = Toast;

new Vue({
  router,
  store,
  render: (h) => h(App),
}).$mount("#app");

