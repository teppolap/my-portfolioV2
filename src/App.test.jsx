import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { projects, featuredProjects } from './data/projects';

const renderAt = (path) => {
  window.history.pushState({}, '', path);
  return render(<App />);
};

const projectLinks = () => screen.getAllByRole('link', { name: /^View (?!all)/ });

test('home page shows the title, latest job and education', () => {
  renderAt('/');

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Teppo Lappalainen');
  expect(screen.getByText('Fullstack Software Engineer')).toBeInTheDocument();
  expect(screen.getByText('MyHID')).toBeInTheDocument();
  expect(screen.getByText('JAMK University of Applied Sciences')).toBeInTheDocument();
});

test('every navigation link points to one existing section', () => {
  const { container } = renderAt('/');

  const hashes = [...container.querySelectorAll('nav a[href^="#"]')].map((a) => a.getAttribute('href'));
  expect(hashes).toContain('#education');
  hashes.forEach((hash) => expect(container.querySelectorAll(hash)).toHaveLength(1));
});

test('home page shows featured projects and links to all of them', async () => {
  renderAt('/');
  expect(projectLinks()).toHaveLength(featuredProjects.length);

  await userEvent.click(screen.getByRole('link', { name: 'View all projects' }));

  expect(screen.getByRole('heading', { name: 'Hobby Projects' })).toBeInTheDocument();
  expect(projectLinks()).toHaveLength(projects.length);

  await userEvent.click(screen.getByRole('link', { name: 'Back to Home' }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Teppo Lappalainen');
});

test('mobile menu opens and closes with the button, a link and Escape', async () => {
  const { container } = renderAt('/');
  const openButton = screen.getByRole('button', { name: 'Open menu' });
  const menu = container.querySelector('#mobile-menu');
  expect(menu).toHaveClass('invisible');

  await userEvent.click(openButton);
  expect(openButton).toHaveAttribute('aria-expanded', 'true');
  expect(menu).not.toHaveClass('invisible');

  await userEvent.click(within(menu).getByRole('button', { name: 'Close menu' }));
  expect(menu).toHaveClass('invisible');

  await userEvent.click(openButton);
  await userEvent.click(within(menu).getByRole('link', { name: 'Education' }));
  expect(menu).toHaveClass('invisible');

  await userEvent.click(openButton);
  await userEvent.keyboard('{Escape}');
  expect(menu).toHaveClass('invisible');
  expect(openButton).toHaveFocus();
});
