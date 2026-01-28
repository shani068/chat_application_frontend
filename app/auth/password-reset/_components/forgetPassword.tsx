"use client"

import { useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Mail, MessageCircle, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Card, CardContent } from "@/components/ui/card"

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email address is required" })
    .email({ message: "Please enter a valid email address" }),
})

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>

export function ForgotPasswordForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  })

  async function onSubmit(data: ForgotPasswordFormValues) {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    console.log("Password reset email sent to:", data.email)
    setIsLoading(false)
    setIsSubmitted(true)
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-linear-to-br from-background to-muted p-4 sm:p-6">
      <div className="w-full max-w-md">
        {/* Brand Logo */}
        <div className="mb-8 flex justify-center">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <MessageCircle className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">ChatApp</span>
          </div>
        </div>

        <Card className="border-border bg-card shadow-sm">
          <CardContent className="flex flex-col gap-8 p-6 sm:p-8">
            {!isSubmitted ? (
              <>
                {/* Page Heading */}
                <div className="flex flex-col gap-2 text-center">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    Forgot Your Password?
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Enter your email address, and we will send you a link to reset your password.
                  </p>
                </div>

                {/* Form */}
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-medium text-foreground">Email Address</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                              <Input placeholder="Enter your email" className="h-12 pl-10 text-base" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="h-12 w-full text-base font-bold" disabled={isLoading}>
                      {isLoading ? "Sending..." : "Send Reset Link"}
                    </Button>
                  </form>
                </Form>

                {/* Back to Login Link */}
                <Link
                  href="/login"
                  className="text-center text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  Back to Login
                </Link>
              </>
            ) : (
              /* Success State */
              <div className="flex flex-col items-center gap-4 text-center py-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-foreground">Check Your Email</h2>
                <p className="text-sm text-muted-foreground">
                  We have sent a password reset link to{" "}
                  <span className="font-medium text-foreground">{form.getValues("email")}</span>
                </p>
                <Link
                  href="/auth/login"
                  className="mt-4 text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  Back to Login
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
