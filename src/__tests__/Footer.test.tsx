import '@testing-library/jest-dom'
import { render } from '../test-utils'
import { Footer } from '../components'

test('Footer - matches snapshot', () => {
  const { container } = render(<Footer />)
  expect(container).toMatchSnapshot()
})
