import '@testing-library/jest-dom'
import { render } from '../test-utils'
import { CTA } from '../components'

test('CTA - matches snapshot', () => {
  const { container } = render(<CTA />)
  expect(container).toMatchSnapshot()
})
