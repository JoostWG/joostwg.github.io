import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { Quasar } from 'quasar'
// import '@quasar/extras/material-icons/material-icons.css'
// import 'quasar/src/css/index.sass'
import 'ant-design-vue/dist/reset.css'
import Antd from 'ant-design-vue'

const app = createApp(App)

app.use(router)
app.use(Antd)
app.use(Quasar, {
  plugins: {}, // import Quasar plugins and add here
})

app.mount('#app')
