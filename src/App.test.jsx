import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('every navigation link points to a section on the page', () => {
  const { container } = render(<App />);
  const links = screen.getByRole('navigation').querySelectorAll('a');
  expect(links).toHaveLength(3);
  links.forEach((link) => expect(container.querySelector(link.getAttribute('href'))).toBeVisible());
});

test('the counter updates', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Clicked 0 times' }));
  expect(screen.getByRole('button', { name: 'Clicked 1 time' })).toBeVisible();
});
