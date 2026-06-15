import type { Preview } from '@storybook/react-vite'
import { initialize, mswLoader } from 'msw-storybook-addon'
import React from 'react'
import { Provider } from 'react-redux'
import { makeStore } from '../src/app/store'
import { handlers } from '../src/mocks/handlers'
import '../src/index.css'

// Stories talk to the same mock API as the app and the tests.
initialize({ onUnhandledRequest: 'bypass' })

const preview: Preview = {
  loaders: [mswLoader],
  parameters: {
    msw: { handlers },
    layout: 'centered',
  },
  decorators: [
    // A fresh store per story so no cache state leaks between stories.
    (Story) => (
      <Provider store={makeStore()}>
        <Story />
      </Provider>
    ),
  ],
}

export default preview
