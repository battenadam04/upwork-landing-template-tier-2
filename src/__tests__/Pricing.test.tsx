import '@testing-library/jest-dom'
import { render } from '../test-utils'
import { Pricing } from '../components'

test('Pricing - matches snapshot', () => {
  const { container } = render(<Pricing />)
  expect(container).toMatchSnapshot()
})
