"use client"

import { useState, useEffect, useRef, ChangeEvent } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { authClient } from "@/lib/auth-client"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { Button } from "./ui/button"
import { useApiMutation } from "@/hooks/useApi"

const profileFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50, "Name must be less than 50 characters"),
  username: z.string().min(3, "Username must be at least 3 characters").max(30, "Username must be less than 30 characters").regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
  email: z.string().email("Please enter a valid email address"),
  location: z.string().max(100, "Location must be less than 100 characters").optional(),
  bio: z.string().max(500, "Bio must be less than 500 characters").optional(),
})

type ProfileFormValues = z.infer<typeof profileFormSchema>

interface UserProfileModalProps {
  isOpen: boolean
  onClose: () => void
}

interface imageUploadResponse {
  statusCode: number;
  message: string;
  data: {
    url: string;
  }
}

export function UserProfileModal({ isOpen, onClose }: UserProfileModalProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [image, setImage] = useState<File | string | null>(null)
  const { data: session } = authClient.useSession()
  const { mutate: uploadImageApi, isPending: isImageUploading } = useApiMutation({
    method: "POST",
    endpoint: "/upload/single",
    config: {
      onSuccess: (response: imageUploadResponse) => {
        if (response.data.url) {
          setImage(response.data.url);
        }
        toast.success("Profile picture updated successfully!")
      },

      onError: (err) => {
        toast.error("Error occur while uploading the picture");
        console.log("Error occur while uploading the picture", err);
      }
    }
  });

  console.log("session user info", session);

  const fileInputRef = useRef<HTMLInputElement>(null)

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: "",
      email: "",
      bio: "Creative mind and cat lover. Designing beautiful and intuitive user experiences.",
      location: "Enter your location",
      username: "johndoe",
    },
  })

  // Update form values when session data is loaded
  useEffect(() => {
    if (session?.user) {
      form.reset({
        name: session.user.name || "",
        email: session.user.email || "",
        bio: session.user.bio || "Creative mind and cat lover. Designing beautiful and intuitive user experiences.",
        location: session.user.location || "Enter your location",
        username: session.user.username || "johndoe",
      })
    }
  }, [session, form])

  const handleEditPicture = () => {
    fileInputRef.current?.click();
  }

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // console.log("Selected file:", file);
    if(file) {
      setImage(file);
      
      await uploadImageApi({
        files: file,
        fileFieldName: "image"
      })
    }
  }

  // console.log("upload image", image);

  const handleSave = async (values: ProfileFormValues) => {
    console.log(values)
    if(!image) {
      toast.error("Please upload a profile picture.");
      return;
    }
    // Exclude email from API request
    const { email, ...dataToUpdate } = values;
    await authClient.updateUser({...dataToUpdate, image: typeof image === 'string' ? image : null}, {
      onSuccess: () => {
        toast.success("Profile updated successfully!")
      },
      onError: (err) => {
        toast.error(`Error updating profile: ${err.error.message}`)
      }
    })

    setIsEditing(false)
  }

  const handleCancel = () => {
    form.reset()
    setIsEditing(false)
  }

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 px-4">
        <div className="max-h-[90vh] overflow-y-auto rounded-xl border border-light-border bg-light-panel-bg shadow-2xl dark:border-dark-border dark:bg-dark-panel-bg custom-scrollbar">
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-light-border bg-light-panel-bg px-6 py-4 dark:border-dark-border dark:bg-dark-panel-bg">
            <h2 className="text-xl font-semibold text-light-text-primary dark:text-dark-text-primary">
              Profile Settings
            </h2>
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-light-border/60 dark:hover:bg-dark-border/60"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Profile Picture Section */}
            <div className="mb-8 flex flex-col items-center sm:flex-row sm:items-start sm:gap-6">
              <div className="relative mb-4 sm:mb-0">
                <div
                  className="h-24 w-24 rounded-full bg-cover bg-center ring-4 ring-light-border dark:ring-dark-border sm:h-28 sm:w-28"
                  style={{
                    backgroundImage:
                      image 
                        ? `url(${typeof image === 'string' ? image : URL.createObjectURL(image)})` 
                        : "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC8YlrCiS1WRJBjTzVK9Ik3L0hpvd7fF7VayrEPhC6uhA_jXvRJ637F3PYfaLcu6sOxrpTijkcnBrcxZeYIdvdRoRdX7a4Fi8JHfPju0Hi7hR1L_KiGm3K9kofbxyoMdDyZWTUJAZPAyaHV13ivb6k1stOLhwnBEMeOAagKFirfVI_OKAVZsjE7f34I2hqDmc1_vGVVizkiiHVwNA7qzcCMr6npfE4M01zxS90GeLAS8ulOUIaYUrUNnHsII6swwQ1wnglohgjvlsnW')",
                  }}
                />
                {/* Loading Overlay with Skeleton Effect */}
                {isImageUploading && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-sm">
                    <div className="flex flex-col items-center gap-2">
                      <div className="h-8 w-8 animate-spin rounded-full border-4 border-white/30 border-t-white"></div>
                      <span className="text-xs font-medium text-white">Uploading...</span>
                    </div>
                  </div>
                )}
                <Button
                  className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-chat-accent text-white shadow-lg hover:bg-chat-accent/90 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={handleEditPicture}
                  disabled={isImageUploading}
                >
                  <span className="material-symbols-outlined text-sm">edit</span>
                </Button>
                <Input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/jpeg,image/png" hidden  />
              </div>
                {/* <span>Upload images format (jpg, png)</span> */}
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-2xl font-bold text-light-text-primary dark:text-dark-text-primary">
                  {form.watch("name")}
                </h3>
                <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                  @{form.watch("username")}
                </p>
                <p className="mt-2 text-sm text-light-text-secondary dark:text-dark-text-secondary">
                  {form.watch("email")}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mb-6 flex gap-3">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 rounded-lg bg-chat-accent px-4 py-2 text-sm font-medium text-white hover:bg-chat-accent/90"
                >
                  <span className="material-symbols-outlined text-lg">edit</span>
                  Edit Profile
                </button>
              ) : (
                <>
                  <button
                    onClick={form.handleSubmit(handleSave)}
                    className="flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-medium text-white hover:bg-green-600"
                  >
                    <span className="material-symbols-outlined text-lg">check</span>
                    {
                      form.formState.isSubmitting ? "Saving..." : "Save Changes"
                    }
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 rounded-lg bg-light-border px-4 py-2 text-sm font-medium text-light-text-primary hover:bg-light-border/70 dark:bg-dark-border dark:text-dark-text-primary dark:hover:bg-dark-border/70"
                  >
                    <span className="material-symbols-outlined text-lg">close</span>
                    Cancel
                  </button>
                </>
              )}
            </div>

            {/* Profile Information */}
            <Form {...form}>
              <form className="space-y-6">
                <div>
                  <h4 className="mb-4 text-sm font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">
                    Personal Information
                  </h4>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Full Name */}
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-light-text-primary dark:text-dark-text-primary">
                            Full Name
                          </FormLabel>
                          {isEditing ? (
                            <FormControl>
                              <Input
                                {...field}
                                className="w-full rounded-lg border border-light-border bg-light-bg px-3 py-2 text-sm text-light-text-primary focus:border-chat-accent focus:outline-none focus:ring-1 focus:ring-chat-accent dark:border-dark-border dark:bg-dark-bg dark:text-dark-text-primary"
                              />
                            </FormControl>
                          ) : (
                            <p className="rounded-lg bg-light-bg px-3 py-2 text-sm text-light-text-primary dark:bg-dark-bg dark:text-dark-text-primary">
                              {field.value}
                            </p>
                          )}
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Username */}
                    <FormField
                      control={form.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-light-text-primary dark:text-dark-text-primary">
                            Username
                          </FormLabel>
                          {isEditing ? (
                            <FormControl>
                              <Input
                                {...field}
                                className="w-full rounded-lg border border-light-border bg-light-bg px-3 py-2 text-sm text-light-text-primary focus:border-chat-accent focus:outline-none focus:ring-1 focus:ring-chat-accent dark:border-dark-border dark:bg-dark-bg dark:text-dark-text-primary"
                              />
                            </FormControl>
                          ) : (
                            <p className="rounded-lg bg-light-bg px-3 py-2 text-sm text-light-text-primary dark:bg-dark-bg dark:text-dark-text-primary">
                              @{field.value}
                            </p>
                          )}
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Email */}
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-light-text-primary dark:text-dark-text-primary">
                            Email Address
                          </FormLabel>
                          <FormControl>
                              <Input
                                {...field}
                                type="email"
                                disabled
                                className="w-full rounded-lg border border-light-border bg-light-bg px-3 py-2 text-sm text-light-text-primary focus:border-chat-accent focus:outline-none focus:ring-1 focus:ring-chat-accent dark:border-dark-border dark:bg-dark-bg dark:text-dark-text-primary"
                              />
                            </FormControl>
                              {/* <span className="text-sm text-gray-300 block">Can not edit the email</span> */}
                          {/* {isEditing ? (
                            
                          ) : (
                            <p className="rounded-lg bg-light-bg px-3 py-2 text-sm text-light-text-primary dark:bg-dark-bg dark:text-dark-text-primary">
                              {field.value}
                            </p>
                          )} */}
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Location */}
                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-light-text-primary dark:text-dark-text-primary">
                            Location
                          </FormLabel>
                          {isEditing ? (
                            <FormControl>
                              <Input
                                {...field}
                                className="w-full rounded-lg border border-light-border bg-light-bg px-3 py-2 text-sm text-light-text-primary focus:border-chat-accent focus:outline-none focus:ring-1 focus:ring-chat-accent dark:border-dark-border dark:bg-dark-bg dark:text-dark-text-primary"
                              />
                            </FormControl>
                          ) : (
                            <p className="rounded-lg bg-light-bg px-3 py-2 text-sm text-light-text-primary dark:bg-dark-bg dark:text-dark-text-primary">
                              {field.value}
                            </p>
                          )}
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Bio */}
                <FormField
                  control={form.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-light-text-primary dark:text-dark-text-primary">
                        Bio
                      </FormLabel>
                      {isEditing ? (
                        <FormControl>
                          <Textarea
                            {...field}
                            rows={4}
                            className="w-full rounded-lg border border-light-border bg-light-bg px-3 py-2 text-sm text-light-text-primary focus:border-chat-accent focus:outline-none focus:ring-1 focus:ring-chat-accent dark:border-dark-border dark:bg-dark-bg dark:text-dark-text-primary"
                          />
                        </FormControl>
                      ) : (
                        <p className="rounded-lg bg-light-bg px-3 py-2 text-sm text-light-text-primary dark:bg-dark-bg dark:text-dark-text-primary">
                          {field.value}
                        </p>
                      )}
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>

            {/* Account Settings */}
            <div className="mt-6 space-y-6">
              <div>
                <h4 className="mb-4 text-sm font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary">
                  Account Settings
                </h4>
                <div className="space-y-3">
                  <button className="flex w-full items-center justify-between rounded-lg bg-light-bg px-4 py-3 text-left hover:bg-light-border/30 dark:bg-dark-bg dark:hover:bg-dark-border/30">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-light-text-secondary dark:text-dark-text-secondary">
                        lock
                      </span>
                      <span className="text-sm font-medium text-light-text-primary dark:text-dark-text-primary">
                        Change Password
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-light-text-secondary dark:text-dark-text-secondary">
                      chevron_right
                    </span>
                  </button>

                  <button className="flex w-full items-center justify-between rounded-lg bg-light-bg px-4 py-3 text-left hover:bg-light-border/30 dark:bg-dark-bg dark:hover:bg-dark-border/30">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-light-text-secondary dark:text-dark-text-secondary">
                        security
                      </span>
                      <span className="text-sm font-medium text-light-text-primary dark:text-dark-text-primary">
                        Privacy & Security
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-light-text-secondary dark:text-dark-text-secondary">
                      chevron_right
                    </span>
                  </button>

                  <button className="flex w-full items-center justify-between rounded-lg bg-light-bg px-4 py-3 text-left hover:bg-light-border/30 dark:bg-dark-bg dark:hover:bg-dark-border/30">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-light-text-secondary dark:text-dark-text-secondary">
                        notifications
                      </span>
                      <span className="text-sm font-medium text-light-text-primary dark:text-dark-text-primary">
                        Notification Settings
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-light-text-secondary dark:text-dark-text-secondary">
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>

              {/* Danger Zone */}
              <div>
                <h4 className="mb-4 text-sm font-semibold uppercase text-red-500">Danger Zone</h4>
                <div className="space-y-3">
                  <button className="flex w-full items-center justify-between rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3 text-left hover:bg-red-500/10">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-red-500">delete</span>
                      <span className="text-sm font-medium text-red-500">Delete Account</span>
                    </div>
                    <span className="material-symbols-outlined text-red-500">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
