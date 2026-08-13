import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

const chatInput = z.object({
  messages: z.array(z.object({
    role: z.enum(["user", "assistant", "system"]),
    content: z.string()
  })),
  conversation_id: z.string().uuid().optional()
});

export const getAIAssistantResponse = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => chatInput.parse(data))
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const userId = context.userId;

    // Use Lovable AI Gateway (placeholder for real gateway implementation)
    // For now, we simulate a response since we don't have the exact gateway client schema yet,
    // but the plan is to use the Gateway.
    
    // 1. Get or create conversation
    let conversationId = data.conversation_id;
    if (!conversationId) {
      const { data: conv, error } = await supabaseAdmin.from("ai_conversations")
        .insert({ user_id: userId, title: data.messages[data.messages.length - 1].content.slice(0, 50) })
        .select("id")
        .single();
      if (error) throw error;
      conversationId = conv.id;
    }

    // 2. Save user message
    const userMsg = data.messages[data.messages.length - 1];
    await supabaseAdmin.from("ai_messages").insert({
      conversation_id: conversationId,
      role: "user",
      content: userMsg.content
    });

    // 3. Mock AI response for now (to be replaced with actual AI Gateway call)
    const aiText = "নমস্কার! আমি MIU Academy-র AI অ্যাসিস্ট্যান্ট। আমি আপনাকে কীভাবে সাহায্য করতে পারি? (Note: AI Gateway integration in progress)";
    
    // 4. Save assistant message
    const { data: assistantMsg, error: amErr } = await supabaseAdmin.from("ai_messages").insert({
      conversation_id: conversationId,
      role: "assistant",
      content: aiText
    }).select("*").single();
    if (amErr) throw amErr;

    return { 
      message: assistantMsg,
      conversation_id: conversationId
    };
  });

export const listAIConversations = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin.from("ai_conversations")
      .select("*")
      .eq("user_id", context.userId)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  });

export const getAIConversationMessages = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => z.object({ conversation_id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // Verify ownership
    const { data: conv } = await supabaseAdmin.from("ai_conversations")
      .select("user_id")
      .eq("id", data.conversation_id)
      .single();
    if (conv?.user_id !== context.userId) throw new Error("Unauthorized");

    const { data: messages, error } = await supabaseAdmin.from("ai_messages")
      .select("*")
      .eq("conversation_id", data.conversation_id)
      .order("created_at", { ascending: true });
    if (error) throw error;
    return messages;
  });
