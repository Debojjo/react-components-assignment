import { useState, useEffect } from 'react';
import InputField from './components/InputField';
import DataTable, { type Column }  from './components/DataTable';
import { Moon, Sun } from 'lucide-react';

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

const sampleData: User[] = [
  { id: 1, name: 'Bob Biswas', email: 'bob@example.com', age: 30 },
  { id: 2, name: 'Jignesh Das', email: 'jignesh@example.com', age: 25 },
  { id: 3, name: 'Anu Agnihotri', email: 'anu@example.com', age: 40 },
];

const columns: Column<User>[] = [
  { key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
];

function App() {
  const [value, setValue] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [selectedRows, setSelectedRows] = useState<User[]>([]);

  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="space-y-8 w-full max-w-4xl">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400">
            UI Components Demo
          </h1>
          <button
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
          >
            {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
          </button>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">Input Fields</h2>
          <InputField
            label="Username"
            placeholder="Enter your username"
            helperText="This is a helper text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            showClearButton
          />
          <InputField
            label="Password"
            placeholder="Enter your password"
            type="password"
            value="secret"
          />
          <InputField
            label="Loading Field"
            placeholder="Enter something"
            loading
            value="Loading..."
          />
          <InputField
            label="Invalid Field"
            placeholder="Enter something"
            invalid
            errorMessage="This field is invalid"
          />
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">Data Table</h2>
          <DataTable
            data={sampleData}
            columns={columns}
            selectable
            onRowSelect={setSelectedRows}
          />
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Selected Rows: {selectedRows.length}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
