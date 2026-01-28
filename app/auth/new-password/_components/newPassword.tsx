"use client"

import { useState, useMemo } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"

const passwordSchema = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(/[!@#$%^&*(),.?":{}|<>]/, "Password must contain at least one symbol"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

type PasswordFormValues = z.infer<typeof passwordSchema>

export function NewPasswordForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
    mode: "onChange",
  })

  const password = form.watch("newPassword")

  // Calculate password strength
  const passwordStrength = useMemo(() => {
    if (!password) return 0
    let strength = 0
    if (password.length >= 8) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++
    return strength
  }, [password])

  const getStrengthColor = (index: number) => {
    if (index < passwordStrength) {
      if (passwordStrength <= 1) return "bg-red-400"
      if (passwordStrength <= 2) return "bg-yellow-400"
      if (passwordStrength <= 3) return "bg-yellow-400"
      return "bg-green-400"
    }
    return "bg-gray-200 dark:bg-gray-700"
  }

  async function onSubmit(data: PasswordFormValues) {
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log("Password updated:", data)
    setIsSubmitting(false)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5 pt-2">
        {/* New Password Field */}
        <FormField
          control={form.control}
          name="newPassword"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="pb-2 text-sm font-medium text-[#111827] dark:text-[#F9FAFB]">
                New Password
              </FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Enter your new password"
                  className="h-auto w-full rounded-lg border-0 bg-gray-50 p-3 text-base text-[#111827] placeholder:text-[#6B7280] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 dark:focus:border-[#3B82F6]"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-xs text-red-500" />
            </FormItem>
          )}
        />

        {/* Password Strength Indicator */}
        <div className="flex flex-col gap-2">
          <div className="flex h-1.5 w-full gap-1.5 overflow-hidden rounded-full">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className={`h-full flex-1 rounded-full transition-colors ${getStrengthColor(index)}`} />
            ))}
          </div>
          <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
            Password must contain 8+ characters, one uppercase, one number, and one symbol.
          </p>
        </div>

        {/* Confirm Password Field */}
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="pb-2 text-sm font-medium text-[#111827] dark:text-[#F9FAFB]">
                Confirm New Password
              </FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Confirm your new password"
                  className="h-auto w-full rounded-lg border-0 bg-gray-50 p-3 text-base text-[#111827] placeholder:text-[#6B7280] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 dark:focus:border-[#3B82F6]"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-xs text-red-500" />
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-[#3B82F6] py-3 text-base font-semibold text-white transition-colors hover:bg-[#3B82F6]/90 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
        >
          {isSubmitting ? "Updating..." : "Update Password"}
        </Button>
      </form>
    </Form>
  )
}
