/**
 * Nav auth & notifications – when Shopify account URL is set, link to Shopify
 * (no personal data on main site). Otherwise fall back to Supabase Sign In / Account.
 */

import { createSupabaseClient, isSupabaseConfigured } from "@utils/supabase";
import {
  fetchNotifications,
  initNotificationsSubscription,
} from "./notifications-subscribe";

declare global {
  interface Window {
    __SHOP_ACCOUNT_URL__?: string;
  }
}

function hide(el: HTMLElement | null) {
  if (el) el.style.display = "none";
}
function show(el: HTMLElement | null, display = "inline-block") {
  if (el) el.style.display = display;
}

function updateAuthLink(href: string, label: string): void {
  const authLink = document.getElementById("nav-auth-link");
  const authLinkMobile = document.getElementById("nav-auth-link-mobile");
  [authLink, authLinkMobile].forEach((el) => {
    if (el) {
      (el as HTMLAnchorElement).href = href;
      const text = el.querySelector(".button__text");
      if (text) text.textContent = label;
    }
  });
}

export function initNavAuth(): void {
  const shopAccountUrl =
    typeof window !== "undefined" ? window.__SHOP_ACCOUNT_URL__ : undefined;
  const notificationsBtn = document.getElementById("nav-notifications");
  const badge = document.getElementById("nav-notifications-badge");

  // Account/login live on Shopify – no session or notifications on main site
  if (shopAccountUrl) {
    updateAuthLink(shopAccountUrl, "Account");
    hide(notificationsBtn);
    hide(badge);
    return;
  }

  // Fallback: Supabase auth when no Shopify store URL is configured
  if (!isSupabaseConfigured()) return;

  const updateNav = async () => {
    const supabase = createSupabaseClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (session) {
      updateAuthLink("/account", "Account");
      show(notificationsBtn, "inline-flex");
      const notifs = await fetchNotifications();
      const unread = notifs.filter((n) => !n.read_at).length;
      if (badge) {
        if (unread > 0) {
          badge.textContent = String(unread > 99 ? 99 : unread);
          show(badge, "flex");
        } else {
          hide(badge);
        }
      }
      if (session.user?.id) {
        initNotificationsSubscription(session.user.id, async () => {
          const n = await fetchNotifications();
          const u = n.filter((x) => !x.read_at).length;
          if (badge) {
            if (u > 0) {
              badge.textContent = String(u > 99 ? 99 : u);
              show(badge, "flex");
            } else {
              hide(badge);
            }
          }
        });
      }
    } else {
      updateAuthLink("/auth/sign-in", "Sign In");
      hide(notificationsBtn);
      hide(badge);
    }
  };

  const supabase = createSupabaseClient();
  supabase.auth.onAuthStateChange(() => {
    updateNav();
  });
  updateNav();
}
