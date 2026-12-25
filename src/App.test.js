import { render, screen, within } from '@testing-library/react';
import App from './App';

test('introduces Ryan and keeps the current role brief', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ryan Fang');
  expect(screen.getAllByText('LoopX')).toHaveLength(2);
  expect(screen.getAllByText('LoopX')[0].parentElement).toHaveTextContent('Software Developer at LoopX');
  const jobs = within(screen.getByRole('region', { name: 'Experience' }));
  const current = jobs.getByRole('heading', { name: 'LoopX' }).closest('header');
  expect(current).toHaveTextContent('Software Developer');
  expect(current).toHaveTextContent('Present');
  expect(current.querySelector('p, ul, figure')).toBeNull();
  expect(screen.getByRole('link', { name: 'Meituan' })).toHaveAttribute('href', '#meituan');
});

test('past work is readable inline with no disclosure or dialog', () => {
  const { container } = render(<App />);
  const experience = screen.getByRole('region', { name: 'Experience' });
  expect(within(experience).getAllByRole('heading', { level: 3 }).map(h => h.textContent))
    .toEqual(['LoopX', 'Royal Bank of Canada', 'City of Toronto', 'Meituan']);
  expect(experience.querySelector('article, figure, ul, p')).toBeNull();
  expect([...container.querySelectorAll('main > section')].map(section => section.id))
    .toEqual(['about', 'experience', 'education', 'case-studies', 'projects', 'skills']);
  const cases = screen.getByRole('region', { name: 'Case studies' });
  expect(cases).toHaveTextContent('57,000 queries per second');
  expect(cases).toHaveTextContent('under 120 ms');
  expect(cases).toHaveTextContent('30+ interfaces');
  expect(within(cases).queryByRole('button')).toBeNull();
  expect(within(experience).queryByRole('button')).toBeNull();
  expect(container.querySelector('details, dialog, [aria-haspopup="dialog"]')).toBeNull();
});

test('the English grocery screens are visible in context with the currency identified', () => {
  render(<App />);
  expect(screen.getByText(/English recreations/)).toHaveTextContent('Chinese yuan (CN¥)');
  const paths = {
    'Product list service': ['cart', 'search', 'categories'],
    'Flash sale service': ['home', 'sale', 'offers'],
  };
  for (const [name, files] of Object.entries(paths)) {
    const section = within(screen.getByRole('region', { name }));
    const images = section.getAllByRole('img');
    expect(images).toHaveLength(3);
    files.forEach((file, index) => {
      expect(images[index]).toBeVisible();
      expect(images[index].src).toContain('/meituan/' + file + '.webp');
      expect(images[index].alt).toMatch(/[a-z]/i);
      expect(images[index]).toHaveAttribute('width', '768');
      expect(images[index]).toHaveAttribute('height');
    });
    expect(section.getByRole('list', { name: name + ' workflow' })).toBeVisible();
  }
});

test('each personal project shows its reference, architecture and available source inline', () => {
  render(<App />);
  const section = within(screen.getByRole('region', { name: 'Personal projects' }));
  expect(section.queryByRole('button')).toBeNull();
  const projects = [
    ['QRPC', 'gRPC', 'Vert.x transport over TCP', 'https://github.com/CodeinMac/qrpc'],
    ['Flash Sale', 'Amazon', 'Check sale window', 'https://github.com/FangZiyang/Seckill-Mall'],
    ['Smart Parking', 'Green P Parking', 'Gate access'],
  ];
  for (const [name, logo, note, url] of projects) {
    const project = within(section.getByRole('heading', { name }).closest('article'));
    expect(project.getByAltText(logo)).toBeVisible();
    expect(project.getByRole('figure')).toHaveTextContent(note);
    const source = project.queryByRole('link', { name: 'View on GitHub' });
    if (url) expect(source).toHaveAttribute('href', url);
    else expect(source).toBeNull();
  }
});

test('all five diagrams have a readable text equivalent and visible labels', () => {
  render(<App />);
  const diagrams = [
    ['Keeping AI agents on track', /LangGraph.*Redis.*Grafana/, 'Elasticsearch'],
    ['Making city records searchable', /Camel.*Lucene/, 'Embeddings'],
    ['QRPC', /registers.*TCP/, 'Response'],
    ['Flash Sale', /Redis.*MySQL/, 'Inventory'],
    ['Smart Parking', /permit.*QR code.*tickets/, 'Gate access'],
  ];
  for (const [name, description, label] of diagrams) {
    const article = screen.getByRole('heading', { name }).closest('article');
    const diagram = within(article).getByRole('figure');
    expect(within(diagram).getByRole('img', { name: description })).toBeVisible();
    expect(diagram).toHaveTextContent(label);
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
