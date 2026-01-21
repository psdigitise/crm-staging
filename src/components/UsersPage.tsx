import { UsersTable } from './UsersTable';
import { useTheme } from './ThemeProvider';

interface User {
  name: string;
  email: string;
  first_name: string;
  last_name?: string;
  full_name?: string;
  creation?: string;
  modified?: string;
  company?: string;
  role_profile_name?: string;
}

interface UsersPageProps {
  onMenuToggle: () => void;
  onUserClick: (user: User) => void;
  refreshTrigger: number;
  searchTerm: string;
}

export function UsersPage({ onMenuToggle, onUserClick, refreshTrigger, searchTerm }: UsersPageProps) {
  const { theme } = useTheme();
 

  return (
    <div className={`min-h-screen ${theme === 'dark'
      ? 'bg-gradient-to-br from-dark-primary via-dark-secondary to-dark-tertiary'
      : 'bg-gray-50'
      }`}>
     

      <div className="p-4 sm:p-6">
        <UsersTable
          searchTerm={searchTerm}
          refreshTrigger={refreshTrigger}
          onUserClick={onUserClick}
        />
      </div>
    </div>
  );
}