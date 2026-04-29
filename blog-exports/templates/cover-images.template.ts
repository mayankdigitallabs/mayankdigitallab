// Copy these snippets into the two coverImages maps and replace placeholders.
export const COVER_IMAGE_CLIENT_TEMPLATE = `"{{SLUG}}":
  "https://images.pexels.com/photos/{{PHOTO_ID}}/pexels-photo-{{PHOTO_ID}}.jpeg?auto=compress&cs=tinysrgb&w=800",`;

export const COVER_IMAGE_LAYOUT_TEMPLATE = `"{{SLUG}}":
  "https://images.pexels.com/photos/{{PHOTO_ID}}/pexels-photo-{{PHOTO_ID}}.jpeg?auto=compress&cs=tinysrgb&w=400",`;

// Rule:
// Keep the same PHOTO_ID in both places, and match the hero image ID in data/{{SLUG}}.html.
