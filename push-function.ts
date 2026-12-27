import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
webpush.setVapidDetails("mailto:khooneh@example.com", Deno.env.get("VAPID_PUBLIC")!, Deno.env.get("VAPID_PRIVATE")!);
const NAMES: Record<string,string> = { amir: "امیرعلی", ferferi: "فرفری" };
Deno.serve(async (req) => {
  try {
    const body = await req.json();
    let senderId: string | null = null, onlyUser: string | null = null, title = "خونه 🏠", text = "";
    if (body.test) {
      const tok = (req.headers.get("authorization") || "").replace("Bearer ", "");
      const { data } = await sb.auth.getUser(tok);
      if (!data?.user) return new Response("unauthorized", { status: 401 });
      onlyUser = data.user.id; text = "اعلان‌ها کار می‌کنه ✅";
    } else {
      if (req.headers.get("x-khooneh") !== Deno.env.get("PUSH_SECRET")) return new Response("forbidden", { status: 403 });
      if (body.remind) { title = body.title || "خونه 🏠"; text = body.text || "یه سر بیا خونه 💗"; }
      const r = body.remind ? {} : (body.record || {});
      senderId = r.sender || r.uploader || r.author || null;
      if (senderId) {
        const { data } = await sb.auth.admin.getUserById(senderId);
        const key = (data?.user?.email || "").split("@")[0];
        title = (NAMES[key] || "خونه") + " 💌";
      }
      if (body.remind) { /* text already set */ }
      else if (body.table === "messages") {
        if (r.kind === "text") text = String(r.body || "").replace(/^⟦[^⟧]*⟧/, "").slice(0, 90);
        else if (r.kind === "sticker") text = "🙂 استیکر فرستاد";
        else if (r.kind === "voice") text = "🎤 ویس فرستاد";
        else if (r.kind === "video") text = "🎞 ویدیو فرستاد";
        else text = "پیام جدید";
      } else if (body.table === "album") text = "📸 عکس جدید گذاشت";
      else text = "چیز جدیدی توی خونه هست";
    }
    let q = sb.from("push_subs").select("endpoint,sub,user_id");
    q = onlyUser ? q.eq("user_id", onlyUser) : q.neq("user_id", senderId ?? "00000000-0000-0000-0000-000000000000");
    const { data: subs } = await q;
    let sent = 0;
    await Promise.all((subs || []).map(async (s) => {
      try { await webpush.sendNotification(s.sub, JSON.stringify({ title, body: text, url: "./" }), { TTL: 3600 }); sent++; }
      catch (e) { if (e.statusCode === 404 || e.statusCode === 410) await sb.from("push_subs").delete().eq("endpoint", s.endpoint); }
    }));
    return new Response("sent " + sent + " of " + (subs || []).length);
  } catch (e) { return new Response("error " + e, { status: 500 }); }
});
