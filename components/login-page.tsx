"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogIn, UserPlus, Kanban } from "lucide-react";
import axios from "axios";

export default function LoginPage({ onLoginSuccess }: { onLoginSuccess: (token: string, username: string) => void }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAuth = async (type: "login" | "signup", e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const form = e.currentTarget.closest('form') as HTMLFormElement;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      if (type === "login") {
        const response = await axios.post('http://localhost:8080/api/auth/login', { username: data.email, password: data.password });
        onLoginSuccess(response.data.token, response.data.username);
      } else {
        const response = await axios.post('http://localhost:8080/api/auth/signup', data);
        alert("Registration successful! Please login.");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-slate-200">
            <Kanban className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Kanban Flow</h1>
          <p className="text-slate-500">Manage your projects with ease</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-12">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Register</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card className="border-slate-200 shadow-lg">
              <form>
                <CardHeader>
                  <CardTitle>Welcome Back</CardTitle>
                  <CardDescription>Enter your credentials to access your board</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="john@example.com" required />
                  </div>
                  <div className="space-y-2 pb-4">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" name="password" type="password" required />
                  </div>
                  {error && <p className="text-sm text-rose-500 font-medium">{error}</p>}
                </CardContent>
                <CardFooter>
                  <Button onClick={(e) => handleAuth("login", e)} className="w-full bg-slate-900 hover:bg-slate-800" disabled={isLoading}>
                    {isLoading ? "Signing in..." : "Sign In"}
                    <LogIn className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>

          <TabsContent value="signup">
            <Card className="border-slate-200 shadow-lg">
              <form>
                <CardHeader>
                  <CardTitle>Create Account</CardTitle>
                  <CardDescription>Join us to start organizing your tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="reg-username">Username</Label>
                    <Input id="reg-username" name="username" placeholder="johndoe" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="john@example.com" required />
                  </div>
                  <div className="space-y-2 pb-4">
                    <Label htmlFor="reg-password">Password</Label>
                    <Input id="reg-password" name="password" type="password" required />
                  </div>
                  {error && <p className="text-sm text-rose-500 font-medium">{error}</p>}
                </CardContent>
                <CardFooter>
                  <Button onClick={(e) => handleAuth("signup", e)} className="w-full bg-slate-900 hover:bg-slate-800" disabled={isLoading}>
                    {isLoading ? "Creating account..." : "Register"}
                    <UserPlus className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
