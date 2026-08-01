import { createApp } from 'vue'
import { createPinia } from 'pinia'

import vuetify from './plugins/vuetify'
import App from './App.vue'
import router from './router'
import { PlantInventoryLoader } from '@/services/PlantInventoryLoader'
// ---------------------------------------------------------------------------
// Application bootstrap
// ---------------------------------------------------------------------------

const app = createApp(App)

app.use(vuetify)
app.use(createPinia())
app.use(router)

app.mount('#app')

// 

PlantInventoryLoader

  .loadIntoStore()

  .catch(error => {


    console.error(

      'Plant inventory loading failed',

      error

    )


  })
