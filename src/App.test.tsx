import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders required portfolio sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    /Anantvir/i,
  );
  for (const heading of [
    'Course projects',
    'Skills & technologies',
    'Resources',
    'Developer setup',
  ]) {
    expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument();
  }
});
test('filters projects by technology', () => {
  render(<App />);
  fireEvent.change(screen.getAllByRole('combobox')[0], {
    target: { value: 'PHP' },
  });
  expect(screen.getByRole('heading', { name: 'Europe Gallery' })).toBeVisible();
  expect(
    screen.queryByRole('heading', { name: 'UI Garden' }),
  ).not.toBeInTheDocument();
});
test('reuses working button and disabled state', () => {
  render(<App />);
  const button = screen.getByRole('button', { name: 'Try the button' });
  fireEvent.click(button);
  expect(screen.getByText('Clicks: 1')).toBeVisible();
  fireEvent.change(screen.getAllByRole('combobox')[1], {
    target: { value: 'disabled' },
  });
  expect(button).toBeDisabled();
});
