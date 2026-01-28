import { VerificationForm } from "./_components/verificationCode";

export default function VerificationPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#f5f7f8] dark:bg-[#0f1923] overflow-x-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_hsla(217,100%,95%,0.5),_transparent_40%)] dark:bg-[radial-gradient(circle_at_top_left,_hsla(217,100%,15%,0.3),_transparent_40%)]" />

      <div className="flex h-full min-h-screen grow flex-col relative z-10">
        <div className="flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-8">
          <div className="flex w-full max-w-md flex-col items-center gap-8">
            <VerificationForm />
          </div>
        </div>
      </div>
    </div>
  )
}
