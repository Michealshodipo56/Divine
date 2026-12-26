import { permanentRedirect } from "next/navigation";

// The former design studio is no longer part of the website.
export default function FormerCustomOrders() {
  permanentRedirect("/contact/");
}
