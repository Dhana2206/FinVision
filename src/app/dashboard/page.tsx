'use client';

import {
  Activity,
  ArrowUpRight,
  CircleDollarSign,
  CreditCard,
  DollarSign,
  Users,
} from "lucide-react"
import Link from "next/link"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Pie, PieChart, Cell, Legend } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { MOCK_EXPENSES } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

const totalExpenses = MOCK_EXPENSES.reduce((sum, expense) => sum + expense.amount, 0)
const totalIncome = 5000; // Mock income

const expensesByCategory = MOCK_EXPENSES.reduce((acc, expense) => {
  if (!acc[expense.category]) {
    acc[expense.category] = 0;
  }
  acc[expense.category] += expense.amount;
  return acc;
}, {} as Record<string, number>);

const categoryChartData = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }));

const COLORS = {
  'Food': "hsl(var(--chart-1))",
  'Shopping': "hsl(var(--chart-2))",
  'Travel': "hsl(var(--chart-3))",
  'Bills': "hsl(var(--chart-4))",
  'Other': "hsl(var(--chart-5))"
};

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index, name }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  const labelRadius = outerRadius + 20;
  const lx = cx + labelRadius * Math.cos(-midAngle * RADIAN);
  const ly = cy + labelRadius * Math.sin(-midAngle * RADIAN);


  return (
    <>
    <text x={lx} y={ly} fill="currentColor" textAnchor={lx > cx ? 'start' : 'end'} dominantBaseline="central">
      {`${name} ${(percent * 100).toFixed(0)}%`}
    </text>
    </>
  );
};


const recentTransactions = MOCK_EXPENSES.sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 5);

export default function Dashboard() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Income
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalIncome)}</div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Expenses
            </CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalExpenses)}</div>
            <p className="text-xs text-muted-foreground">
              +18.3% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Balance</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalIncome - totalExpenses >= 0 ? 'text-primary' : 'text-destructive'}`}>
                {formatCurrency(totalIncome - totalExpenses)}
            </div>
            <p className="text-xs text-muted-foreground">
              +19% from last month
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Category</CardTitle>
            <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Shopping</div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(expensesByCategory['Shopping'] || 0)} spent
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>
              You have {MOCK_EXPENSES.length} transactions this month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map((expense) => (
                  <TableRow key={expense.id}>
                    <TableCell>
                      <div className="font-medium">{expense.category}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        {expense.notes}
                      </div>
                    </TableCell>
                    <TableCell>
                        <Badge variant="outline">{expense.paymentMethod}</Badge>
                    </TableCell>
                    <TableCell className="text-right">{formatCurrency(expense.amount)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
             <div className="mt-4 text-center">
                <Button asChild size="sm" className="w-full sm:w-auto">
                    <Link href="/dashboard/expenses">View All Transactions</Link>
                </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 auto-rows-max">
            <Card>
            <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center items-center">
                <ResponsiveContainer width="100%" height={400}>
                <PieChart width={500} height={400}>
                    <Pie 
                      data={categoryChartData} 
                      dataKey="value" 
                      nameKey="name" 
                      cx="50%" 
                      cy="50%" 
                      outerRadius={120} 
                      labelLine={true} 
                      label={renderCustomizedLabel}
                    >
                        {categoryChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                        ))}
                    </Pie>
                    <Legend />
                </PieChart>
                </ResponsiveContainer>
            </CardContent>
            </Card>
             <Card>
            <CardHeader>
                <CardTitle>Spending Trend</CardTitle>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                <BarChart data={categoryChartData}>
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {categoryChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                      ))}
                    </Bar>
                </BarChart>
                </ResponsiveContainer>
            </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
