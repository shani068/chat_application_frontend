"use client"

import type React from "react"

import { useRef, useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"

// Zod schema for 6-digit verification code
const verificationSchema = z.object({
  code: z
    .string()
    .length(6, "Please enter all 6 digits")
    .regex(/^\d{6}$/, "Code must contain only numbers"),
})

type VerificationFormValues = z.infer<typeof verificationSchema>

export function VerificationForm() {
  const [codeValues, setCodeValues] = useState<string[]>(Array(6).fill(""))
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const form = useForm<VerificationFormValues>({
    resolver: zodResolver(verificationSchema),
    defaultValues: {
      code: "",
    },
  })

  const updateFormCode = (newValues: string[]) => {
    const code = newValues.join("")
    form.setValue("code", code, { shouldValidate: code.length === 6 })
  }

  const handleInputChange = (index: number, value: string) => {
    // Only allow single digit
    if (!/^\d?$/.test(value)) return

    const newValues = [...codeValues]
    newValues[index] = value
    setCodeValues(newValues)
    updateFormCode(newValues)

    // Move to next input if value entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !codeValues[index] && index > 0) {
      // Move to previous input and clear it
      const newValues = [...codeValues]
      newValues[index - 1] = ""
      setCodeValues(newValues)
      updateFormCode(newValues)
      inputRefs.current[index - 1]?.focus()
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus()
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData("text").slice(0, 6)
    if (!/^\d+$/.test(pastedData)) return

    const newValues = [...codeValues]
    for (let i = 0; i < pastedData.length; i++) {
      newValues[i] = pastedData[i]
    }
    setCodeValues(newValues)
    updateFormCode(newValues)

    // Focus the next empty input or the last one
    const nextEmptyIndex = newValues.findIndex((v) => !v)
    const focusIndex = nextEmptyIndex === -1 ? 5 : nextEmptyIndex
    inputRefs.current[focusIndex]?.focus()
  }

  const onSubmit = (data: VerificationFormValues) => {
    console.log("Verification code submitted:", data.code)
    // Handle verification logic here
  }

  return (
    <Card className="w-full border-0 bg-white dark:bg-[#1C1C1E] shadow-sm rounded-xl">
      <CardContent className="flex flex-col gap-6 p-6 sm:p-8">
        {/* Logo and Header */}
        <div className="flex flex-col items-center text-center gap-4">
          <div className="flex items-center justify-center gap-2 text-[#007fff]">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path
                clipRule="evenodd"
                d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z"
                fill="currentColor"
                fillRule="evenodd"
              />
            </svg>
            <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em] text-[#1A1A1A] dark:text-[#F2F2F7]">
              ChatApp
            </h2>
          </div>
          <h1 className="text-[#1A1A1A] dark:text-[#F2F2F7] tracking-tight text-[28px] font-bold leading-tight">
            Enter Verification Code
          </h1>
          <p className="text-[#6B7280] dark:text-[#8E8E93] text-base font-normal leading-normal">
            We've sent a 6-digit code to your email address.
          </p>
        </div>

        {/* Code Input Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="code"
              render={() => (
                <FormItem>
                  <FormControl>
                    <div className="flex justify-center py-3">
                      <div className="flex gap-2 sm:gap-4" onPaste={handlePaste}>
                        {Array.from({ length: 6 }).map((_, index) => (
                          <Input
                            key={index}
                            ref={(el) => {
                              inputRefs.current[index] = el
                            }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            autoFocus={index === 0}
                            value={codeValues[index]}
                            onChange={(e) => handleInputChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            className="h-14 w-12 text-center text-lg sm:text-2xl font-semibold border-0 border-b-2 border-[#dae0e7] dark:border-gray-600 bg-transparent text-[#1A1A1A] dark:text-[#F2F2F7] rounded-none focus:border-b-[#007fff] focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 transition-all duration-200 hover:scale-105 focus:scale-105"
                          />
                        ))}
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage className="text-center" />
                </FormItem>
              )}
            />

            {/* Actions */}
            <div className="flex w-full flex-col items-center gap-4 pt-4">
              <Button
                type="submit"
                className="w-full h-12 px-6 bg-[#007fff] hover:bg-[#007fff]/90 text-white text-base font-bold leading-normal tracking-[0.015em] rounded-lg focus:ring-2 focus:ring-[#007fff]/50 focus:ring-offset-2 dark:focus:ring-offset-[#0f1923]"
              >
                Verify Account
              </Button>
              <p className="text-sm text-[#6B7280] dark:text-[#8E8E93]">
                Didn't get a code?{" "}
                <Link href="#" className="font-semibold text-[#007fff] hover:underline">
                  Resend
                </Link>
              </p>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
