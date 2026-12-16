'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  LayoutDashboard,
  MessageSquare,
  Users,
  Mail,
  Download,
  LogOut,
  Menu,
  X,
  Search,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  TrendingUp,
  UserPlus,
  FileText,
  Clock,
  Filter,
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  XCircle,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  Legend,
} from 'recharts';

// ==================== Types ====================

interface DashboardStats {
  totalLeads: number;
  totalConversations: number;
  totalContactForms: number;
  newLeadsToday: number;
  unreadContactForms: number;
}

interface ChartData {
  name: string;
  value: number;
}

interface ConversationTimeData {
  date: string;
  count: number;
}

interface Lead {
  id: string;
  sessionId: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  businessType: string | null;
  organization: string | null;
  interest: string | null;
  leadSource: string;
  status: string;
  intentScore: number;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

interface ContactForm {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string;
  source: string;
  pageUrl: string | null;
  read: boolean;
  createdAt: string;
}

interface ConversationItem {
  id: string;
  sessionId: string;
  leadName: string;
  leadEmail: string | null;
  lastMessage: string | null;
  messageCount: number;
  createdAt: string;
}

interface ConversationDetail {
  id: string;
  sessionId: string;
  leadId: string | null;
  lead: Lead | null;
  createdAt: string;
  messages: Message[];
}

interface Message {
  id: string;
  conversationId: string;
  role: string;
  content: string;
  createdAt: string;
}

interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// ==================== Constants ====================

const COLORS = ['#0066cc', '#00cc88', '#ff6b6b', '#ffa500', '#8b5cf6', '#06b6d4', '#ec4899'];
const STATUS_COLORS: Record<string, string> = {
  new: 'bg-blue-600 text-white',
  contacted: 'bg-yellow-600 text-white',
  qualified: 'bg-green-600 text-white',
  converted: 'bg-emerald-600 text-white',
  lost: 'bg-red-600 text-white',
};

// ==================== API Helpers ====================

function getAuthHeaders(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const token = localStorage.getItem('admin_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function fetchApi<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  if (res.status === 401) {
    localStorage.removeItem('admin_token');
    window.location.reload();
    throw new Error('Unauthorized');
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || 'Request failed');
  }
  if (res.headers.get('content-type')?.includes('text/csv')) {
    const blob = await res.blob();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    const disposition = res.headers.get('content-disposition');
    const filename = disposition?.match(/filename="(.+)"/)?.[1] || 'export.csv';
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
    return {} as T;
  }
  return res.json();
}

// ==================== Login Component ====================

function LoginForm({ onLogin }: { onLogin: (token: string) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed');
        return;
      }
      onLogin(data.token);
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0a0a0a' }}>
      <Card className="w-full max-w-md mx-4 border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <img
              src="https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png"
              alt="NexGenAiTech"
              className="w-16 h-16 mx-auto rounded-xl"
            />
          </div>
          <CardTitle className="text-2xl text-white">Admin Panel</CardTitle>
          <CardDescription className="text-gray-400">
            Sign in to access the admin dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Username</label>
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-500 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            {error && (
              <p className="text-red-400 text-sm bg-red-950/50 border border-red-900/50 rounded-md p-2.5">
                {error}
              </p>
            )}
            <Button
              type="submit"
              disabled={loading}
              className="w-full"
              style={{ backgroundColor: '#0066cc' }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// ==================== Stat Card ====================

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-2xl font-bold text-white mt-1">{value.toLocaleString()}</p>
          </div>
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${color}20` }}
          >
            <Icon className="w-6 h-6" style={{ color }} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ==================== Dashboard Tab ====================

function DashboardTab() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [leadsByStatus, setLeadsByStatus] = useState<ChartData[]>([]);
  const [leadsByInterest, setLeadsByInterest] = useState<ChartData[]>([]);
  const [convOverTime, setConvOverTime] = useState<ConversationTimeData[]>([]);
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [recentContacts, setRecentContacts] = useState<ContactForm[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = useCallback(async () => {
    try {
      const data = await fetchApi<{
        stats: DashboardStats;
        leadsByStatus: ChartData[];
        leadsByInterest: ChartData[];
        conversationsOverTime: ConversationTimeData[];
        recentLeads: Lead[];
        recentContacts: ContactForm[];
      }>('/api/admin/dashboard');
      setStats(data.stats);
      setLeadsByStatus(data.leadsByStatus);
      setLeadsByInterest(data.leadsByInterest);
      setConvOverTime(data.conversationsOverTime);
      setRecentLeads(data.recentLeads);
      setRecentContacts(data.recentContacts);
    } catch {
      console.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-80 rounded-xl" />
          <Skeleton className="h-80 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Leads" value={stats?.totalLeads || 0} icon={Users} color="#0066cc" />
        <StatCard title="Conversations" value={stats?.totalConversations || 0} icon={MessageSquare} color="#00cc88" />
        <StatCard title="Contact Forms" value={stats?.totalContactForms || 0} icon={Mail} color="#ff6b6b" />
        <StatCard title="New Today" value={stats?.newLeadsToday || 0} icon={UserPlus} color="#ffa500" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
          <CardHeader>
            <CardTitle className="text-white">Leads by Status</CardTitle>
          </CardHeader>
          <CardContent>
            {leadsByStatus.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={leadsByStatus}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {leadsByStatus.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff' }}
                    itemStyle={{ color: '#ccc' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-12">No leads data yet</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
          <CardHeader>
            <CardTitle className="text-white">Service Interest</CardTitle>
          </CardHeader>
          <CardContent>
            {leadsByInterest.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={leadsByInterest}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" tick={{ fill: '#999', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#999' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff' }}
                    itemStyle={{ color: '#ccc' }}
                  />
                  <Bar dataKey="value" fill="#0066cc" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-12">No interest data yet</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-gray-800 lg:col-span-2" style={{ backgroundColor: '#1a1a1a' }}>
          <CardHeader>
            <CardTitle className="text-white">Conversations Over Time (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            {convOverTime.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={convOverTime}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: '#999', fontSize: 12 }}
                    tickFormatter={(v) => {
                      const d = new Date(v);
                      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    }}
                  />
                  <YAxis tick={{ fill: '#999' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff' }}
                    itemStyle={{ color: '#ccc' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="count"
                    stroke="#00cc88"
                    fill="#00cc88"
                    fillOpacity={0.15}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-12">No conversation data yet</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
          <CardHeader>
            <CardTitle className="text-white">Recent Leads</CardTitle>
          </CardHeader>
          <CardContent>
            {recentLeads.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-800">
                    <TableHead className="text-gray-400">Name</TableHead>
                    <TableHead className="text-gray-400">Interest</TableHead>
                    <TableHead className="text-gray-400">Status</TableHead>
                    <TableHead className="text-gray-400">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentLeads.map((lead) => (
                    <TableRow key={lead.id} className="border-gray-800">
                      <TableCell className="text-white font-medium">{lead.name || 'Unknown'}</TableCell>
                      <TableCell className="text-gray-300">{lead.interest || '-'}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${STATUS_COLORS[lead.status] || 'bg-gray-600 text-white'}`}>
                          {lead.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-gray-400 text-xs">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-gray-500 text-center py-8">No leads yet</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              Recent Contact Submissions
              {stats && stats.unreadContactForms > 0 && (
                <Badge style={{ backgroundColor: '#ff6b6b' }} className="text-white">
                  {stats.unreadContactForms} unread
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentContacts.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-800">
                    <TableHead className="text-gray-400">Name</TableHead>
                    <TableHead className="text-gray-400">Email</TableHead>
                    <TableHead className="text-gray-400">Message</TableHead>
                    <TableHead className="text-gray-400">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentContacts.map((c) => (
                    <TableRow key={c.id} className="border-gray-800">
                      <TableCell className="text-white font-medium">{c.name}</TableCell>
                      <TableCell className="text-gray-300 text-xs">{c.email}</TableCell>
                      <TableCell className="text-gray-400 text-xs max-w-32 truncate">{c.message}</TableCell>
                      <TableCell>
                        {c.read ? (
                          <Eye className="w-4 h-4 text-gray-500" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-blue-400" />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-gray-500 text-center py-8">No contact submissions yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ==================== Conversations Tab ====================

function ConversationsTab() {
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({ page: 1, limit: 20, total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedConv, setSelectedConv] = useState<ConversationDetail | null>(null);
  const [convLoading, setConvLoading] = useState(false);

  const loadConversations = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '20' });
      if (search) params.set('search', search);
      const data = await fetchApi<{ data: ConversationItem[]; pagination: PaginationInfo }>(
        `/api/admin/conversations?${params}`
      );
      setConversations(data.data);
      setPagination(data.pagination);
    } catch {
      console.error('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  const openConversation = async (id: string) => {
    setConvLoading(true);
    try {
      const data = await fetchApi<ConversationDetail>(`/api/admin/conversations/${id}`);
      setSelectedConv(data);
    } catch {
      console.error('Failed to load conversation');
    } finally {
      setConvLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search conversations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-500"
            onKeyDown={(e) => e.key === 'Enter' && loadConversations(1)}
          />
        </div>
        <Button
          onClick={() => loadConversations(1)}
          style={{ backgroundColor: '#0066cc' }}
          className="text-white"
        >
          <Search className="w-4 h-4 mr-2" />
          Search
        </Button>
      </div>

      <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
        <CardContent className="p-0">
          {loading ? (
            <div className="space-y-3 p-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : conversations.length > 0 ? (
            <>
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-800">
                    <TableHead className="text-gray-400">User</TableHead>
                    <TableHead className="text-gray-400">Last Message</TableHead>
                    <TableHead className="text-gray-400">Messages</TableHead>
                    <TableHead className="text-gray-400">Date</TableHead>
                    <TableHead className="text-gray-400">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {conversations.map((conv) => (
                    <TableRow
                      key={conv.id}
                      className="border-gray-800 cursor-pointer hover:bg-gray-800/50"
                      onClick={() => openConversation(conv.id)}
                    >
                      <TableCell>
                        <div>
                          <p className="text-white font-medium">{conv.leadName}</p>
                          {conv.leadEmail && (
                            <p className="text-gray-500 text-xs">{conv.leadEmail}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-300 max-w-64 truncate text-sm">
                        {conv.lastMessage || 'No messages'}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-gray-400 border-gray-600">
                          {conv.messageCount}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-400 text-xs">
                        {new Date(conv.createdAt).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-3 border-t border-gray-800">
                <p className="text-sm text-gray-400">
                  Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.page <= 1}
                    onClick={() => loadConversations(pagination.page - 1)}
                    className="border-gray-700 text-gray-300"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.page >= pagination.totalPages}
                    onClick={() => loadConversations(pagination.page + 1)}
                    className="border-gray-700 text-gray-300"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <p className="text-gray-500 text-center py-12">No conversations found</p>
          )}
        </CardContent>
      </Card>

      {/* Conversation Detail Dialog */}
      <Dialog open={!!selectedConv} onOpenChange={() => setSelectedConv(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh]" style={{ backgroundColor: '#1a1a1a' }}>
          <DialogHeader>
            <DialogTitle className="text-white">
              Conversation - {selectedConv?.lead?.name || 'Unknown'}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Session: {selectedConv?.sessionId}
              {selectedConv?.lead?.email && ` | Email: ${selectedConv.lead.email}`}
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-96 pr-4">
            {convLoading ? (
              <div className="space-y-3 py-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-20 w-full" />
                ))}
              </div>
            ) : (
              <div className="space-y-3 py-4">
                {selectedConv?.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                        msg.role === 'user'
                          ? 'rounded-bl-sm'
                          : 'rounded-br-sm'
                      }`}
                      style={{
                        backgroundColor: msg.role === 'user' ? '#0066cc' : '#2a2a2a',
                        color: msg.role === 'user' ? '#fff' : '#e0e0e0',
                      }}
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                      <p className={`text-xs mt-1 ${msg.role === 'user' ? 'text-blue-200' : 'text-gray-500'}`}>
                        {new Date(msg.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ==================== Leads Tab ====================

function LeadsTab() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({ page: 1, limit: 20, total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [interestFilter, setInterestFilter] = useState('');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [leadConvs, setLeadConvs] = useState<ConversationDetail[]>([]);
  const [detailLoading, setDetailLoading] = useState(false);

  const loadLeads = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '20' });
      if (search) params.set('search', search);
      if (statusFilter) params.set('status', statusFilter);
      if (interestFilter) params.set('interest', interestFilter);
      const data = await fetchApi<{ data: Lead[]; pagination: PaginationInfo }>(
        `/api/admin/leads?${params}`
      );
      setLeads(data.data);
      setPagination(data.pagination);
    } catch {
      console.error('Failed to load leads');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, interestFilter]);

  useEffect(() => {
    loadLeads();
  }, [loadLeads]);

  const updateLeadStatus = async (leadId: string, newStatus: string) => {
    try {
      await fetchApi('/api/admin/leads', {
        method: 'PUT',
        body: JSON.stringify({ id: leadId, status: newStatus }),
      });
      loadLeads(pagination.page);
    } catch {
      console.error('Failed to update lead');
    }
  };

  const openLeadDetail = async (lead: Lead) => {
    setDetailLoading(true);
    setSelectedLead(lead);
    try {
      // We don't have a direct endpoint for lead conversations, so we show the lead detail
      setLeadConvs([]);
    } catch {
      console.error('Failed to load lead details');
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-500"
            onKeyDown={(e) => e.key === 'Enter' && loadLeads(1)}
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v === 'all' ? '' : v); }}>
          <SelectTrigger className="bg-gray-800 border-gray-700 text-white w-40">
            <Filter className="w-4 h-4 mr-1 text-gray-400" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent className="bg-gray-800 border-gray-700">
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="contacted">Contacted</SelectItem>
            <SelectItem value="qualified">Qualified</SelectItem>
            <SelectItem value="converted">Converted</SelectItem>
            <SelectItem value="lost">Lost</SelectItem>
          </SelectContent>
        </Select>
        <Button
          onClick={() => loadLeads(1)}
          style={{ backgroundColor: '#0066cc' }}
          className="text-white"
        >
          <Search className="w-4 h-4 mr-2" />
          Search
        </Button>
      </div>

      <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
        <CardContent className="p-0">
          {loading ? (
            <div className="space-y-3 p-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          ) : leads.length > 0 ? (
            <>
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-800">
                    <TableHead className="text-gray-400">Name</TableHead>
                    <TableHead className="text-gray-400">Email</TableHead>
                    <TableHead className="text-gray-400">Phone</TableHead>
                    <TableHead className="text-gray-400">Interest</TableHead>
                    <TableHead className="text-gray-400">Status</TableHead>
                    <TableHead className="text-gray-400">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leads.map((lead) => (
                    <TableRow
                      key={lead.id}
                      className="border-gray-800 cursor-pointer hover:bg-gray-800/50"
                      onClick={() => openLeadDetail(lead)}
                    >
                      <TableCell className="text-white font-medium">{lead.name || 'Unknown'}</TableCell>
                      <TableCell className="text-gray-300 text-sm">{lead.email || '-'}</TableCell>
                      <TableCell className="text-gray-300 text-sm">{lead.phone || '-'}</TableCell>
                      <TableCell className="text-gray-300 text-sm">{lead.interest || '-'}</TableCell>
                      <TableCell>
                        <select
                          value={lead.status}
                          onChange={(e) => {
                            e.stopPropagation();
                            updateLeadStatus(lead.id, e.target.value);
                          }}
                          className={`px-2 py-0.5 rounded text-xs font-medium cursor-pointer ${STATUS_COLORS[lead.status] || 'bg-gray-600 text-white'}`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="qualified">Qualified</option>
                          <option value="converted">Converted</option>
                          <option value="lost">Lost</option>
                        </select>
                      </TableCell>
                      <TableCell className="text-gray-400 text-xs">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="flex items-center justify-between px-4 py-3 border-t border-gray-800">
                <p className="text-sm text-gray-400">
                  Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.page <= 1}
                    onClick={() => loadLeads(pagination.page - 1)}
                    className="border-gray-700 text-gray-300"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.page >= pagination.totalPages}
                    onClick={() => loadLeads(pagination.page + 1)}
                    className="border-gray-700 text-gray-300"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <p className="text-gray-500 text-center py-12">No leads found</p>
          )}
        </CardContent>
      </Card>

      {/* Lead Detail Dialog */}
      <Dialog open={!!selectedLead} onOpenChange={() => setSelectedLead(null)}>
        <DialogContent className="max-w-lg" style={{ backgroundColor: '#1a1a1a' }}>
          <DialogHeader>
            <DialogTitle className="text-white">Lead Details</DialogTitle>
          </DialogHeader>
          {detailLoading ? (
            <Skeleton className="h-40 w-full" />
          ) : selectedLead && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-500">Name</span>
                  <p className="text-white">{selectedLead.name || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-500">Email</span>
                  <p className="text-white">{selectedLead.email || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-500">Phone</span>
                  <p className="text-white">{selectedLead.phone || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-500">Organization</span>
                  <p className="text-white">{selectedLead.organization || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-500">Interest</span>
                  <p className="text-white">{selectedLead.interest || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-500">Status</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${STATUS_COLORS[selectedLead.status]}`}>
                    {selectedLead.status}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Source</span>
                  <p className="text-white">{selectedLead.leadSource}</p>
                </div>
                <div>
                  <span className="text-gray-500">Intent Score</span>
                  <p className="text-white">{selectedLead.intentScore}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-500">Notes</span>
                  <p className="text-white mt-1">{selectedLead.notes || 'No notes'}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-500">Created</span>
                  <p className="text-white">{new Date(selectedLead.createdAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ==================== Contact Forms Tab ====================

function ContactFormsTab() {
  const [forms, setForms] = useState<ContactForm[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({ page: 1, limit: 20, total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedForm, setSelectedForm] = useState<ContactForm | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const loadForms = useCallback(async (page = 1, showUnreadOnly = false) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '20' });
      if (search) params.set('search', search);
      if (showUnreadOnly) params.set('unread', 'true');
      const data = await fetchApi<{ data: ContactForm[]; pagination: PaginationInfo }>(
        `/api/admin/contact-forms?${params}`
      );
      setForms(data.data);
      setPagination(data.pagination);
    } catch {
      console.error('Failed to load contact forms');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    loadForms();
  }, [loadForms]);

  const markSelectedAsRead = async () => {
    if (selectedIds.length === 0) return;
    try {
      await fetchApi('/api/admin/contact-forms', {
        method: 'PUT',
        body: JSON.stringify({ ids: selectedIds }),
      });
      setSelectedIds([]);
      loadForms(pagination.page);
    } catch {
      console.error('Failed to mark as read');
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === forms.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(forms.map((f) => f.id));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search submissions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-500"
            onKeyDown={(e) => e.key === 'Enter' && loadForms(1)}
          />
        </div>
        <Button
          variant="outline"
          onClick={() => loadForms(1, true)}
          className="border-gray-700 text-gray-300"
        >
          <EyeOff className="w-4 h-4 mr-2" />
          Unread Only
        </Button>
        <Button
          onClick={() => loadForms(1)}
          style={{ backgroundColor: '#0066cc' }}
          className="text-white"
        >
          <Search className="w-4 h-4 mr-2" />
          Search
        </Button>
      </div>

      {selectedIds.length > 0 && (
        <div className="flex items-center gap-3 bg-gray-800/50 border border-gray-700 rounded-lg p-3">
          <span className="text-sm text-gray-300">{selectedIds.length} selected</span>
          <Button
            size="sm"
            onClick={markSelectedAsRead}
            className="text-white"
            style={{ backgroundColor: '#00cc88' }}
          >
            <Eye className="w-3 h-3 mr-1" />
            Mark as Read
          </Button>
        </div>
      )}

      <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
        <CardContent className="p-0">
          {loading ? (
            <div className="space-y-3 p-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          ) : forms.length > 0 ? (
            <>
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-800">
                    <TableHead className="text-gray-400 w-10">
                      <input
                        type="checkbox"
                        checked={selectedIds.length === forms.length && forms.length > 0}
                        onChange={toggleSelectAll}
                        className="rounded border-gray-600 bg-gray-800"
                      />
                    </TableHead>
                    <TableHead className="text-gray-400">Name</TableHead>
                    <TableHead className="text-gray-400">Email</TableHead>
                    <TableHead className="text-gray-400">Phone</TableHead>
                    <TableHead className="text-gray-400">Company</TableHead>
                    <TableHead className="text-gray-400">Message</TableHead>
                    <TableHead className="text-gray-400">Date</TableHead>
                    <TableHead className="text-gray-400">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {forms.map((form) => (
                    <TableRow
                      key={form.id}
                      className="border-gray-800 cursor-pointer hover:bg-gray-800/50"
                      onClick={() => setSelectedForm(form)}
                    >
                      <TableCell>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(form.id)}
                          onChange={() => toggleSelect(form.id)}
                          className="rounded border-gray-600 bg-gray-800"
                          onClick={(e) => e.stopPropagation()}
                        />
                      </TableCell>
                      <TableCell className="text-white font-medium">{form.name}</TableCell>
                      <TableCell className="text-gray-300 text-sm">{form.email}</TableCell>
                      <TableCell className="text-gray-300 text-sm">{form.phone || '-'}</TableCell>
                      <TableCell className="text-gray-300 text-sm">{form.company || '-'}</TableCell>
                      <TableCell className="text-gray-400 text-sm max-w-48 truncate">{form.message}</TableCell>
                      <TableCell className="text-gray-400 text-xs">
                        {new Date(form.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        {form.read ? (
                          <Badge variant="outline" className="text-gray-500 border-gray-600">Read</Badge>
                        ) : (
                          <Badge className="text-white" style={{ backgroundColor: '#0066cc' }}>Unread</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="flex items-center justify-between px-4 py-3 border-t border-gray-800">
                <p className="text-sm text-gray-400">
                  Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.page <= 1}
                    onClick={() => loadForms(pagination.page - 1)}
                    className="border-gray-700 text-gray-300"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.page >= pagination.totalPages}
                    onClick={() => loadForms(pagination.page + 1)}
                    className="border-gray-700 text-gray-300"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <p className="text-gray-500 text-center py-12">No contact submissions found</p>
          )}
        </CardContent>
      </Card>

      {/* Contact Detail Dialog */}
      <Dialog open={!!selectedForm} onOpenChange={() => setSelectedForm(null)}>
        <DialogContent className="max-w-lg" style={{ backgroundColor: '#1a1a1a' }}>
          <DialogHeader>
            <DialogTitle className="text-white">Contact Form Details</DialogTitle>
          </DialogHeader>
          {selectedForm && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-500">Name</span>
                  <p className="text-white">{selectedForm.name}</p>
                </div>
                <div>
                  <span className="text-gray-500">Email</span>
                  <p className="text-white">{selectedForm.email}</p>
                </div>
                <div>
                  <span className="text-gray-500">Phone</span>
                  <p className="text-white">{selectedForm.phone || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-500">Company</span>
                  <p className="text-white">{selectedForm.company || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-500">Source</span>
                  <p className="text-white">{selectedForm.source}</p>
                </div>
                <div>
                  <span className="text-gray-500">Submitted</span>
                  <p className="text-white">{new Date(selectedForm.createdAt).toLocaleString()}</p>
                </div>
              </div>
              <div>
                <span className="text-gray-500 text-sm">Message</span>
                <div className="mt-1 p-3 rounded-lg bg-gray-800/50 border border-gray-700 text-white text-sm whitespace-pre-wrap">
                  {selectedForm.message}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ==================== Export Tab ====================

function ExportTab() {
  const [exporting, setExporting] = useState<string | null>(null);

  const handleExport = async (type: string) => {
    setExporting(type);
    try {
      await fetchApi(`/api/admin/export?type=${type}`);
    } catch {
      console.error('Export failed');
    } finally {
      setExporting(null);
    }
  };

  const exportItems = [
    {
      type: 'leads',
      title: 'Export Leads',
      description: 'Download all leads as CSV file',
      icon: Users,
      color: '#0066cc',
    },
    {
      type: 'conversations',
      title: 'Export Conversations',
      description: 'Download all conversations as CSV file',
      icon: MessageSquare,
      color: '#00cc88',
    },
    {
      type: 'contact-forms',
      title: 'Export Contact Forms',
      description: 'Download all contact submissions as CSV file',
      icon: Mail,
      color: '#ff6b6b',
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
        <CardHeader>
          <CardTitle className="text-white">Export Data</CardTitle>
          <CardDescription className="text-gray-400">
            Download data from the admin panel as CSV files for analysis or record-keeping.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {exportItems.map((item) => (
              <Card
                key={item.type}
                className="border-gray-700 cursor-pointer hover:border-gray-500 transition-colors"
                style={{ backgroundColor: '#1a1a1a' }}
                onClick={() => handleExport(item.type)}
              >
                <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon className="w-7 h-7" style={{ color: item.color }} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{item.title}</h3>
                    <p className="text-gray-400 text-sm mt-1">{item.description}</p>
                  </div>
                  <Button
                    className="w-full text-white"
                    style={{ backgroundColor: item.color }}
                    disabled={exporting === item.type}
                  >
                    {exporting === item.type ? (
                      <span className="flex items-center gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Exporting...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Download CSV
                      </span>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ==================== Knowledge Base Tab ====================

const KNOWLEDGE_CATEGORIES = [
  'company',
  'founder',
  'services',
  'technologies',
  'pricing',
  'faqs',
  'portfolio',
  'offers',
  'consultation',
  'contact',
  'industries',
] as const;

const CATEGORY_COLORS: Record<string, string> = {
  company: 'bg-blue-600 text-white',
  founder: 'bg-purple-600 text-white',
  services: 'bg-green-600 text-white',
  technologies: 'bg-cyan-600 text-white',
  pricing: 'bg-yellow-600 text-white',
  faqs: 'bg-orange-600 text-white',
  portfolio: 'bg-pink-600 text-white',
  offers: 'bg-emerald-600 text-white',
  consultation: 'bg-indigo-600 text-white',
  contact: 'bg-teal-600 text-white',
  industries: 'bg-rose-600 text-white',
};

interface KnowledgeEntry {
  id: string;
  category: string;
  question: string;
  answer: string;
  keywords: string[];
  priority: number;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface KnowledgeFormData {
  category: string;
  question: string;
  answer: string;
  keywords: string;
  priority: number;
  active: boolean;
}

function KnowledgeTab() {
  const [entries, setEntries] = useState<KnowledgeEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [formData, setFormData] = useState<KnowledgeFormData>({
    category: 'company',
    question: '',
    answer: '',
    keywords: '',
    priority: 0,
    active: true,
  });

  const loadEntries = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (categoryFilter) params.set('category', categoryFilter);
      if (search) params.set('search', search);
      const data = await fetchApi<{ data: KnowledgeEntry[] }>(
        `/api/admin/knowledge${params.toString() ? `?${params}` : ''}`,
      );
      setEntries(data.data);
    } catch {
      console.error('Failed to load knowledge entries');
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, search]);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  const showFeedback = (type: 'success' | 'error', message: string) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 3000);
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      category: categoryFilter || 'company',
      question: '',
      answer: '',
      keywords: '',
      priority: 0,
      active: true,
    });
    setModalOpen(true);
  };

  const openEditModal = (entry: KnowledgeEntry) => {
    setEditingId(entry.id);
    setFormData({
      category: entry.category,
      question: entry.question,
      answer: entry.answer,
      keywords: entry.keywords.join(', '),
      priority: entry.priority,
      active: entry.active,
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!formData.question.trim() || !formData.answer.trim()) return;

    const payload = {
      category: formData.category,
      question: formData.question.trim(),
      answer: formData.answer.trim(),
      keywords: formData.keywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean),
      priority: formData.priority,
      active: formData.active,
    };

    setSaving(true);
    try {
      if (editingId) {
        await fetchApi(`/api/admin/knowledge/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        showFeedback('success', 'Knowledge entry updated successfully');
      } else {
        await fetchApi('/api/admin/knowledge', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        showFeedback('success', 'Knowledge entry created successfully');
      }
      setModalOpen(false);
      loadEntries();
    } catch (err) {
      showFeedback('error', err instanceof Error ? err.message : 'Operation failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await fetchApi(`/api/admin/knowledge/${deleteId}`, { method: 'DELETE' });
      showFeedback('success', 'Knowledge entry deleted successfully');
      setDeleteId(null);
      loadEntries();
    } catch (err) {
      showFeedback('error', err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const handleToggleActive = async (entry: KnowledgeEntry) => {
    try {
      await fetchApi(`/api/admin/knowledge/${entry.id}`, {
        method: 'PUT',
        body: JSON.stringify({ active: !entry.active }),
      });
      loadEntries();
    } catch {
      console.error('Failed to toggle active status');
    }
  };

  return (
    <div className="space-y-6">
      {/* Feedback */}
      {feedback && (
        <div
          className={`rounded-lg px-4 py-3 text-sm font-medium flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-green-950/50 border border-green-800 text-green-400'
              : 'bg-red-950/50 border border-red-800 text-red-400'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <XCircle className="w-4 h-4" />
          )}
          {feedback.message}
        </div>
      )}

      {/* Header */}
      <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-white font-semibold text-lg">Knowledge Base Management</h2>
              <p className="text-gray-400 text-sm mt-1">
                Manage AI knowledge entries for chatbot context injection ({entries.length} entries)
              </p>
            </div>
            <Button onClick={openAddModal} className="text-white" style={{ backgroundColor: '#0066cc' }}>
              <Plus className="w-4 h-4 mr-2" />
              Add Entry
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search questions, answers, keywords..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
            </div>
            <Select value={categoryFilter} onValueChange={(v) => setCategoryFilter(v === 'all' ? '' : v)}>
              <SelectTrigger className="w-full sm:w-48 bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="all" className="text-gray-300">All Categories</SelectItem>
                {KNOWLEDGE_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat} className="text-gray-300 capitalize">
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-4">
              <Skeleton className="h-10 w-full bg-gray-800" />
              <Skeleton className="h-10 w-full bg-gray-800" />
              <Skeleton className="h-10 w-full bg-gray-800" />
              <Skeleton className="h-10 w-full bg-gray-800" />
            </div>
          ) : entries.length === 0 ? (
            <div className="p-12 text-center">
              <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No knowledge entries found</p>
              <p className="text-gray-500 text-sm mt-1">
                {search || categoryFilter
                  ? 'Try adjusting your filters'
                  : 'Click "Add Entry" to create your first knowledge base entry'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-800 hover:bg-transparent">
                    <TableHead className="text-gray-400 font-medium">Category</TableHead>
                    <TableHead className="text-gray-400 font-medium">Question</TableHead>
                    <TableHead className="text-gray-400 font-medium hidden lg:table-cell">Keywords</TableHead>
                    <TableHead className="text-gray-400 font-medium text-center">Priority</TableHead>
                    <TableHead className="text-gray-400 font-medium text-center">Active</TableHead>
                    <TableHead className="text-gray-400 font-medium text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {entries.map((entry) => (
                    <TableRow key={entry.id} className="border-gray-800 hover:bg-gray-800/50">
                      <TableCell className="py-3">
                        <Badge
                          className={`text-xs font-medium ${
                            CATEGORY_COLORS[entry.category] || 'bg-gray-600 text-white'
                          }`}
                        >
                          {entry.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-3">
                        <p className="text-white text-sm line-clamp-2 max-w-xs">{entry.question}</p>
                      </TableCell>
                      <TableCell className="py-3 hidden lg:table-cell">
                        <div className="flex flex-wrap gap-1 max-w-[200px]">
                          {entry.keywords.slice(0, 3).map((kw) => (
                            <span
                              key={kw}
                              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-gray-700 text-gray-300"
                            >
                              {kw}
                            </span>
                          ))}
                          {entry.keywords.length > 3 && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-gray-700 text-gray-400">
                              +{entry.keywords.length - 3}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="py-3 text-center">
                        <span className="text-gray-300 text-sm font-mono">{entry.priority}</span>
                      </TableCell>
                      <TableCell className="py-3 text-center">
                        <button
                          onClick={() => handleToggleActive(entry)}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium transition-colors ${
                            entry.active
                              ? 'bg-green-950/50 text-green-400 hover:bg-green-950'
                              : 'bg-gray-800 text-gray-500 hover:bg-gray-700'
                          }`}
                        >
                          {entry.active ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                          {entry.active ? 'Active' : 'Inactive'}
                        </button>
                      </TableCell>
                      <TableCell className="py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-400 hover:text-white hover:bg-gray-800 h-8 w-8 p-0"
                            onClick={() => openEditModal(entry)}
                            title="Edit entry"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-400 hover:text-red-300 hover:bg-red-950/30 h-8 w-8 p-0"
                            onClick={() => setDeleteId(entry.id)}
                            title="Delete entry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-lg border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingId ? 'Edit Knowledge Entry' : 'Add Knowledge Entry'}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {editingId
                ? 'Update the knowledge entry details below.'
                : 'Create a new knowledge entry for the AI knowledge base.'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Category</label>
              <Select
                value={formData.category}
                onValueChange={(v) => setFormData({ ...formData, category: v })}
              >
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  {KNOWLEDGE_CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat} className="text-gray-300 capitalize">
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Question */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Question / Topic</label>
              <Input
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                placeholder="e.g. What services does NexGenAiTech offer?"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
            </div>

            {/* Answer */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Answer / Content</label>
              <Textarea
                value={formData.answer}
                onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                placeholder="Provide a detailed answer or content..."
                rows={6}
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500 resize-y"
              />
            </div>

            {/* Keywords */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Keywords (comma-separated)</label>
              <Input
                value={formData.keywords}
                onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                placeholder="e.g. AI, development, services, technology"
                className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              />
              {formData.keywords && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {formData.keywords
                    .split(',')
                    .map((k) => k.trim())
                    .filter(Boolean)
                    .slice(0, 8)
                    .map((kw, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-cyan-950/50 text-cyan-400 border border-cyan-900/50"
                      >
                        {kw}
                      </span>
                    ))}
                </div>
              )}
            </div>

            {/* Priority + Active */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Priority (0-100)</label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) || 0 })}
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Active</label>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, active: !formData.active })}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors w-full ${
                    formData.active
                      ? 'bg-green-950/50 border-green-800 text-green-400'
                      : 'bg-gray-800 border-gray-700 text-gray-500'
                  }`}
                >
                  {formData.active ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {formData.active ? 'Active' : 'Inactive'}
                </button>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="ghost"
              onClick={() => setModalOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={saving || !formData.question.trim() || !formData.answer.trim()}
              className="text-white"
              style={{ backgroundColor: '#0066cc' }}
            >
              {saving ? (
                <span className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Saving...
                </span>
              ) : editingId ? (
                'Update Entry'
              ) : (
                'Create Entry'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent className="sm:max-w-md border-gray-800" style={{ backgroundColor: '#1a1a1a' }}>
          <DialogHeader>
            <DialogTitle className="text-white">Delete Knowledge Entry</DialogTitle>
            <DialogDescription className="text-gray-400">
              Are you sure you want to delete this knowledge entry? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              variant="ghost"
              onClick={() => setDeleteId(null)}
              className="text-gray-400 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDelete}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ==================== Main Admin Panel ====================

type TabType = 'dashboard' | 'conversations' | 'leads' | 'contact-forms' | 'export' | 'knowledge';

const NAV_ITEMS: { id: TabType; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'conversations', label: 'Conversations', icon: MessageSquare },
  { id: 'leads', label: 'Leads', icon: Users },
  { id: 'contact-forms', label: 'Contact Forms', icon: Mail },
  { id: 'export', label: 'Export', icon: Download },
  { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen },
];

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('admin_token');
    if (!stored) return;

    // Verify token first, then set state based on result
    fetch('/api/admin/verify', {
      headers: { Authorization: `Bearer ${stored}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (!data.valid) {
          localStorage.removeItem('admin_token');
          setToken(null);
        } else {
          setToken(stored);
          setUsername(data.username || 'Admin');
        }
      })
      .catch(() => {
        localStorage.removeItem('admin_token');
        setToken(null);
      });
  }, []);

  const handleLogin = (newToken: string) => {
    localStorage.setItem('admin_token', newToken);
    setToken(newToken);
    setUsername('Admin');
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setToken(null);
    setUsername('');
    setActiveTab('dashboard');
  };

  if (!token) {
    return <LoginForm onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab />;
      case 'conversations':
        return <ConversationsTab />;
      case 'leads':
        return <LeadsTab />;
      case 'contact-forms':
        return <ContactFormsTab />;
      case 'export':
        return <ExportTab />;
      case 'knowledge':
        return <KnowledgeTab />;
      default:
        return <DashboardTab />;
    }
  };

  const pageTitle = NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Dashboard';

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#0a0a0a' }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 flex flex-col border-r border-gray-800 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        style={{ backgroundColor: '#111111' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-800">
          <img
            src="https://i.ibb.co/kgLZNPwR/Nex-Gen-Ai-Tech-logo.png"
            alt="NexGenAiTech"
            className="w-9 h-9 rounded-lg"
          />
          <div>
            <h1 className="text-white font-bold text-sm">NexGenAiTech</h1>
            <p className="text-gray-500 text-xs">Admin Panel</p>
          </div>
          <button
            className="ml-auto lg:hidden text-gray-400"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
                }`}
                style={isActive ? { backgroundColor: '#0066cc20', color: '#0066cc' } : {}}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-gray-800">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: '#0066cc' }}>
              {username.charAt(0).toUpperCase()}
            </div>
            <span className="text-gray-300 text-sm">{username}</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-950/30 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="flex items-center gap-4 px-4 sm:px-6 py-3 border-b border-gray-800" style={{ backgroundColor: '#111111' }}>
          <button
            className="lg:hidden text-gray-400 hover:text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          <h2 className="text-white font-semibold text-lg">{pageTitle}</h2>
          <div className="ml-auto flex items-center gap-2">
            <Badge variant="outline" className="text-gray-400 border-gray-600 hidden sm:flex">
              <Clock className="w-3 h-3 mr-1" />
              {new Date().toLocaleDateString()}
            </Badge>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
