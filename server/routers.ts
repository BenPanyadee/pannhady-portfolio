import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { saveContactMessage } from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(1, "Name is required"),
        email: z.string().email("Invalid email"),
        subject: z.string().min(1, "Subject is required"),
        message: z.string().min(1, "Message is required"),
      }))
      .mutation(async ({ input }) => {
        try {
          await saveContactMessage({
            name: input.name,
            email: input.email,
            subject: input.subject,
            message: input.message,
          });

          await notifyOwner({
            title: "New Contact Form Submission",
            content: `From: ${input.name} (${input.email})\nSubject: ${input.subject}\n\nMessage: ${input.message}`,
          });

          return { success: true, message: "Message sent successfully!" };
        } catch (error) {
          console.error("[Contact] Error saving message:", error);
          throw new Error("Failed to send message. Please try again.");
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
