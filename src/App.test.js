import { render, screen, within } from '@testing-library/react';
import App from './App';

test('introduces Ryan with only the current company and job title', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ryan Fang');
  expect(screen.getAllByText('LoopX')).toHaveLength(2);
  expect(screen.getAllByText('LoopX')[0].parentElement).toHaveTextContent('Software Developer at LoopX');
  const current = within(screen.getByRole('region', { name: 'Experience' })).getByText('LoopX');
  expect(current.parentElement).toHaveTextContent('Software Developer');
  expect(current.closest('details')).toBeNull();
});

test('only previous roles have details, with both Meituan services together', () => {
  render(<App />);
  const section = screen.getByRole('region', { name: 'Experience' });
  const summaries = section.querySelectorAll('summary');
  expect(summaries).toHaveLength(3);
  expect(summaries[0]).toHaveTextContent('Royal Bank of Canada');
  expect(summaries[1]).toHaveTextContent('City of Toronto');
  expect(summaries[2]).toHaveTextContent('Meituan');
  expect(summaries[2].parentElement).toHaveTextContent('57,000 queries per second');
  expect(summaries[2].parentElement).toHaveTextContent('Flash sale service');
});

test('each project has an accessible detail trigger and a matching dialog', () => {
  render(<App />);
  const section = screen.getByRole('region', { name: 'Personal projects' });
  const references = { QRPC: 'gRPC', 'Flash Sale': 'Amazon', 'Smart Parking': 'Green P Parking' };
  for (const [name, reference] of Object.entries(references)) {
    const trigger = within(section).getByRole('button', { name: 'Explore ' + name });
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    const dialog = trigger.closest('article').querySelector('dialog');
    expect(dialog).toHaveAttribute('aria-label', name);
    expect(within(trigger).getByAltText(reference)).toBeInTheDocument();
    expect(within(dialog).getByAltText(reference)).toBeInTheDocument();
  }
});

test('both contact links open the LinkedIn profile without an email fallback', () => {
  const { container } = render(<App />);
  const contactLinks = screen.getAllByRole('link', { name: /get in touch/i });
  expect(contactLinks).toHaveLength(2);
  for (const link of contactLinks) {
    expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/ziyang-fang/');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
  }
  expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
});
