'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Icons } from '@/components/icons'
import { useState, useEffect } from 'react'

export default function SignupPage() {
  const router = useRouter()
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock signup logic, redirects to dashboard
    router.push('/dashboard')
  }

  if (!isClient) {
    return null; // or a loading skeleton
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm mx-4">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Create an account</CardTitle>
          <CardDescription>
            Enter your information to get started.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSignup}>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="John Doe" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full mt-2">
              Sign Up
            </Button>
            <div className="relative my-2">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>
            <Button variant="outline" className="w-full" type="button" onClick={() => router.push('/dashboard')}>
                <Icons.google className="mr-2 h-4 w-4" />
                Sign up with Google
            </Button>
          </CardContent>
        </form>
        <CardFooter className="flex-col items-center gap-2 text-sm">
            <p>
                Already have an account?{' '}
                <Link href="/login" className="underline hover:text-primary">
                Login
                </Link>
            </p>
        </CardFooter>
      </Card>
    </div>
  )
}
