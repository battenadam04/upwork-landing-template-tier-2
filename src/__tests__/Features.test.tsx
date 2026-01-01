import '@testing-library/jest-dom'
import { render } from '../test-utils'
import { Features } from '../components'

test('Features - matches snapshot', () => {
  const { container } = render(<Features />)
  expect(container).toMatchSnapshot()
})
