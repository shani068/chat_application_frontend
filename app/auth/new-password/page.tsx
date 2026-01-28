import { NewPasswordForm } from "./_components/newPassword"

export default function NewPasswordPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#F9FAFB] bg-linear-to-b from-[#F9FAFB] to-[#F3F4F6] p-4 dark:bg-[#0D1117] dark:from-[#111827] dark:to-[#0D1117]">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg dark:bg-[#1F2937] sm:p-8">
        <div className="flex flex-col items-center space-y-6">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2">
            <svg
              className="h-8 w-8 text-[#3B82F6]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">ChatApp</p>
          </div>

          {/* Header */}
          <div className="w-full text-center">
            <p className="text-2xl font-black leading-tight tracking-tight text-[#111827] dark:text-[#F9FAFB]">
              Create New Password
            </p>
            <p className="mt-2 text-sm text-[#6B7280] dark:text-[#9CA3AF]">
              Your new password must be different from previous passwords.
            </p>
          </div>

          {/* Form */}
          <NewPasswordForm />
        </div>
      </div>

      {/* Support Link */}
      {/* <Link
        href="#"
        className="mt-6 text-sm text-[#6B7280] hover:text-[#3B82F6] dark:text-[#9CA3AF] dark:hover:text-[#3B82F6]"
      >
        Need help? Contact Support
      </Link> */}
    </div>
  )
}
