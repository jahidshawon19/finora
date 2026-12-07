import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  ChartNoAxesCombined,
  Wallet,
  Settings,
  LogOut,
  Plus,
  Download,
  Search,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
  WalletCards,
  TrendingUp,
  CalendarDays,
  ChevronDown,
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  FileText,
  Filter,
  Menu,
  X,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Landmark,
  Utensils,
  Car,
  House,
  PiggyBank,
  Coffee,
  MoreHorizontal,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import api from './lib/api';
import { downloadPDF } from './components/ReportPDF';

const DEFAULT_BUDGETS = [
  { name: 'Loan', amount: 10400, color: '#7165e8' },
  { name: 'Lunch Token', amount: 1000, color: '#f5a623' },
  { name: 'House & Utilities', amount: 4500, color: '#4d8bf5' },
  { name: 'Office Transport', amount: 300, color: '#f17c67' },
  { name: 'Breakfast', amount: 2000, color: '#b06ce8' },
  { name: 'Dinner', amount: 2000, color: '#55b98b' },
];

const SAVINGS_CATEGORY = 'Savings';

const COLORS = [
  '#13b8a6',
  '#7165e8',
  '#f5a623',
  '#4d8bf5',
  '#f17c67',
  '#b06ce8',
  '#55b98b',
  '#ed6b8c',
  '#8995a8',
];

const money = (n) =>
  '৳' + Number(n || 0).toLocaleString('en-BD', { maximumFractionDigits: 0 });

const today = () => new Date().toLocaleDateString('en-CA');

const monthKey = (d) => {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`;
};

const monthLabel = (m) =>
  new Date(`${m}-01T12:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

const prettyDate = (d) =>
  new Date(d).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#13b8a6] text-lg font-extrabold text-[#063c37] shadow-lg shadow-teal-100">
        F
      </div>
      <div>
        <div className="display text-[21px] font-extrabold tracking-[-.8px] text-[#172033]">
          Finora<span className="text-[#13b8a6]">.</span>
        </div>
        <div className="-mt-1 text-[10px] font-bold uppercase tracking-[2px] text-slate-400">
          money, in focus
        </div>
      </div>
    </div>
  );
}

function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post(
        `/auth/${mode === 'login' ? 'login' : 'register'}`,
        { name, email, password }
      );
      localStorage.setItem('finora_token', data.token);
      localStorage.setItem('finora_user', JSON.stringify(data.user));
      onAuth(data.user);
    } catch (e) {
      setError(
        e.response?.data?.message ||
          'Unable to connect. Check your server and try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f6f8fc] lg:grid lg:grid-cols-[1.05fr_.95fr]">
      <div className="relative hidden overflow-hidden bg-[#172033] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-28 -top-24 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-8 h-64 w-64 rounded-full border border-white/10" />
        <Brand />
        <div className="relative z-10 max-w-lg pb-16">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-teal-200">
            <Sparkles size={14} /> Your money, made clearer
          </div>
          <h1 className="display text-5xl font-extrabold leading-[1.12] tracking-[-2px]">
            Make every taka
            <br />
            tell a <span className="text-[#41d7c6]">better story.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-300">
            A calmer way to manage your budget, understand your habits, and stay
            ahead of your goals.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {[
              ['01', 'Track spending'],
              ['02', 'Spot patterns'],
              ['03', 'Plan smarter'],
            ].map((x) => (
              <div
                key={x[0]}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <div className="text-xs font-bold text-[#41d7c6]">{x[0]}</div>
                <div className="mt-2 text-sm font-semibold">{x[1]}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-xs text-slate-500">
          © {new Date().getFullYear()} Finora · developed by Jahid Hasan Shawon
        </div>
      </div>

      <div className="flex min-h-screen items-center justify-center px-5 py-10">
        <div className="w-full max-w-[420px]">
          <div className="mb-10 lg:hidden">
            <Brand />
          </div>
          <div className="mb-8">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[2px] text-[#0c9c8e]">
              WELCOME TO FINORA
            </p>
            <h2 className="display text-3xl font-extrabold tracking-[-1px]">
              {mode === 'login' ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {mode === 'login'
                ? 'Sign in to pick up where you left off.'
                : 'Start building healthier money habits today.'}
            </p>
          </div>

          <form onSubmit={submit} className="space-y-5">
            {mode === 'register' && (
              <div>
                <label className="label">Full name</label>
                <input
                  className="field"
                  required
                  minLength="2"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jahid Hasan Shawon"
                />
              </div>
            )}

            <div>
              <label className="label">Email address</label>
              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3.5 top-3.5 text-slate-400"
                />
                <input
                  className="field pl-10"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="absolute left-3.5 top-3.5 text-slate-400"
                />
                <input
                  className="field pl-10 pr-11"
                  type={show ? 'text' : 'password'}
                  required
                  minLength={mode === 'register' ? 8 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    mode === 'register'
                      ? 'At least 8 characters'
                      : 'Enter your password'
                  }
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3.5 top-3.5 text-slate-400"
                >
                  {show ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {mode === 'register' && (
                <p className="mt-1.5 text-xs text-slate-400">
                  Use at least 8 characters.
                </p>
              )}
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-600">
                {error}
              </div>
            )}

            <button disabled={loading} className="btn btn-primary w-full !py-3.5">
              {loading
                ? 'Please wait…'
                : mode === 'login'
                ? 'Sign in to Finora'
                : 'Create account'}{' '}
              <ArrowUpRight size={17} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {mode === 'login'
              ? "Don't have an account?"
              : 'Already have an account?'}{' '}
            <button
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setError('');
              }}
              className="font-bold text-[#078d80]"
            >
              {mode === 'login' ? 'Create one' : 'Sign in'}
            </button>
          </p>

          <div className="mt-9 flex items-center justify-center gap-2 text-xs text-slate-400">
            <ShieldCheck size={15} /> Your financial data is private to your
            account
          </div>
          <div className="mt-12 text-center text-[11px] text-slate-400 lg:hidden">
            developed by Jahid Hasan Shawon
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, icon: Icon, tone = 'teal', trend }) {
  const styles = {
    teal: 'bg-teal-50 text-teal-700',
    violet: 'bg-violet-50 text-violet-700',
    blue: 'bg-blue-50 text-blue-700',
    orange: 'bg-orange-50 text-orange-700',
  };

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div className="text-[13px] font-semibold text-slate-500">{label}</div>
        <div
          className={`grid h-10 w-10 place-items-center rounded-[13px] ${styles[tone]}`}
        >
          <Icon size={19} />
        </div>
      </div>
      <div className="display mt-4 text-[26px] font-extrabold tracking-[-1px] text-[#172033]">
        {value}
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
        {trend && <span className="font-bold text-teal-600">{trend}</span>}
        {sub}
      </div>
    </div>
  );
}

function Empty({
  title = 'Nothing to show yet',
  text = 'Add a transaction to start seeing your financial picture.',
}) {
  return (
    <div className="flex flex-col items-center py-12 text-center">
      <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-slate-50 text-slate-400">
        <WalletCards size={22} />
      </div>
      <div className="text-sm font-bold text-slate-700">{title}</div>
      <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">{text}</p>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('finora_user'));
    } catch {
      return null;
    }
  });
  const [page, setPage] = useState('Dashboard');
  const [transactions, setTransactions] = useState([]);
  const [income, setIncome] = useState(0);
  const [month, setMonth] = useState(monthKey(new Date()));
  const [allTransactions, setAllTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [toast, setToast] = useState('');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const logout = useCallback(() => {
    localStorage.removeItem('finora_token');
    localStorage.removeItem('finora_user');
    setUser(null);
    setTransactions([]);
  }, []);

  useEffect(() => {
    const fn = () => logout();
    window.addEventListener('finora:logout', fn);
    return () => window.removeEventListener('finora:logout', fn);
  }, [logout]);

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const [tr, me] = await Promise.all([
        api.get('/transactions'),
        api.get('/auth/me'),
      ]);
      setAllTransactions(tr.data.transactions || []);
      setIncome(me.data.user.monthlyIncome ?? 0);
      setUser(me.data.user);
      localStorage.setItem('finora_user', JSON.stringify(me.data.user));
    } catch (e) {
      setError(
        e.response?.data?.message || 'Could not load your data. Is the API running?'
      );
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    setTransactions(allTransactions.filter((t) => monthKey(t.date) === month));
  }, [allTransactions, month]);

  const monthly = useMemo(() => {
    const allEx = transactions.filter((t) => t.type === 'expense');
    const inc = transactions.filter((t) => t.type === 'income');
    const ex = allEx.filter((t) => t.category !== SAVINGS_CATEGORY);
    const savingsEx = allEx.filter((t) => t.category === SAVINGS_CATEGORY);

    const expenses = ex.reduce((s, t) => s + t.amount, 0);
    const extraIncome = inc.reduce((s, t) => s + t.amount, 0);
    const savingsTotal = savingsEx.reduce((s, t) => s + t.amount, 0);

    const catMap = {};
    ex.forEach((t) => {
      if (!catMap[t.category]) {
        catMap[t.category] = { name: t.category, amount: 0, count: 0 };
      }
      catMap[t.category].amount += t.amount;
      catMap[t.category].count++;
    });

    const categories = Object.values(catMap).sort((a, b) => b.amount - a.amount);

    const days = Array.from(
      {
        length: new Date(
          Number(month.slice(0, 4)),
          Number(month.slice(5, 7)),
          0
        ).getDate(),
      },
      (_, i) => ({ day: String(i + 1), expense: 0, income: 0 })
    );

    transactions.forEach((t) => {
      const day = new Date(t.date).getDate() - 1;
      if (days[day]) days[day][t.type] += t.amount;
    });

    const allBudget = DEFAULT_BUDGETS.reduce((s, b) => s + b.amount, 0);
    const budgetData = DEFAULT_BUDGETS.map((b) => ({
      name: b.name,
      budget: b.amount,
      spent: catMap[b.name]?.amount || 0,
      color: b.color,
    }));

    categories.forEach((c) => {
      if (!budgetData.some((b) => b.name.toLowerCase() === c.name.toLowerCase())) {
        budgetData.push({
          name: c.name,
          budget: 0,
          spent: c.amount,
          color: COLORS[budgetData.length % COLORS.length],
        });
      }
    });

    return {
      expenses,
      extraIncome,
      categories,
      days,
      budgetData,
      allBudget,
      remaining: income + extraIncome - expenses - savingsTotal,
      allocated: allBudget,
      ex,
      inc,
      savingsTotal,
      savingsEx,
    };
  }, [transactions, income, month]);

  const allStats = useMemo(() => {
    const tx = allTransactions.filter((t) => monthKey(t.date) === month);
    return tx;
  }, [allTransactions, month]);

  const totalSavings = useMemo(
    () =>
      allTransactions
        .filter((t) => t.type === 'expense' && t.category === SAVINGS_CATEGORY)
        .reduce((s, t) => s + t.amount, 0),
    [allTransactions]
  );

  const savingsByMonth = useMemo(() => {
    const map = {};
    allTransactions
      .filter((t) => t.type === 'expense' && t.category === SAVINGS_CATEGORY)
      .forEach((t) => {
        const mk = monthKey(t.date);
        if (!map[mk]) map[mk] = 0;
        map[mk] += t.amount;
      });
    return Object.entries(map)
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([m, amount]) => ({ month: m, amount }));
  }, [allTransactions]);

  async function addTransaction(payload) {
    try {
      const { data } = await api.post('/transactions', payload);
      setAllTransactions((old) => [data.transaction, ...old]);
      setModal(false);
      notify('Transaction added successfully.');
    } catch (e) {
      throw new Error(
        e.response?.data?.message || 'Could not save transaction.'
      );
    }
  }

  async function removeTransaction(id) {
    if (!confirm('Delete this transaction? This cannot be undone.')) return;
    try {
      await api.delete(`/transactions/${id}`);
      setAllTransactions((old) => old.filter((t) => t._id !== id));
      notify('Transaction deleted.');
    } catch (e) {
      notify(e.response?.data?.message || 'Could not delete transaction.');
    }
  }

  async function saveIncome(value) {
    try {
      const { data } = await api.patch('/auth/me', {
        monthlyIncome: Number(value),
      });
      setUser(data.user);
      setIncome(data.user.monthlyIncome);
      localStorage.setItem('finora_user', JSON.stringify(data.user));
      notify('Monthly income updated.');
    } catch {
      notify('Could not update income.');
    }
  }

  const filtered = transactions.filter(
    (t) =>
      (typeFilter === 'all' || t.type === typeFilter) &&
      `${t.category} ${t.description}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const nav = [
    { label: 'Dashboard', icon: LayoutDashboard },
    { label: 'Transactions', icon: ArrowLeftRight },
    { label: 'Analytics', icon: ChartNoAxesCombined },
    { label: 'Reports', icon: FileText },
    { label: 'Settings', icon: Settings },
  ];

  if (!user) return <AuthScreen onAuth={setUser} />;

  return (
    <div className="min-h-screen bg-[#f6f8fc] text-[#172033]">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-slate-100 bg-white px-5 py-6 transition-transform lg:translate-x-0 ${
          mobileNav ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between">
          <Brand />
          <button className="lg:hidden" onClick={() => setMobileNav(false)}>
            <X size={19} />
          </button>
        </div>

        <div className="mt-10 px-3 text-[10px] font-extrabold uppercase tracking-[1.8px] text-slate-400">
          WORKSPACE
        </div>

        <nav className="mt-3 space-y-1">
          {nav.map((n) => (
            <button
              key={n.label}
              onClick={() => {
                setPage(n.label);
                setMobileNav(false);
              }}
              className={`nav-item w-full ${page === n.label ? 'active' : ''}`}
            >
              <n.icon size={18} />
              <span>{n.label}</span>
              {n.label === 'Reports' && (
                <span className="ml-auto rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px]">
                  PDF
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto">
          <div className="mb-5 rounded-2xl bg-[#f2fbf9] p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[#087e74]">
              <Sparkles size={15} /> Money note
            </div>
            <p className="text-xs leading-5 text-slate-500">
              Small daily choices add up. Check your top spending category every
              week.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#e6faf7] text-sm font-extrabold text-[#087e74]">
              {(user.name || 'F').slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-bold">{user.name}</div>
              <div className="truncate text-[11px] text-slate-400">
                {user.email}
              </div>
            </div>
            <button
              title="Sign out"
              onClick={logout}
              className="text-slate-400 hover:text-rose-500"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      {mobileNav && (
        <div
          onClick={() => setMobileNav(false)}
          className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden"
        />
      )}

      <main className="min-h-screen lg:ml-[248px]">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-slate-100 bg-white/90 px-5 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3">
            <button
              className="text-slate-500 lg:hidden"
              onClick={() => setMobileNav(true)}
            >
              <Menu size={21} />
            </button>
            <div>
              <div className="display text-lg font-extrabold tracking-[-.5px]">
                {page === 'Dashboard'
                  ? 'Good to see you, ' + user.name.split(' ')[0]
                  : page}
              </div>
              <div className="mt-0.5 hidden text-xs text-slate-400 sm:block">
                Here’s your financial overview for {monthLabel(month)}.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 sm:flex">
              <CalendarDays size={15} className="text-slate-400" />
              <input
                aria-label="Report month"
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-[115px] bg-transparent text-xs font-semibold outline-none"
              />
            </div>
            <button
              onClick={() => setModal(true)}
              className="btn btn-primary !px-3 !py-2.5 text-xs sm:!px-4"
            >
              <Plus size={16} />
              <span className="hidden sm:inline">Add transaction</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] p-5 md:p-8">
          {error && (
            <div className="mb-5 flex items-center gap-3 rounded-xl border border-rose-100 bg-rose-50 p-4 text-sm text-rose-700">
              <AlertTriangle size={18} />
              {error}
              <button className="ml-auto font-bold" onClick={load}>
                Retry
              </button>
            </div>
          )}

          {loading && (
            <div className="mb-4 text-xs font-semibold text-slate-400">
              Syncing your finances…
            </div>
          )}

          {page === 'Dashboard' && (
            <>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="mb-1 text-xs font-bold uppercase tracking-[1.5px] text-[#0b9c8e]">
                    YOUR FINANCIAL SNAPSHOT
                  </div>
                  <h1 className="display text-2xl font-extrabold tracking-[-1px] md:text-[28px]">
                    Your money at a glance
                    <span className="text-[#13b8a6]">.</span>
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Clear numbers. Better decisions. One month at a time.
                  </p>
                </div>
                <button
                  className="btn btn-secondary !py-2.5 text-xs"
                  onClick={() => setPage('Reports')}
                >
                  <Download size={15} /> Generate report
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                <StatCard
                  label="Monthly income"
                  value={money(income + monthly.extraIncome)}
                  sub="Base income + extra income"
                  icon={Wallet}
                  tone="teal"
                />
                <StatCard
                  label="Total expenses"
                  value={money(monthly.expenses)}
                  sub={`${monthly.ex.length} expense transactions`}
                  icon={ArrowUpRight}
                  tone="orange"
                />
                <StatCard
                  label="This month savings"
                  value={money(monthly.savingsTotal)}
                  sub={`${monthly.savingsEx.length} savings transaction${
                    monthly.savingsEx.length === 1 ? '' : 's'
                  }`}
                  icon={PiggyBank}
                  tone="teal"
                />
                <StatCard
                  label="Available balance"
                  value={money(monthly.remaining)}
                  sub={
                    monthly.remaining < 0
                      ? 'You are over your income'
                      : 'After expenses & savings'
                  }
                  icon={Landmark}
                  tone="violet"
                />
                <StatCard
                  label="Total savings"
                  value={money(totalSavings)}
                  sub="All-time accumulated"
                  icon={TrendingUp}
                  tone="blue"
                />
              </div>

              <div className="mt-5 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
                <section className="card p-5 md:p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-base font-extrabold">Cash flow</h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Daily income and spending through the month
                      </p>
                    </div>
                    <div className="flex gap-3 text-[11px] font-semibold text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <i className="h-2 w-2 rounded-full bg-[#13b8a6]" />
                        Income
                      </span>
                      <span className="flex items-center gap-1.5">
                        <i className="h-2 w-2 rounded-full bg-[#7165e8]" />
                        Expenses
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 h-[250px]">
                    {transactions.length ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={monthly.days}
                          margin={{ top: 5, right: 5, left: -15, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient
                              id="incomeFill"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="0%"
                                stopColor="#13b8a6"
                                stopOpacity={0.2}
                              />
                              <stop
                                offset="100%"
                                stopColor="#13b8a6"
                                stopOpacity={0}
                              />
                            </linearGradient>
                            <linearGradient
                              id="expenseFill"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="0%"
                                stopColor="#7165e8"
                                stopOpacity={0.18}
                              />
                              <stop
                                offset="100%"
                                stopColor="#7165e8"
                                stopOpacity={0}
                              />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            stroke="#edf1f6"
                            strokeDasharray="4 5"
                            vertical={false}
                          />
                          <XAxis
                            dataKey="day"
                            tick={{ fontSize: 10, fill: '#9aa5b6' }}
                            axisLine={false}
                            tickLine={false}
                            interval={4}
                          />
                          <YAxis
                            tick={{ fontSize: 10, fill: '#9aa5b6' }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(v) =>
                              v >= 1000 ? `${v / 1000}k` : v
                            }
                          />
                          <Tooltip
                            contentStyle={{
                              border: '1px solid #e9edf5',
                              borderRadius: 12,
                              fontSize: 12,
                            }}
                            formatter={(v, n) => [
                              money(v),
                              n === 'income' ? 'Income' : 'Expenses',
                            ]}
                            labelFormatter={(v) =>
                              `${monthLabel(month).split(' ')[0]} ${v}`
                            }
                          />
                          <Area
                            type="monotone"
                            dataKey="income"
                            stroke="#13b8a6"
                            strokeWidth={2.5}
                            fill="url(#incomeFill)"
                          />
                          <Area
                            type="monotone"
                            dataKey="expense"
                            stroke="#7165e8"
                            strokeWidth={2.5}
                            fill="url(#expenseFill)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    ) : (
                      <Empty title="Your cash flow will appear here" />
                    )}
                  </div>
                </section>

                <section className="card p-5 md:p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-base font-extrabold">
                        Where money goes
                      </h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Expense split by category
                      </p>
                    </div>
                    <button
                      onClick={() => setPage('Analytics')}
                      className="text-xs font-bold text-[#0c9c8e]"
                    >
                      Details ↗
                    </button>
                  </div>

                  {monthly.categories.length ? (
                    <>
                      <div className="relative mt-2 h-[185px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={monthly.categories}
                              dataKey="amount"
                              nameKey="name"
                              innerRadius={57}
                              outerRadius={80}
                              paddingAngle={3}
                              stroke="none"
                            >
                              {monthly.categories.map((c, i) => (
                                <Cell
                                  key={c.name}
                                  fill={COLORS[i % COLORS.length]}
                                />
                              ))}
                            </Pie>
                            <Tooltip formatter={(v) => money(v)} />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                          <div className="text-[10px] font-semibold text-slate-400">
                            TOTAL SPENT
                          </div>
                          <div className="display mt-1 text-lg font-extrabold">
                            {money(monthly.expenses)}
                          </div>
                        </div>
                      </div>

                      <div className="mt-1 space-y-3">
                        {monthly.categories.slice(0, 4).map((c, i) => (
                          <div
                            key={c.name}
                            className="flex items-center gap-2.5"
                          >
                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{ background: COLORS[i % COLORS.length] }}
                            />
                            <span className="min-w-0 flex-1 truncate text-xs font-semibold text-slate-600">
                              {c.name}
                            </span>
                            <span className="text-xs font-bold">
                              {money(c.amount)}
                            </span>
                            <span className="w-9 text-right text-[10px] text-slate-400">
                              {monthly.expenses
                                ? Math.round((c.amount / monthly.expenses) * 100)
                                : 0}
                              %
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <Empty
                      title="No spending data yet"
                      text="Add expenses to reveal your spending breakdown."
                    />
                  )}
                </section>
              </div>

              <div className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_1fr]">
                <section className="card p-5 md:p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-base font-extrabold">
                        Budget vs actual
                      </h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Your planned allocations compared with recorded spend
                      </p>
                    </div>
                    <button
                      onClick={() => setPage('Analytics')}
                      className="text-xs font-bold text-[#0c9c8e]"
                    >
                      View all ↗
                    </button>
                  </div>

                  <div className="mt-5 space-y-5">
                    {monthly.budgetData.slice(0, 6).map((b) => {
                      const percent = b.budget
                        ? Math.min(100, (b.spent / b.budget) * 100)
                        : 100;
                      const over = b.budget > 0 && b.spent > b.budget;
                      return (
                        <div key={b.name}>
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-bold text-slate-600">
                              {b.name}
                            </span>
                            <span className="shrink-0 text-xs">
                              <b
                                className={
                                  over ? 'text-rose-500' : 'text-slate-700'
                                }
                              >
                                {money(b.spent)}
                              </b>
                              <span className="text-slate-400">
                                {' '}
                                / {b.budget ? money(b.budget) : 'No budget'}
                              </span>
                            </span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${percent}%`,
                                background: over ? '#ef6b73' : b.color,
                              }}
                            />
                          </div>
                          {over && (
                            <div className="mt-1 text-[10px] font-bold text-rose-500">
                              Over budget by {money(b.spent - b.budget)}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="card p-5 md:p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-base font-extrabold">
                        Top spending areas
                      </h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Where you're spending the most
                      </p>
                    </div>
                    <div className="grid h-9 w-9 place-items-center rounded-xl bg-orange-50 text-orange-500">
                      <TrendingUp size={17} />
                    </div>
                  </div>

                  {monthly.categories.length ? (
                    <div className="mt-5 space-y-4">
                      {monthly.categories.slice(0, 5).map((c, i) => (
                        <div key={c.name} className="flex items-center gap-3">
                          <div
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-extrabold"
                            style={{
                              background: `${COLORS[i % COLORS.length]}18`,
                              color: COLORS[i % COLORS.length],
                            }}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-bold">
                              {c.name}
                            </div>
                            <div className="mt-1 text-[11px] text-slate-400">
                              {c.count} transaction{c.count === 1 ? '' : 's'} ·{' '}
                              {monthly.expenses
                                ? Math.round((c.amount / monthly.expenses) * 100)
                                : 0}
                              % of spend
                            </div>
                          </div>
                          <div className="text-sm font-extrabold">
                            {money(c.amount)}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <Empty
                      title="No categories yet"
                      text="Your highest spending categories will show up here."
                    />
                  )}
                </section>
              </div>

              <section className="card mt-5 overflow-hidden">
                <div className="flex items-center justify-between p-5 md:px-6">
                  <div>
                    <h2 className="text-base font-extrabold">
                      Recent transactions
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Your latest money movements
                    </p>
                  </div>
                  <button
                    onClick={() => setPage('Transactions')}
                    className="text-xs font-bold text-[#0c9c8e]"
                  >
                    See all ↗
                  </button>
                </div>
                <TransactionTable
                  transactions={transactions.slice(0, 5)}
                  onDelete={removeTransaction}
                />
              </section>

              <SavingsPerMonth data={savingsByMonth} />
            </>
          )}

          {page === 'Transactions' && (
            <>
              <PageIntro
                eyebrow="TRANSACTION HISTORY"
                title="Every taka, accounted for."
                text="Search, filter, and manage your income and expenses."
                action={
                  <button
                    onClick={() => setModal(true)}
                    className="btn btn-primary text-xs"
                  >
                    <Plus size={16} /> Add transaction
                  </button>
                }
              />

              <div className="card mt-6 overflow-hidden">
                <div className="flex flex-col gap-3 border-b border-slate-100 p-4 md:flex-row md:items-center md:justify-between">
                  <div className="relative max-w-sm flex-1">
                    <Search
                      size={16}
                      className="absolute left-3 top-3 text-slate-400"
                    />
                    <input
                      className="field pl-9"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search category or description…"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Filter size={15} className="text-slate-400" />
                    <select
                      className="field !w-auto !py-2.5 text-sm"
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                    >
                      <option value="all">All transactions</option>
                      <option value="expense">Expenses only</option>
                      <option value="income">Income only</option>
                    </select>
                    <span className="whitespace-nowrap text-xs text-slate-400">
                      {filtered.length} records
                    </span>
                  </div>
                </div>
                <TransactionTable
                  transactions={filtered}
                  onDelete={removeTransaction}
                />
              </div>
            </>
          )}

          {page === 'Analytics' && (
            <>
              <PageIntro
                eyebrow="SPENDING INTELLIGENCE"
                title="Know your money habits."
                text="See what costs the most and where your budget needs attention."
              />

              <div className="mt-6 grid gap-5 xl:grid-cols-2">
                <section className="card p-5 md:p-6">
                  <h2 className="font-extrabold">Highest expense categories</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Ranked from highest to lowest spending
                  </p>
                  {monthly.categories.length ? (
                    <div className="mt-5 h-[320px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={monthly.categories.slice(0, 8)}
                          layout="vertical"
                          margin={{ left: 15, right: 15, top: 5, bottom: 5 }}
                        >
                          <CartesianGrid stroke="#edf1f6" horizontal={false} />
                          <XAxis
                            type="number"
                            tick={{ fontSize: 10, fill: '#9aa5b6' }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(v) =>
                              v >= 1000 ? `${v / 1000}k` : v
                            }
                          />
                          <YAxis
                            type="category"
                            dataKey="name"
                            width={115}
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip formatter={(v) => money(v)} />
                          <Bar dataKey="amount" radius={[0, 6, 6, 0]}>
                            {monthly.categories.slice(0, 8).map((c, i) => (
                              <Cell
                                key={c.name}
                                fill={COLORS[i % COLORS.length]}
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <Empty />
                  )}
                </section>

                <section className="card p-5 md:p-6">
                  <h2 className="font-extrabold">Budget pressure</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Categories that are using the most of their planned budget
                  </p>
                  <div className="mt-5 space-y-5">
                    {monthly.budgetData
                      .sort(
                        (a, b) =>
                          (b.budget ? b.spent / b.budget : b.spent) -
                          (a.budget ? a.spent / a.budget : a.spent)
                      )
                      .map((b) => {
                        const pct = b.budget
                          ? (b.spent / b.budget) * 100
                          : b.spent
                          ? 100
                          : 0;
                        const over = b.budget && b.spent > b.budget;
                        return (
                          <div key={b.name}>
                            <div className="mb-2 flex justify-between gap-2">
                              <span className="text-xs font-bold">
                                {b.name}
                              </span>
                              <span
                                className={`text-xs font-bold ${
                                  over ? 'text-rose-500' : 'text-slate-500'
                                }`}
                              >
                                {b.budget
                                  ? `${Math.round(pct)}% used`
                                  : 'Unbudgeted'}
                              </span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${Math.min(100, pct)}%`,
                                  background: over ? '#ef6b73' : b.color,
                                }}
                              />
                            </div>
                            <div className="mt-1.5 flex justify-between text-[10px] text-slate-400">
                              <span>{money(b.spent)} spent</span>
                              <span>
                                {b.budget
                                  ? `${money(
                                      Math.max(0, b.budget - b.spent)
                                    )} left`
                                  : `Set a budget to compare`}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </section>
              </div>

              <section className="card mt-5 p-5 md:p-6">
                <h2 className="font-extrabold">Spending insights</h2>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  {[
                    {
                      title: 'Biggest category',
                      value: monthly.categories[0]?.name || 'No data',
                      desc: monthly.categories[0]
                        ? `${money(
                            monthly.categories[0].amount
                          )} spent this month`
                        : 'Add expenses to get insights.',
                      icon: TrendingUp,
                    },
                    {
                      title: 'Over-budget categories',
                      value: String(
                        monthly.budgetData.filter(
                          (b) => b.budget && b.spent > b.budget
                        ).length
                      ),
                      desc: 'Budget categories where actual spending exceeded the plan.',
                      icon: AlertTriangle,
                    },
                    {
                      title: 'Unbudgeted spending',
                      value: money(
                        monthly.budgetData
                          .filter((b) => !b.budget)
                          .reduce((s, b) => s + b.spent, 0)
                      ),
                      desc: 'Recorded spending in categories without a planned budget.',
                      icon: WalletCards,
                    },
                  ].map((x, i) => (
                    <div key={x.title} className="rounded-2xl bg-[#f7f9fc] p-4">
                      <x.icon
                        size={18}
                        className={
                          i === 1 ? 'text-orange-500' : 'text-[#0c9c8e]'
                        }
                      />
                      <div className="mt-3 text-xs font-semibold text-slate-500">
                        {x.title}
                      </div>
                      <div className="mt-1 text-xl font-extrabold">
                        {x.value}
                      </div>
                      <div className="mt-1 text-xs leading-5 text-slate-400">
                        {x.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {page === 'Reports' && (
            <>
              <PageIntro
                eyebrow="REPORT CENTER"
                title="A clearer picture, on paper."
                text="Generate a polished PDF report or export transaction data for your records."
              />

              <div className="mt-6 grid gap-5 xl:grid-cols-[1fr_1fr]">
                <section className="card overflow-hidden">
                  <div className="bg-[#172033] p-6 text-white">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-[1.7px] text-[#41d7c6]">
                          FINORA / MONTHLY REPORT
                        </div>
                        <h2 className="display mt-3 text-2xl font-extrabold">
                          {monthLabel(month)}
                        </h2>
                        <p className="mt-1 text-sm text-slate-300">
                          Your finances, neatly summarized.
                        </p>
                      </div>
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#13b8a6] text-xl font-extrabold text-[#063c37]">
                        F
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-3">
                      <ReportMetric
                        label="Monthly income"
                        value={money(income + monthly.extraIncome)}
                        tone="teal"
                      />
                      <ReportMetric
                        label="Total expenses"
                        value={money(monthly.expenses)}
                        tone="rose"
                      />
                      <ReportMetric
                        label="Net balance"
                        value={money(monthly.remaining)}
                        tone="violet"
                      />
                      <ReportMetric
                        label="Transactions"
                        value={String(transactions.length)}
                        tone="blue"
                      />
                    </div>

                    <div className="mt-5 rounded-xl bg-[#f5f8fb] p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                        <Sparkles size={15} className="text-[#0c9c8e]" /> Report
                        includes
                      </div>
                      <ul className="mt-3 space-y-2 text-xs text-slate-500">
                        {[
                          'Monthly income, expenses and net cash flow',
                          'Category breakdown with percentage shares',
                          'Highest spending category and transaction count',
                          'Detailed transaction ledger with dates',
                          'Finora branded layout and page numbers',
                        ].map((x) => (
                          <li key={x} className="flex items-start gap-2">
                            <CheckCircle2
                              size={14}
                              className="mt-0.5 shrink-0 text-[#13b8a6]"
                            />
                            {x}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      className="btn btn-primary mt-5 w-full"
                      onClick={() =>
                        downloadPDF({
                          month: monthLabel(month),
                          income: income + monthly.extraIncome,
                          expenses: monthly.expenses,
                          incomes: income + monthly.extraIncome,
                          transactions,
                          categories: monthly.categories,
                          highest: monthly.categories[0],
                        })
                      }
                    >
                      <Download size={17} /> Download beautiful PDF report
                    </button>
                    <p className="mt-2 text-center text-[10px] text-slate-400">
                      PDF is generated locally in your browser.
                    </p>
                  </div>
                </section>

                <section className="card p-6">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                    <FileText size={22} />
                  </div>
                  <h2 className="mt-4 text-lg font-extrabold">
                    Export raw data
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Download your selected month's transactions as a CSV file.
                    Open it in Excel, Google Sheets, or any spreadsheet app.
                  </p>

                  <div className="mt-6 rounded-xl border border-slate-100 p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold">Selected period</span>
                      <span className="font-semibold text-slate-500">
                        {monthLabel(month)}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-sm">
                      <span className="font-bold">Rows to export</span>
                      <span className="font-semibold text-slate-500">
                        {transactions.length} transactions
                      </span>
                    </div>
                  </div>

                  <button
                    className="btn btn-secondary mt-5 w-full"
                    onClick={() => exportCSV(transactions, month)}
                  >
                    <Download size={17} /> Export transactions (.csv)
                  </button>

                  <div className="mt-8 border-t border-slate-100 pt-5">
                    <h3 className="text-sm font-extrabold">
                      Monthly highlights
                    </h3>
                    <div className="mt-4 space-y-3">
                      {[
                        {
                          label: 'Most expensive category',
                          value: monthly.categories[0]?.name || '—',
                        },
                        {
                          label: 'Highest category total',
                          value: money(monthly.categories[0]?.amount || 0),
                        },
                        {
                          label: 'Average expense transaction',
                          value: money(
                            monthly.ex.length
                              ? monthly.expenses / monthly.ex.length
                              : 0
                          ),
                        },
                        {
                          label: 'Savings potential',
                          value: money(Math.max(0, monthly.remaining)),
                        },
                      ].map((r) => (
                        <div
                          key={r.label}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <span className="text-slate-500">{r.label}</span>
                          <span className="text-right font-bold">
                            {r.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            </>
          )}

          {page === 'Settings' && (
            <>
              <PageIntro
                eyebrow="YOUR ACCOUNT"
                title="Make Finora yours."
                text="Manage your profile and monthly income baseline."
              />

              <div className="card mt-6 max-w-2xl p-6">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#e6faf7] text-lg font-extrabold text-[#087e74]">
                    {user.name.slice(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="font-extrabold">{user.name}</h2>
                    <p className="mt-1 text-xs text-slate-400">{user.email}</p>
                  </div>
                  <div className="ml-auto rounded-full bg-teal-50 px-3 py-1.5 text-[10px] font-bold text-teal-700">
                    Account active
                  </div>
                </div>

                <IncomeSettings income={income} onSave={saveIncome} />

                <div className="mt-6 rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <ShieldCheck size={15} className="text-teal-600" /> Privacy &
                    security
                  </div>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Your transactions are tied to your account and protected by
                    authentication. Always sign out on shared devices. This
                    starter app stores the login token in your browser's local
                    storage.
                  </p>
                </div>

                <button className="btn btn-secondary mt-5" onClick={logout}>
                  <LogOut size={16} /> Sign out
                </button>
              </div>
            </>
          )}

          <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 py-6 text-[11px] text-slate-400 sm:flex-row">
            <div>
              © {new Date().getFullYear()}{' '}
              <span className="font-bold text-slate-500">Finora</span> · Make
              every taka count.
            </div>
            <div>
              developed by{' '}
              <span className="font-bold text-slate-500">
                Jahid Hasan Shawon
              </span>
            </div>
          </footer>
        </div>
      </main>

      {modal && (
        <TransactionModal
          onClose={() => setModal(false)}
          onSave={addTransaction}
          month={month}
        />
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-[#172033] px-4 py-3 text-sm font-semibold text-white shadow-xl">
          <CheckCircle2 size={17} className="text-[#41d7c6]" />
          {toast}
        </div>
      )}
    </div>
  );
}

function PageIntro({ eyebrow, title, text, action }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="mb-2 text-[10px] font-extrabold uppercase tracking-[1.7px] text-[#0b9c8e]">
          {eyebrow}
        </div>
        <h1 className="display text-2xl font-extrabold tracking-[-1px] md:text-[28px]">
          {title}
        </h1>
        <p className="mt-2 text-sm text-slate-500">{text}</p>
      </div>
      {action}
    </div>
  );
}

function TransactionTable({ transactions, onDelete }) {
  return (
    <div className="scrollbar overflow-x-auto">
      {transactions.length ? (
        <table className="w-full min-w-[640px] text-left">
          <thead className="bg-[#fafbfd] text-[10px] font-extrabold uppercase tracking-[1px] text-slate-400">
            <tr>
              <th className="px-5 py-3 font-bold md:px-6">Transaction</th>
              <th className="px-4 py-3 font-bold">Date</th>
              <th className="px-4 py-3 font-bold">Type</th>
              <th className="px-4 py-3 text-right font-bold">Amount</th>
              <th className="px-5 py-3 md:px-6"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((t) => (
              <tr key={t._id} className="group hover:bg-slate-50/70">
                <td className="px-5 py-3.5 md:px-6">
                  <div className="flex items-center gap-3">
                    <div
                      className={`grid h-9 w-9 place-items-center rounded-xl ${
                        t.type === 'income'
                          ? 'bg-teal-50 text-teal-600'
                          : 'bg-violet-50 text-violet-600'
                      }`}
                    >
                      {t.type === 'income' ? (
                        <ArrowDownRight size={17} />
                      ) : (
                        <ArrowUpRight size={17} />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-700">
                        {t.category}
                      </div>
                      <div className="mt-1 max-w-[240px] truncate text-[10px] text-slate-400">
                        {t.description || 'No description'}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-xs text-slate-500">
                  {prettyDate(t.date)}
                </td>
                <td className="px-4 py-3.5">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      t.type === 'income'
                        ? 'bg-teal-50 text-teal-700'
                        : 'bg-violet-50 text-violet-700'
                    }`}
                  >
                    {t.type === 'income' ? 'Income' : 'Expense'}
                  </span>
                </td>
                <td
                  className={`px-4 py-3.5 text-right text-xs font-extrabold ${
                    t.type === 'income' ? 'text-teal-600' : 'text-slate-700'
                  }`}
                >
                  {t.type === 'income' ? '+' : '−'}
                  {money(t.amount)}
                </td>
                <td className="px-5 py-3.5 text-right md:px-6">
                  <button
                    onClick={() => onDelete(t._id)}
                    title="Delete transaction"
                    className="rounded-lg p-2 text-slate-300 opacity-100 transition hover:bg-rose-50 hover:text-rose-500 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <Empty
          title="No transactions for this month"
          text="Add an income or expense to start building your history."
        />
      )}
    </div>
  );
}

function TransactionModal({ onClose, onSave, month }) {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(today());
  const [custom, setCustom] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const cats =
    type === 'expense'
      ? [
          'Food',
          'Loan',
          'Savings',
          'Lunch Token',
          'House & Utilities',
          'Office Transport',
          'Breakfast',
          'Dinner',
          'Shopping',
          'Health',
          'Entertainment',
          'Education',
          'Travel',
          'Bills',
          'Other',
        ]
      : [
          'Salary',
          'Freelance',
          'Business',
          'Investment',
          'Gift',
          'Refund',
          'Other',
        ];

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSave({
        type,
        amount: Number(amount),
        category: category.trim(),
        description,
        date,
      });
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#111827]/40 p-0 backdrop-blur-[3px] sm:items-center sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[95vh] w-full max-w-[480px] overflow-y-auto rounded-t-[24px] bg-white p-6 shadow-2xl sm:rounded-[24px]">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-[1.5px] text-[#0c9c8e]">
              NEW RECORD
            </div>
            <h2 className="display mt-1 text-xl font-extrabold">
              Add transaction
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Keep your money picture up to date.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl bg-slate-50 p-2 text-slate-500"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setType('expense');
                setCategory('Food');
              }}
              className={`rounded-lg py-2.5 text-sm font-bold ${
                type === 'expense'
                  ? 'bg-white text-violet-700 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              <ArrowUpRight size={15} className="mr-1 inline" /> Expense
            </button>
            <button
              type="button"
              onClick={() => {
                setType('income');
                setCategory('Salary');
              }}
              className={`rounded-lg py-2.5 text-sm font-bold ${
                type === 'income'
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              <ArrowDownRight size={15} className="mr-1 inline" /> Income
            </button>
          </div>

          <div>
            <label className="label">Amount (BDT) *</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-sm font-bold text-slate-400">
                ৳
              </span>
              <input
                autoFocus
                required
                min="0.01"
                step="0.01"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="field pl-9 !py-3 text-lg font-bold"
                placeholder="0.00"
              />
            </div>
          </div>

          <div>
            <label className="label">Category *</label>
            <div className="flex gap-2">
              <select
                className="field flex-1"
                value={custom ? '__custom' : category}
                onChange={(e) => {
                  if (e.target.value === '__custom') {
                    setCustom(true);
                    setCategory('');
                  } else {
                    setCustom(false);
                    setCategory(e.target.value);
                  }
                }}
              >
                {cats.map((c) => (
                  <option key={c}>{c}</option>
                ))}
                <option value="__custom">+ Custom category</option>
              </select>
              {custom && (
                <input
                  className="field flex-1"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Category name"
                />
              )}
            </div>
          </div>

          <div>
            <label className="label">Date *</label>
            <input
              className="field"
              required
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div>
            <label className="label">
              Description{' '}
              <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              className="field"
              maxLength="180"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What was this transaction for?"
            />
          </div>

          {error && (
            <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-600">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              className="btn btn-secondary flex-1"
              onClick={onClose}
            >
              Cancel
            </button>
            <button disabled={saving} className="btn btn-primary flex-1">
              {saving ? 'Saving…' : 'Save transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ReportMetric({ label, value, tone }) {
  const colors = {
    teal: 'text-teal-700 bg-teal-50',
    rose: 'text-rose-600 bg-rose-50',
    violet: 'text-violet-700 bg-violet-50',
    blue: 'text-blue-700 bg-blue-50',
  };

  return (
    <div className="rounded-xl border border-slate-100 p-4">
      <div className="text-[11px] font-semibold text-slate-400">{label}</div>
      <div
        className={`mt-2 inline-block rounded-lg px-2 py-1 text-lg font-extrabold ${colors[tone]}`}
      >
        {value}
      </div>
    </div>
  );
}

function IncomeSettings({ income, onSave }) {
  const [value, setValue] = useState(String(income));

  useEffect(() => setValue(String(income)), [income]);

  return (
    <form
      className="mt-6"
      onSubmit={(e) => {
        e.preventDefault();
        onSave(value);
      }}
    >
      <label className="label">Monthly base income (BDT)</label>
      <p className="mb-3 text-xs text-slate-400">
        Used to calculate your available balance and savings potential.
      </p>
      <div className="flex gap-3">
        <div className="relative flex-1">
          <span className="absolute left-3.5 top-3 text-sm font-bold text-slate-400">
            ৳
          </span>
          <input
            className="field pl-9"
            type="number"
            min="0"
            required
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
        <button className="btn btn-primary">Save income</button>
      </div>
    </form>
  );
}

function SavingsPerMonth({ data }) {
  const total = data.reduce((s, r) => s + r.amount, 0);

  return (
    <section className="card mt-5 overflow-hidden">
      <div className="flex items-center justify-between p-5 md:px-6">
        <div>
          <h2 className="text-base font-extrabold">Savings per month</h2>
          <p className="mt-1 text-xs text-slate-400">
            Transactions categorised as "Savings", grouped by month
          </p>
        </div>
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-teal-50 text-teal-600">
          <PiggyBank size={17} />
        </div>
      </div>

      {data.length ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#fafbfd] text-[10px] font-extrabold uppercase tracking-[1px] text-slate-400">
              <tr>
                <th className="px-5 py-3 font-bold md:px-6">Month</th>
                <th className="px-5 py-3 text-right font-bold md:px-6">
                  Saved
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.map((row) => (
                <tr key={row.month} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 text-sm font-bold text-slate-700 md:px-6">
                    {monthLabel(row.month)}
                  </td>
                  <td className="px-5 py-3.5 text-right text-sm font-extrabold text-teal-600 md:px-6">
                    +{money(row.amount)}
                  </td>
                </tr>
              ))}
              <tr className="bg-teal-50/50">
                <td className="px-5 py-3.5 text-sm font-extrabold text-slate-700 md:px-6">
                  Total
                </td>
                <td className="px-5 py-3.5 text-right text-sm font-extrabold text-teal-700 md:px-6">
                  +{money(total)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="pb-8">
          <Empty
            title="No savings recorded yet"
            text={`Add a transaction with category "${SAVINGS_CATEGORY}" to start tracking your savings.`}
          />
        </div>
      )}
    </section>
  );
}

function exportCSV(transactions, month) {
  const rows = [
    ['Date', 'Type', 'Category', 'Description', 'Amount (BDT)'],
    ...transactions.map((t) => [
      new Date(t.date).toLocaleDateString('en-CA'),
      t.type,
      t.category,
      t.description || '',
      t.amount,
    ]),
  ];

  const csv = rows
    .map((row) =>
      row.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(',')
    )
    .join('\r\n');

  const blob = new Blob(['\ufeff' + csv], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Finora-transactions-${month}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default App;