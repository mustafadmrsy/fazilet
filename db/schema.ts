import { relations, sql } from "drizzle-orm";
import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

function timestamps() {
  return {
    createdAt: text("created_at")
      .notNull()
      .default(sql`(current_timestamp)`),
    updatedAt: text("updated_at")
      .notNull()
      .default(sql`(current_timestamp)`),
  };
}

export const tours = sqliteTable("tours", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  type: text("type").notNull().default("Umre"), // Umre | Hac | Özel Grup
  status: text("status").notNull().default("taslak"), // yayinda | taslak | pasif
  departureCity: text("departure_city").notNull().default("İstanbul"),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  durationDays: integer("duration_days").notNull(),
  durationNights: integer("duration_nights").notNull(),
  price: real("price").notNull(),
  quota: integer("quota").notNull().default(0),
  quotaSold: integer("quota_sold").notNull().default(0),
  hotelStandard: text("hotel_standard").notNull().default("4★ Oteller"),
  coverImage: text("cover_image").notNull(),
  badge: text("badge"), // Konforlu & Rehberli vb.
  meccaHotelName: text("mecca_hotel_name"),
  meccaHotelDistance: text("mecca_hotel_distance"),
  meccaNights: integer("mecca_nights"),
  medinaHotelName: text("medina_hotel_name"),
  medinaHotelDistance: text("medina_hotel_distance"),
  medinaNights: integer("medina_nights"),
  flightType: text("flight_type").notNull().default("Direkt Uçuş"),
  guideLanguage: text("guide_language").notNull().default("Türkçe Rehber"),
  metaTitle: text("meta_title"),
  metaDescription: text("meta_description"),
  description: text("description"),
  itinerary: text("itinerary"), // JSON string: {day, title, description}[]
  includedServices: text("included_services"), // JSON string string[]
  importantNotes: text("important_notes"), // JSON string string[]
  isFeatured: integer("is_featured", { mode: "boolean" }).notNull().default(false),
  ...timestamps(),
});

export const bookingRequests = sqliteTable("booking_requests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  requestNo: text("request_no").notNull().unique(),
  tourId: integer("tour_id").references(() => tours.id),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  city: text("city"),
  travelerCount: integer("traveler_count").notNull().default(1),
  roomPreference: text("room_preference"),
  contactPreference: text("contact_preference"),
  note: text("note"),
  status: text("status").notNull().default("yeni"), // yeni | arandi | gorusuluyor | teklif_gonderildi | kesinlesti | iptal_edildi
  source: text("source").notNull().default("Web Formu"), // Web Formu | WhatsApp | Telefon
  assignedTo: text("assigned_to"),
  lastActionNote: text("last_action_note"),
  ...timestamps(),
});

export const contactMessages = sqliteTable("contact_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  subject: text("subject"),
  message: text("message").notNull(),
  status: text("status").notNull().default("yeni"),
  ...timestamps(),
});

export const postCategories = sqliteTable("post_categories", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  icon: text("icon").notNull().default("BookOpen"),
});

export const posts = sqliteTable("posts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  categoryId: integer("category_id").references(() => postCategories.id),
  author: text("author").notNull().default("Yönetici"),
  coverImage: text("cover_image").notNull(),
  excerpt: text("excerpt"),
  content: text("content"),
  metaTitle: text("meta_title"),
  metaDescription: text("meta_description"),
  status: text("status").notNull().default("taslak"), // yayinda | taslak | planlandi | arsiv
  isFeatured: integer("is_featured", { mode: "boolean" }).notNull().default(false),
  readMinutes: integer("read_minutes").notNull().default(5),
  viewCount: integer("view_count").notNull().default(0),
  publishedAt: text("published_at"),
  ...timestamps(),
});

export const faqs = sqliteTable("faqs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: text("category"),
  sortOrder: integer("sort_order").notNull().default(1),
  isPublished: integer("is_published", { mode: "boolean" }).notNull().default(true),
  ...timestamps(),
});

export const testimonials = sqliteTable("testimonials", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  customerName: text("customer_name").notNull(),
  city: text("city"),
  rating: integer("rating").notNull().default(5),
  comment: text("comment").notNull(),
  tourTitle: text("tour_title"),
  tourDate: text("tour_date"),
  isPublished: integer("is_published", { mode: "boolean" }).notNull().default(true),
  ...timestamps(),
});

export const hotels = sqliteTable("hotels", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  city: text("city").notNull(), // Mekke | Medine
  starRating: integer("star_rating").notNull().default(4),
  distanceToHaram: text("distance_to_haram"),
  coverImage: text("cover_image"),
  description: text("description"),
  ...timestamps(),
});

export const announcements = sqliteTable("announcements", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  type: text("type").notNull().default("duyuru"), // duyuru | kampanya | bilgilendirme
  shortDescription: text("short_description"),
  buttonText: text("button_text"),
  buttonLink: text("button_link"),
  coverImage: text("cover_image"),
  startDate: text("start_date"),
  endDate: text("end_date"),
  showOnHomepage: integer("show_on_homepage", { mode: "boolean" }).notNull().default(true),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  ...timestamps(),
});

export const adminUsers = sqliteTable("admin_users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fullName: text("full_name").notNull(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  roles: text("roles").notNull(), // JSON string string[]
  status: text("status").notNull().default("aktif"), // aktif | pasif
  lastLoginAt: text("last_login_at"),
  ...timestamps(),
});

export const siteUsers = sqliteTable("site_users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fullName: text("full_name").notNull(),
  username: text("username"),
  email: text("email").notNull(),
  status: text("status").notNull().default("aktif"),
  lastLoginAt: text("last_login_at"),
  ...timestamps(),
});

export const siteSettings = sqliteTable("site_settings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  key: text("key").notNull().unique(),
  value: text("value"),
});

export const activityLog = sqliteTable("activity_log", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  actor: text("actor").notNull(),
  action: text("action").notNull(),
  entityType: text("entity_type"),
  entityLabel: text("entity_label"),
  ...timestamps(),
});

export const toursRelations = relations(tours, ({ many }) => ({
  bookingRequests: many(bookingRequests),
}));

export const bookingRequestsRelations = relations(bookingRequests, ({ one }) => ({
  tour: one(tours, { fields: [bookingRequests.tourId], references: [tours.id] }),
}));

export const postCategoriesRelations = relations(postCategories, ({ many }) => ({
  posts: many(posts),
}));

export const postsRelations = relations(posts, ({ one }) => ({
  category: one(postCategories, { fields: [posts.categoryId], references: [postCategories.id] }),
}));
