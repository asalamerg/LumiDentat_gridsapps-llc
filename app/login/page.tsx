"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff, ArrowRight, Phone, Shield, Calendar, Gift } from "lucide-react"

const benefits = [
  { icon: Calendar, title: "Manage Appointments", description: "View and reschedule your upcoming visits" },
  { icon: Shield, title: "Medical Records", description: "Access your treatment history securely" },
  { icon: Gift, title: "Reward Points", description: "Track and redeem your loyalty points" },
]

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loginData, setLoginData] = useState({ phone: "", password: "", remember: false })
  const [signupData, setSignupData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/patient")
  }

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/patient")
  }

  return (
    <div className="flex min-h-screen">
      {/* Left Side - Branding */}
      <div className="hidden flex-1 bg-gradient-to-br from-[#0D5C9F] via-[#17324D] to-[#0D5C9F] lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <svg className="h-7 w-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.5 2 5.5 5 5.5 8.5c0 2.5 1.5 4.5 3.5 5.5v6.5c0 .8.7 1.5 1.5 1.5h3c.8 0 1.5-.7 1.5-1.5V14c2-1 3.5-3 3.5-5.5C18.5 5 15.5 2 12 2z"/>
              </svg>
            </div>
            <div>
              <span className="text-2xl font-bold text-white">LumiDental</span>
              <span className="block text-sm text-white/60">Premium Dental Care</span>
            </div>
          </Link>
        </div>

        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Welcome to Your<br />Patient Portal
            </h1>
            <p className="mt-4 text-lg text-white/70">
              Access your appointments, medical records, and rewards all in one place.
            </p>
          </div>

          <div className="space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
                  <benefit.icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{benefit.title}</h3>
                  <p className="text-sm text-white/60">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-white/50">
          &copy; {new Date().getFullYear()} LumiDental. All rights reserved.
        </p>
      </div>

      {/* Right Side - Form */}
      <div className="flex flex-1 flex-col bg-[#F7F9FC]">
        {/* Mobile Header */}
        <header className="border-b border-border bg-white p-4 lg:hidden">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[#3A88C9]">
                <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.5 2 5.5 5 5.5 8.5c0 2.5 1.5 4.5 3.5 5.5v6.5c0 .8.7 1.5 1.5 1.5h3c.8 0 1.5-.7 1.5-1.5V14c2-1 3.5-3 3.5-5.5C18.5 5 15.5 2 12 2z"/>
                </svg>
              </div>
              <span className="text-lg font-bold text-[#17324D]">LumiDental</span>
            </Link>
            <Link href="/" className="text-sm text-[#607388] hover:text-[#17324D]">
              Back to Home
            </Link>
          </div>
        </header>

        {/* Form Container */}
        <main className="flex flex-1 items-center justify-center p-6">
          <div className="w-full max-w-md">
            <div className="mb-8 text-center lg:text-left">
              <h2 className="text-2xl font-bold text-[#17324D]">Patient Portal</h2>
              <p className="mt-2 text-[#607388]">
                Sign in to access your account
              </p>
            </div>

            <Card className="border-0 shadow-xl shadow-primary/5">
              <Tabs defaultValue="login">
                <div className="border-b border-border p-1.5">
                  <TabsList className="grid w-full grid-cols-2 bg-[#F7F9FC]">
                    <TabsTrigger 
                      value="login"
                      className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                    >
                      Login
                    </TabsTrigger>
                    <TabsTrigger 
                      value="signup"
                      className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                    >
                      Sign Up
                    </TabsTrigger>
                  </TabsList>
                </div>

                <CardContent className="p-6">
                  {/* Login Tab */}
                  <TabsContent value="login" className="mt-0">
                    <form onSubmit={handleLogin} className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="login-phone" className="text-[#17324D]">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#607388]" />
                          <Input
                            id="login-phone"
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            className="border-border bg-[#F7F9FC]/50 pl-10 focus:border-primary focus:bg-white"
                            value={loginData.phone}
                            onChange={(e) => setLoginData({ ...loginData, phone: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="login-password" className="text-[#17324D]">Password</Label>
                          <Link href="/forgot-password" className="text-xs text-primary hover:underline">
                            Forgot password?
                          </Link>
                        </div>
                        <div className="relative">
                          <Input
                            id="login-password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            className="border-border bg-[#F7F9FC]/50 pr-10 focus:border-primary focus:bg-white"
                            value={loginData.password}
                            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                            required
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full px-3 text-[#607388] hover:text-[#17324D]"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="remember"
                          checked={loginData.remember}
                          onCheckedChange={(checked) =>
                            setLoginData({ ...loginData, remember: checked as boolean })
                          }
                        />
                        <Label htmlFor="remember" className="text-sm text-[#607388]">
                          Remember me
                        </Label>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-primary py-5 font-semibold shadow-lg shadow-primary/20 hover:bg-primary/90"
                      >
                        Sign In
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </TabsContent>

                  {/* Signup Tab */}
                  <TabsContent value="signup" className="mt-0">
                    <form onSubmit={handleSignup} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName" className="text-[#17324D]">First Name</Label>
                          <Input
                            id="firstName"
                            placeholder="John"
                            className="border-border bg-[#F7F9FC]/50 focus:border-primary focus:bg-white"
                            value={signupData.firstName}
                            onChange={(e) => setSignupData({ ...signupData, firstName: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName" className="text-[#17324D]">Last Name</Label>
                          <Input
                            id="lastName"
                            placeholder="Doe"
                            className="border-border bg-[#F7F9FC]/50 focus:border-primary focus:bg-white"
                            value={signupData.lastName}
                            onChange={(e) => setSignupData({ ...signupData, lastName: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="signup-phone" className="text-[#17324D]">Phone Number</Label>
                        <Input
                          id="signup-phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          className="border-border bg-[#F7F9FC]/50 focus:border-primary focus:bg-white"
                          value={signupData.phone}
                          onChange={(e) => setSignupData({ ...signupData, phone: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="signup-email" className="text-[#17324D]">Email (Optional)</Label>
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="john@example.com"
                          className="border-border bg-[#F7F9FC]/50 focus:border-primary focus:bg-white"
                          value={signupData.email}
                          onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="signup-password" className="text-[#17324D]">Password</Label>
                        <Input
                          id="signup-password"
                          type="password"
                          placeholder="Create a password"
                          className="border-border bg-[#F7F9FC]/50 focus:border-primary focus:bg-white"
                          value={signupData.password}
                          onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                          required
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-primary py-5 font-semibold shadow-lg shadow-primary/20 hover:bg-primary/90"
                      >
                        Create Account
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>

                      <p className="text-center text-xs text-[#607388]">
                        By signing up, you agree to our{" "}
                        <Link href="/terms" className="text-primary hover:underline">Terms</Link>
                        {" "}and{" "}
                        <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                      </p>
                    </form>
                  </TabsContent>
                </CardContent>
              </Tabs>
            </Card>

            <div className="mt-6 text-center">
              <p className="text-sm text-[#607388]">
                Are you a doctor or staff member?{" "}
                <Link href="/doctor" className="font-medium text-primary hover:underline">
                  Staff Login
                </Link>
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
