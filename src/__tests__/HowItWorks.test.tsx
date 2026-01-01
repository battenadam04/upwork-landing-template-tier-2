import '@testing-library/jest-dom'
import { render } from '../test-utils'
import { HowItWorks } from '../components'

test('HowItWorks - matches snapshot', () => {
  const { container } = render(<HowItWorks />)
  expect(container).toMatchSnapshot()
})
