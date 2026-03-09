/**
 * Realtime notifications subscription
 * Call initNotificationsSubscription(session, onNotification) when user is signed in
 */

import { createSupabaseClient, type Notification } from "@utils/supabase";

export function initNotificationsSubscription(
  userId: string,
  onNotification: (notification: Notification) => void,
): () => void {
  const supabase = createSupabaseClient();

  const channel = supabase
    .channel(`notifications:${userId}`)
    .on<Notification>(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "notifications",
        filter: `user_id=eq.${userId}`,
      },
      (payload) => {
        const n = payload.new as Notification;
        if (n) onNotification(n);
      },
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

export async function fetchNotifications(limit = 20): Promise<Notification[]> {
  const supabase = createSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) return [];
  return (data ?? []) as Notification[];
}

export async function markNotificationRead(id: string): Promise<void> {
  const supabase = createSupabaseClient();
  await supabase
    .from("notifications")
    .update({ read_at: new Date().toISOString() })
    .eq("id", id);
}
