"use server";

export type ContactFormState = {
  success: boolean;
  message: string;
} | null;

export async function sendContactEmail(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const subject = formData.get("subject") as string;
  const message = formData.get("message") as string;

  // Basic validation
  if (!name || !email || !subject || !message) {
    return { success: false, message: "Please fill in all required fields." };
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  try {
    // =====================================================
    // EMAIL SENDING — plug in your preferred service here
    // Option A: Resend (recommended)
    //   npm install resend
    //   const { Resend } = await import("resend");
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: "contact@treyconnect.co.ke",
    //     to: "connect.trey@gmail.com",
    //     subject: `[Trey Connect] ${subject}`,
    //     html: `
    //       <h2>New Contact Form Submission</h2>
    //       <p><strong>Name:</strong> ${name}</p>
    //       <p><strong>Email:</strong> ${email}</p>
    //       <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
    //       <p><strong>Subject:</strong> ${subject}</p>
    //       <p><strong>Message:</strong></p>
    //       <p>${message}</p>
    //     `,
    //   });
    // =====================================================

    // Simulate success for now (remove when email service is configured)
    await new Promise((r) => setTimeout(r, 1000));

    return {
      success: true,
      message: "Message sent! We'll get back to you within 24 hours.",
    };
  } catch (error) {
    return {
      success: false,
      message: "Something went wrong. Please try again or call us directly.",
    };
  }
}