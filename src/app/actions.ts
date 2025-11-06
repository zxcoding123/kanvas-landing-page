"use server";

import { z } from "zod";

const emailSchema = z.string().email({ message: "Invalid email address." });

// In a real app, you'd fetch this from a database.
const WAITLIST_GOAL = 1000;
// This is a simplified in-memory "database" for demonstration purposes.
// In a real application, use a persistent database like Firestore.
let currentWaitlistCount = 345; 

export async function getWaitlistStats() {
  // Simulate fetching data
  return {
    count: currentWaitlistCount,
    goal: WAITLIST_GOAL,
  };
}

export async function joinWaitlist(prevState: any, formData: FormData) {
  const email = formData.get("email");

  const validatedEmail = emailSchema.safeParse(email);

  if (!validatedEmail.success) {
    return {
      message: "Please enter a valid email address.",
      success: false,
    };
  }

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  // Simulate a rare server error
  if (Math.random() > 0.95) { 
    return {
      message: "An unexpected error occurred. Please try again.",
      success: false,
    }
  }

  // Simulate incrementing the count in the database
  currentWaitlistCount++;

  // In a real app, generate a unique referral code and store it.
  const referralCode = Math.random().toString(36).substring(2, 8).toUpperCase();
  
  return {
    message: "Thank you for joining!",
    success: true,
    referralCode: referralCode,
  };
}
