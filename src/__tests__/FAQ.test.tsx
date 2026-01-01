import '@testing-library/jest-dom'
import { render, screen, fireEvent } from '../test-utils'
import { FAQ } from '../components'

test('FAQ - matches snapshot (collapsed)', () => {
  const { container } = render(<FAQ />)
  expect(container).toMatchSnapshot()
})

test('FAQ - toggles answer on click', () => {
  render(<FAQ />)
  const question = screen.getByText(/Is this template free\?/i)
  fireEvent.click(question)
  expect(screen.getByText(/Yes — a basic starter template is included/i)).toBeInTheDocument()
})
