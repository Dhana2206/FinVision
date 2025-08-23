'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm mx-4">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Sign Up</CardTitle>
          <CardDescription>
            Create an account to start managing your finances.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSignup}>
          {isClient && (
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Max Robinson" required />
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
                Create an account
              </Button>
            </CardContent>
          )}
        </form>
        <CardFooter className="flex-col items-center gap-2 text-sm">
            <p>
                Already have an account?{' '}
                <Link href="/login" className="underline hover:text-primary">
                Sign in
                </Link>
            </p>
             <p className="px-4 text-center text-muted-foreground">
                By clicking continue, you agree to our{" "}
                <Link
                href="#"
                className="underline underline-offset-4 hover:text-primary"
                >
                Terms of Service
                </Link>
                .
            </p>
        </CardFooter>
      </Card>
    </div>
  )
}
