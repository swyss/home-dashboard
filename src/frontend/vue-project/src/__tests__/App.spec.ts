import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { createRouter, createWebHistory } from 'vue-router'

import App from '../App.vue'

// ---------------------------------------------------------------------------
// Test setup
// ---------------------------------------------------------------------------

const vuetify = createVuetify({ components, directives })

const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/', component: { template: '<div />' } }],
})

describe('App', () => {
  it('renders the application shell', async () => {
    const wrapper = mount(App, {
      global: { plugins: [vuetify, router] },
    })

    await router.isReady()

    expect(wrapper.find('.v-application').exists()).toBe(true)
  })
})
