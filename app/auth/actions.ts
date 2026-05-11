"use server"

import { createClient } from "@supabase/supabase-js"

function generateRandomPassword(length: number = 12): string {
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const lowercase = "abcdefghijklmnopqrstuvwxyz"
  const numbers = "0123456789"
  const special = "!@#$%&*"
  
  const allChars = uppercase + lowercase + numbers + special
  
  // Ensure at least one of each type
  let password = ""
  password += uppercase[Math.floor(Math.random() * uppercase.length)]
  password += lowercase[Math.floor(Math.random() * lowercase.length)]
  password += numbers[Math.floor(Math.random() * numbers.length)]
  password += special[Math.floor(Math.random() * special.length)]
  
  // Fill the rest randomly
  for (let i = password.length; i < length; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)]
  }
  
  // Shuffle the password
  return password.split("").sort(() => Math.random() - 0.5).join("")
}

export async function signUpWithGeneratedPassword(
  email: string,
  fullName: string
): Promise<{ success: boolean; password?: string; error?: string }> {
  try {
    // Create admin client with service role
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    )

    // Generate random password
    const generatedPassword = generateRandomPassword(12)

    // Create user with admin API - this skips email confirmation
    const { data: userData, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password: generatedPassword,
      email_confirm: true, // Auto-confirm email
      user_metadata: {
        full_name: fullName,
      },
    })

    if (createError) {
      if (createError.message.includes("already been registered")) {
        return { success: false, error: "Email sudah terdaftar. Silakan gunakan email lain atau login." }
      }
      return { success: false, error: createError.message }
    }

    if (!userData.user) {
      return { success: false, error: "Gagal membuat akun. Silakan coba lagi." }
    }

    // Return the generated password to show to the user
    return { 
      success: true, 
      password: generatedPassword 
    }
  } catch (error) {
    console.error("Sign up error:", error)
    return { success: false, error: "Terjadi kesalahan server. Silakan coba lagi." }
  }
}
