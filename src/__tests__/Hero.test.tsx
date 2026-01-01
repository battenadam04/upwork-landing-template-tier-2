import '@testing-library/jest-dom'
import { render } from '../test-utils'
import { Hero } from '../components'

test('Hero - matches snapshot', () => {
  const { container } = render(<Hero />)
  expect(container).toMatchSnapshot()
})
