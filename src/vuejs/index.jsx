import { createApp, h } from "vue";
import { VueRoot, makeRouter } from "./VueRoot.jsx";
import { reactiveModel } from "../vueReactiveModel.js";


window.React= {createElement:h};  // needed in the lab because it works with both React and Vue

// mount the app in the browser page. Test at http://localhost:8080/vue.html
//const app= createApp(function render(){ return "Hello Vue world!";});
const app = createApp(() => h(VueRoot, { model: reactiveModel }));
app.use(makeRouter(reactiveModel));
app.mount('#root');


