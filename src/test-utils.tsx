/* eslint-disable react-refresh/only-export-components */
import React from 'react'
import { ChakraProvider } from '@chakra-ui/react'
import { render } from '@testing-library/react'

const AllTheProviders: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return <ChakraProvider>{children}</ChakraProvider>
}

const customRender = (ui: React.ReactElement, options = {}) =>
  render(ui, { wrapper: AllTheProviders, ...options })

// re-export everything
export * from '@testing-library/react'

// override render
export { customRender as render }
