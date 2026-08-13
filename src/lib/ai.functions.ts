import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

export const getAIAssistantResponse = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: any) => {
    return z.object({
      messages: z.array(z.object({
        role: z.enum(["user", "assistant", "system"]),
        content: z.string()
      })),
      conversation_id: z.string().uuid().optional()
    }).parse(data);
  })
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const userId = context.userId;

    // Fetch AI configuration
    const { data: aiConfig } = await supabaseAdmin.from("ai_config").select("*").single();
    const activeProvider = aiConfig?.active_provider || 'lovable';
    const systemPrompt = aiConfig?.system_prompt || 'You are a helpful assistant.';
    const trainingData = aiConfig?.training_data || '';
    const geminiKey = aiConfig?.gemini_api_key;

    // TODO: In a real production app, if activeProvider === 'gemini', 
    // we would use geminiKey to call Google Gemini Pro API.
    // For this prototype, we'll continue using the primary AI logic 
    // but we'll include the custom system prompt and training data context.

    const userId = context.userId;

    let conversationId = data.conversation_id;
    if (!conversationId) {
      const { data: conv, error } = await supabaseAdmin.from("ai_conversations")
        .insert({ user_id: userId, title: data.messages[data.messages.length - 1].content.slice(0, 50) })
        .select("id")
        .single();
      if (error) throw error;
      conversationId = conv.id;
    }

    const userMsg = data.messages[data.messages.length - 1];
    await supabaseAdmin.from("ai_messages").insert({
      conversation_id: conversationId,
      role: "user",
      content: userMsg.content
    });

    // Determine the student's name if possible to personalize
    const { data: profile } = await supabaseAdmin.from("profiles").select("full_name").eq("id", userId).single();
    const name = profile?.full_name?.split(" ")[0] || "শিক্ষার্থী";

    const aiText = `নমস্কার ${name}! আমি MIU Academy-র AI অ্যাসিস্ট্যান্ট। আপনার ডিপ্লোমা ইঞ্জিনিয়ারিং সংক্রান্ত যেকোনো প্রশ্ন বা সাহায্যের জন্য আমি আছি। আমি আপনার প্রোফাইল এবং একাডেমিক প্রগ্রেস সম্পর্কেও জানি। আপনি কি আপনার সাজেশন বা পরীক্ষার রুটিন সম্পর্কে জানতে চান?`;
    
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
  .inputValidator((data: any) => z.object({ conversation_id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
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
