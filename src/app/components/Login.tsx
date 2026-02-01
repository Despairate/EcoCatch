import { useState } from 'react';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Trash2, User, Lock, ShieldCheck, UserCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (role: 'admin' | 'user', username: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [selectedRole, setSelectedRole] = useState<'admin' | 'user' | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please enter both username and password');
      return;
    }

    // Mock authentication - In production, this would verify against a backend
    if (selectedRole === 'admin') {
      if (username === 'admin' && password === 'admin123') {
        onLogin('admin', username);
      } else {
        setError('Invalid admin credentials');
      }
    } else if (selectedRole === 'user') {
      if (username === 'user' && password === 'user123') {
        onLogin('user', username);
      } else {
        setError('Invalid user credentials');
      }
    }
  };

  const handleRoleSelect = (role: 'admin' | 'user') => {
    setSelectedRole(role);
    setError('');
    setUsername('');
    setPassword('');
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Trash2 className="size-16 text-emerald-600" />
              <h1 className="text-5xl font-bold text-gray-900">
                EcoCatch
              </h1>
            </div>
            <p className="text-gray-600 text-xl mb-2">
              Smart cleanup for cleaner waters
            </p>
            <p className="text-gray-500">
              Welcome! Please select your role to continue
            </p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Admin Card */}
            <Card
              className="p-8 bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all cursor-pointer group hover:scale-105"
              onClick={() => handleRoleSelect('admin')}
            >
              <div className="flex flex-col items-center text-center gap-4">
                <div className="p-6 rounded-full bg-gradient-to-br from-purple-100 to-indigo-100 group-hover:from-purple-200 group-hover:to-indigo-200 transition-colors">
                  <ShieldCheck className="size-16 text-purple-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Admin</h2>
                <p className="text-gray-600">
                  Full system control and management capabilities
                </p>
                <ul className="text-sm text-gray-500 space-y-2 mt-2">
                  <li>✓ Device control access</li>
                  <li>✓ System configuration</li>
                  <li>✓ Full monitoring dashboard</li>
                  <li>✓ Detection analytics</li>
                </ul>
                <Button className="mt-4 w-full bg-purple-600 hover:bg-purple-700">
                  Login as Admin
                </Button>
              </div>
            </Card>

            {/* User Card */}
            <Card
              className="p-8 bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all cursor-pointer group hover:scale-105"
              onClick={() => handleRoleSelect('user')}
            >
              <div className="flex flex-col items-center text-center gap-4">
                <div className="p-6 rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 group-hover:from-emerald-200 group-hover:to-teal-200 transition-colors">
                  <UserCircle className="size-16 text-emerald-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">User</h2>
                <p className="text-gray-600">
                  View detection status and monitoring information
                </p>
                <ul className="text-sm text-gray-500 space-y-2 mt-2">
                  <li>✓ View detection status</li>
                  <li>✓ Monitor device activity</li>
                  <li>✓ View statistics</li>
                  <li>✓ Real-time alerts</li>
                </ul>
                <Button className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700">
                  Login as User
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trash2 className="size-12 text-emerald-600" />
            <h1 className="text-3xl font-bold text-gray-900">
              EcoCatch
            </h1>
          </div>
        </div>

        <Card className="p-8 bg-white/80 backdrop-blur-sm shadow-xl">
          <div className="mb-6 text-center">
            <div className={`inline-flex items-center justify-center p-4 rounded-full mb-4 ${
              selectedRole === 'admin' 
                ? 'bg-purple-100' 
                : 'bg-emerald-100'
            }`}>
              {selectedRole === 'admin' ? (
                <ShieldCheck className="size-12 text-purple-600" />
              ) : (
                <UserCircle className="size-12 text-emerald-600" />
              )}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {selectedRole === 'admin' ? 'Admin Login' : 'User Login'}
            </h2>
            <p className="text-sm text-gray-600">
              Enter your credentials to access the system
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <Button 
              type="submit" 
              className={`w-full ${
                selectedRole === 'admin' 
                  ? 'bg-purple-600 hover:bg-purple-700' 
                  : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              Login
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => setSelectedRole(null)}
            >
              Back to Role Selection
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 rounded-lg bg-gray-50 border border-gray-200">
            <p className="text-xs text-gray-600 font-medium mb-2">Demo Credentials:</p>
            <div className="text-xs text-gray-500 space-y-1">
              {selectedRole === 'admin' ? (
                <>
                  <p>Username: <span className="font-mono">admin</span></p>
                  <p>Password: <span className="font-mono">admin123</span></p>
                </>
              ) : (
                <>
                  <p>Username: <span className="font-mono">user</span></p>
                  <p>Password: <span className="font-mono">user123</span></p>
                </>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}