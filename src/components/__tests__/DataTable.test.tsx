import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom'; 
import DataTable, { type Column } from '../DataTable';

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

const sampleData: User[] = [
  { id: 1, name: 'Bob Biswas', email: 'bob@example.com', age: 30 },
  { id: 2, name: 'Jignesh Das', email: 'jignesh@example.com', age: 25 },
];

const columns: Column<User>[] = [
  { key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email' },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
];

describe('DataTable', () => {
  it('renders tabular data', () => {
    render(<DataTable data={sampleData} columns={columns} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('jane@example.com')).toBeInTheDocument();
  });

  it('renders loading state', () => {
    render(<DataTable data={[]} columns={columns} loading />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders empty state', () => {
    render(<DataTable data={[]} columns={columns} />);
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('handles row selection', async () => {
    const onRowSelect = vi.fn();
    render(
      <DataTable
        data={sampleData}
        columns={columns}
        selectable
        onRowSelect={onRowSelect}
      />
    );
    const checkbox = screen.getByLabelText('Select row 1');
    await fireEvent.click(checkbox);
    expect(onRowSelect).toHaveBeenCalledWith([sampleData[0]]);
  });

  it('handles column sorting', async () => {
    render(<DataTable data={sampleData} columns={columns} />);
    const nameHeader = screen.getByText('Name');
    await fireEvent.click(nameHeader);
    const rows = screen.getAllByRole('row').slice(1); // Skip header row
    expect(rows[0]).toHaveTextContent('Jane Smith');
    await fireEvent.click(nameHeader);
    expect(rows[0]).toHaveTextContent('John Doe');
  });
});