import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "foxgr"."enum_pages_blocks_rich_text_width" AS ENUM('readable', 'wide');
  CREATE TYPE "foxgr"."enum_pages_blocks_rich_text_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum_pages_blocks_rich_text_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_media_block_size" AS ENUM('contained', 'full');
  CREATE TYPE "foxgr"."enum_pages_blocks_media_block_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum_pages_blocks_media_block_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum_pages_blocks_columns_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum_pages_blocks_columns_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_button_banner_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum_pages_blocks_button_banner_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum_pages_blocks_button_banner_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_embed_max_width" AS ENUM('readable', 'wide');
  CREATE TYPE "foxgr"."enum_pages_blocks_embed_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum_pages_blocks_embed_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_spacer_size" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "foxgr"."enum_pages_blocks_spacer_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum_pages_blocks_intro_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_image_break_overlay" AS ENUM('navy', 'none');
  CREATE TYPE "foxgr"."enum_pages_blocks_services_theme" AS ENUM('navy', 'paper');
  CREATE TYPE "foxgr"."enum_pages_blocks_services_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_case_studies_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_testimonial_theme" AS ENUM('coral', 'blue');
  CREATE TYPE "foxgr"."enum_pages_blocks_testimonial_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_insights_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_approach_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_about_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_engagements_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_faq_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_blocks_cta_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_rich_text_width" AS ENUM('readable', 'wide');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_rich_text_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_rich_text_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_media_block_size" AS ENUM('contained', 'full');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_media_block_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_media_block_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_columns_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_columns_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_columns_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_button_banner_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_button_banner_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_button_banner_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_embed_max_width" AS ENUM('readable', 'wide');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_embed_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_embed_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_spacer_size" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_spacer_background" AS ENUM('light', 'warm', 'dark');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_intro_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_image_break_overlay" AS ENUM('navy', 'none');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_services_theme" AS ENUM('navy', 'paper');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_services_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_case_studies_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_testimonial_theme" AS ENUM('coral', 'blue');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_testimonial_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_insights_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_approach_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_about_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_engagements_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_faq_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_blocks_cta_spacing" AS ENUM('compact', 'standard', 'generous');
  CREATE TYPE "foxgr"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "foxgr"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum_redirects_type" AS ENUM('301', '302');
  CREATE TYPE "foxgr"."enum__redirects_v_version_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum__redirects_v_version_type" AS ENUM('301', '302');
  CREATE TYPE "foxgr"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "foxgr"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "foxgr"."enum_payload_jobs_log_parent_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "foxgr"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "foxgr"."enum_settings_social_platform" AS ENUM('linkedin', 'instagram', 'facebook', 'x', 'youtube', 'tiktok', 'github', 'other');
  CREATE TYPE "foxgr"."enum__settings_social_v_platform" AS ENUM('linkedin', 'instagram', 'facebook', 'x', 'youtube', 'tiktok', 'github', 'other');
  CREATE TYPE "foxgr"."enum_nav_dd_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum_nav_items_dropdown" AS ENUM('none', 'featuredServices', 'otherServices', 'children', 'manual');
  CREATE TYPE "foxgr"."enum_nav_col_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum_nav_cols_auto_links" AS ENUM('none', 'featuredServices', 'otherServices');
  CREATE TYPE "foxgr"."enum_nav_legal_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum_navigation_header_button_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum__nav_dd_v_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum__nav_items_v_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum__nav_items_v_dropdown" AS ENUM('none', 'featuredServices', 'otherServices', 'children', 'manual');
  CREATE TYPE "foxgr"."enum__nav_col_links_v_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum__nav_cols_v_auto_links" AS ENUM('none', 'featuredServices', 'otherServices');
  CREATE TYPE "foxgr"."enum__nav_legal_v_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "foxgr"."enum__navigation_v_version_header_button_link_type" AS ENUM('reference', 'custom');
  CREATE TABLE "foxgr"."pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "foxgr"."enum_pages_blocks_rich_text_width" DEFAULT 'readable',
  	"background" "foxgr"."enum_pages_blocks_rich_text_background" DEFAULT 'light',
  	"spacing" "foxgr"."enum_pages_blocks_rich_text_spacing" DEFAULT 'standard',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_media_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar,
  	"size" "foxgr"."enum_pages_blocks_media_block_size" DEFAULT 'contained',
  	"background" "foxgr"."enum_pages_blocks_media_block_background" DEFAULT 'light',
  	"spacing" "foxgr"."enum_pages_blocks_media_block_spacing" DEFAULT 'standard',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"has_link" boolean,
  	"link_type" "foxgr"."enum_pages_blocks_columns_columns_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"background" "foxgr"."enum_pages_blocks_columns_background" DEFAULT 'light',
  	"spacing" "foxgr"."enum_pages_blocks_columns_spacing" DEFAULT 'standard',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_button_banner_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "foxgr"."enum_pages_blocks_button_banner_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_button_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"background" "foxgr"."enum_pages_blocks_button_banner_background" DEFAULT 'light',
  	"spacing" "foxgr"."enum_pages_blocks_button_banner_spacing" DEFAULT 'standard',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"max_width" "foxgr"."enum_pages_blocks_embed_max_width" DEFAULT 'readable',
  	"background" "foxgr"."enum_pages_blocks_embed_background" DEFAULT 'light',
  	"spacing" "foxgr"."enum_pages_blocks_embed_spacing" DEFAULT 'standard',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "foxgr"."enum_pages_blocks_spacer_size" DEFAULT 'md',
  	"background" "foxgr"."enum_pages_blocks_spacer_background" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_hero_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"accent" varchar,
  	"body" varchar,
  	"button_label" varchar,
  	"button_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_intro_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"character_image_id" integer,
  	"character_title" varchar,
  	"character_caption" varchar,
  	"spacing" "foxgr"."enum_pages_blocks_intro_spacing" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_image_break" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"label" varchar,
  	"heading" varchar,
  	"overlay" "foxgr"."enum_pages_blocks_image_break_overlay" DEFAULT 'navy',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"theme" "foxgr"."enum_pages_blocks_services_theme" DEFAULT 'navy',
  	"spacing" "foxgr"."enum_pages_blocks_services_spacing" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_case_studies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"limit" numeric DEFAULT 2,
  	"spacing" "foxgr"."enum_pages_blocks_case_studies_spacing" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_testimonial" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"testimonial_id" integer,
  	"label" varchar,
  	"theme" "foxgr"."enum_pages_blocks_testimonial_theme" DEFAULT 'coral',
  	"spacing" "foxgr"."enum_pages_blocks_testimonial_spacing" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_insights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"limit" numeric DEFAULT 3,
  	"spacing" "foxgr"."enum_pages_blocks_insights_spacing" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_approach_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'How we work',
  	"heading" varchar,
  	"body" varchar,
  	"spacing" "foxgr"."enum_pages_blocks_approach_spacing" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_about_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_about" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Who we are',
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"person_name" varchar,
  	"person_title" varchar,
  	"linkedin_url" varchar,
  	"spacing" "foxgr"."enum_pages_blocks_about_spacing" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_engagements_offers" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"duration" varchar,
  	"pricing" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"highlight" boolean
  );
  
  CREATE TABLE "foxgr"."pages_blocks_engagements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Working together',
  	"heading" varchar,
  	"body" varchar,
  	"spacing" "foxgr"."enum_pages_blocks_engagements_spacing" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_faq_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'FAQ',
  	"heading" varchar DEFAULT 'Common questions.',
  	"spacing" "foxgr"."enum_pages_blocks_faq_spacing" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"button_label" varchar,
  	"button_href" varchar,
  	"spacing" "foxgr"."enum_pages_blocks_cta_spacing" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."pages_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "foxgr"."pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"parent_id" integer,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_canonical" varchar,
  	"meta_no_index" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "foxgr"."enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "foxgr"."pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"service_pages_id" integer,
  	"admins_id" integer
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "foxgr"."enum__pages_v_blocks_rich_text_width" DEFAULT 'readable',
  	"background" "foxgr"."enum__pages_v_blocks_rich_text_background" DEFAULT 'light',
  	"spacing" "foxgr"."enum__pages_v_blocks_rich_text_spacing" DEFAULT 'standard',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_media_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"caption" varchar,
  	"size" "foxgr"."enum__pages_v_blocks_media_block_size" DEFAULT 'contained',
  	"background" "foxgr"."enum__pages_v_blocks_media_block_background" DEFAULT 'light',
  	"spacing" "foxgr"."enum__pages_v_blocks_media_block_spacing" DEFAULT 'standard',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"has_link" boolean,
  	"link_type" "foxgr"."enum__pages_v_blocks_columns_columns_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"background" "foxgr"."enum__pages_v_blocks_columns_background" DEFAULT 'light',
  	"spacing" "foxgr"."enum__pages_v_blocks_columns_spacing" DEFAULT 'standard',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_button_banner_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "foxgr"."enum__pages_v_blocks_button_banner_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_button_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"background" "foxgr"."enum__pages_v_blocks_button_banner_background" DEFAULT 'light',
  	"spacing" "foxgr"."enum__pages_v_blocks_button_banner_spacing" DEFAULT 'standard',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"max_width" "foxgr"."enum__pages_v_blocks_embed_max_width" DEFAULT 'readable',
  	"background" "foxgr"."enum__pages_v_blocks_embed_background" DEFAULT 'light',
  	"spacing" "foxgr"."enum__pages_v_blocks_embed_spacing" DEFAULT 'standard',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "foxgr"."enum__pages_v_blocks_spacer_size" DEFAULT 'md',
  	"background" "foxgr"."enum__pages_v_blocks_spacer_background" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_hero_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"accent" varchar,
  	"body" varchar,
  	"button_label" varchar,
  	"button_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_intro_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"character_image_id" integer,
  	"character_title" varchar,
  	"character_caption" varchar,
  	"spacing" "foxgr"."enum__pages_v_blocks_intro_spacing" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_image_break" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"label" varchar,
  	"heading" varchar,
  	"overlay" "foxgr"."enum__pages_v_blocks_image_break_overlay" DEFAULT 'navy',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"theme" "foxgr"."enum__pages_v_blocks_services_theme" DEFAULT 'navy',
  	"spacing" "foxgr"."enum__pages_v_blocks_services_spacing" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_case_studies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"limit" numeric DEFAULT 2,
  	"spacing" "foxgr"."enum__pages_v_blocks_case_studies_spacing" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_testimonial" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"testimonial_id" integer,
  	"label" varchar,
  	"theme" "foxgr"."enum__pages_v_blocks_testimonial_theme" DEFAULT 'coral',
  	"spacing" "foxgr"."enum__pages_v_blocks_testimonial_spacing" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_insights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"limit" numeric DEFAULT 3,
  	"spacing" "foxgr"."enum__pages_v_blocks_insights_spacing" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_approach_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'How we work',
  	"heading" varchar,
  	"body" varchar,
  	"spacing" "foxgr"."enum__pages_v_blocks_approach_spacing" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_about_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_about" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Who we are',
  	"heading" varchar,
  	"body" varchar,
  	"image_id" integer,
  	"person_name" varchar,
  	"person_title" varchar,
  	"linkedin_url" varchar,
  	"spacing" "foxgr"."enum__pages_v_blocks_about_spacing" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_engagements_offers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"duration" varchar,
  	"pricing" varchar,
  	"description" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"highlight" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_engagements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Working together',
  	"heading" varchar,
  	"body" varchar,
  	"spacing" "foxgr"."enum__pages_v_blocks_engagements_spacing" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_faq_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'FAQ',
  	"heading" varchar DEFAULT 'Common questions.',
  	"spacing" "foxgr"."enum__pages_v_blocks_faq_spacing" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"body" varchar,
  	"button_label" varchar,
  	"button_href" varchar,
  	"spacing" "foxgr"."enum__pages_v_blocks_cta_spacing" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v_version_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_parent_id" integer,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_canonical" varchar,
  	"version_meta_no_index" boolean,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "foxgr"."enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "foxgr"."_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"service_pages_id" integer,
  	"admins_id" integer
  );
  
  CREATE TABLE "foxgr"."redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "foxgr"."enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"type" "foxgr"."enum_redirects_type" NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "foxgr"."redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"service_pages_id" integer,
  	"admins_id" integer
  );
  
  CREATE TABLE "foxgr"."_redirects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_from" varchar NOT NULL,
  	"version_to_type" "foxgr"."enum__redirects_v_version_to_type" DEFAULT 'reference',
  	"version_to_url" varchar,
  	"version_type" "foxgr"."enum__redirects_v_version_type" NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "foxgr"."_redirects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"service_pages_id" integer,
  	"admins_id" integer
  );
  
  CREATE TABLE "foxgr"."payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "foxgr"."enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb NOT NULL,
  	"output" jsonb,
  	"state" "foxgr"."enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb,
  	"parent_task_slug" "foxgr"."enum_payload_jobs_log_parent_task_slug",
  	"parent_task_i_d" varchar
  );
  
  CREATE TABLE "foxgr"."payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"meta" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "foxgr"."enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing_until" timestamp(3) with time zone,
  	"processing_token" varchar,
  	"concurrency_key" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "foxgr"."settings_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "foxgr"."enum_settings_social_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "foxgr"."site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar NOT NULL,
  	"tagline" varchar,
  	"logo_id" integer,
  	"logo_inverse_id" integer,
  	"email" varchar,
  	"location" varchar,
  	"title_template" varchar DEFAULT '%s | Site Name',
  	"default_title" varchar,
  	"default_description" varchar,
  	"default_share_image_id" integer,
  	"allow_indexing" boolean DEFAULT true,
  	"gtm_id" varchar,
  	"head_code" varchar,
  	"body_end_code" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "foxgr"."site_settings_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "foxgr"."_settings_social_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"platform" "foxgr"."enum__settings_social_v_platform" NOT NULL,
  	"url" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_site_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_site_name" varchar NOT NULL,
  	"version_tagline" varchar,
  	"version_logo_id" integer,
  	"version_logo_inverse_id" integer,
  	"version_email" varchar,
  	"version_location" varchar,
  	"version_title_template" varchar DEFAULT '%s | Site Name',
  	"version_default_title" varchar,
  	"version_default_description" varchar,
  	"version_default_share_image_id" integer,
  	"version_allow_indexing" boolean DEFAULT true,
  	"version_gtm_id" varchar,
  	"version_head_code" varchar,
  	"version_body_end_code" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "foxgr"."_site_settings_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer
  );
  
  CREATE TABLE "foxgr"."nav_dd" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "foxgr"."enum_nav_dd_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "foxgr"."nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "foxgr"."enum_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL,
  	"dropdown" "foxgr"."enum_nav_items_dropdown" DEFAULT 'none'
  );
  
  CREATE TABLE "foxgr"."nav_col_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "foxgr"."enum_nav_col_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "foxgr"."nav_cols" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"auto_links" "foxgr"."enum_nav_cols_auto_links" DEFAULT 'none'
  );
  
  CREATE TABLE "foxgr"."nav_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "foxgr"."enum_nav_legal_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "foxgr"."navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_button_show" boolean DEFAULT true,
  	"header_button_link_type" "foxgr"."enum_navigation_header_button_link_type" DEFAULT 'reference',
  	"header_button_link_new_tab" boolean,
  	"header_button_link_url" varchar,
  	"header_button_link_label" varchar,
  	"show_contact" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "foxgr"."navigation_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"service_pages_id" integer,
  	"admins_id" integer
  );
  
  CREATE TABLE "foxgr"."_nav_dd_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "foxgr"."enum__nav_dd_v_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_nav_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "foxgr"."enum__nav_items_v_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL,
  	"dropdown" "foxgr"."enum__nav_items_v_dropdown" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_nav_col_links_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "foxgr"."enum__nav_col_links_v_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_nav_cols_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"auto_links" "foxgr"."enum__nav_cols_v_auto_links" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_nav_legal_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "foxgr"."enum__nav_legal_v_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "foxgr"."_navigation_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_header_button_show" boolean DEFAULT true,
  	"version_header_button_link_type" "foxgr"."enum__navigation_v_version_header_button_link_type" DEFAULT 'reference',
  	"version_header_button_link_new_tab" boolean,
  	"version_header_button_link_url" varchar,
  	"version_header_button_link_label" varchar,
  	"version_show_contact" boolean DEFAULT true,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "foxgr"."_navigation_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"service_pages_id" integer,
  	"admins_id" integer
  );
  
  CREATE TABLE "foxgr"."payload_jobs_stats" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"stats" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "foxgr"."service_pages" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "foxgr"."service_pages" ADD COLUMN "meta_canonical" varchar;
  ALTER TABLE "foxgr"."service_pages" ADD COLUMN "meta_no_index" boolean;
  ALTER TABLE "foxgr"."_service_pages_v" ADD COLUMN "version_meta_image_id" integer;
  ALTER TABLE "foxgr"."_service_pages_v" ADD COLUMN "version_meta_canonical" varchar;
  ALTER TABLE "foxgr"."_service_pages_v" ADD COLUMN "version_meta_no_index" boolean;
  ALTER TABLE "foxgr"."payload_locked_documents_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "foxgr"."payload_locked_documents_rels" ADD COLUMN "redirects_id" integer;
  ALTER TABLE "foxgr"."homepage" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "foxgr"."homepage" ADD COLUMN "meta_canonical" varchar;
  ALTER TABLE "foxgr"."homepage" ADD COLUMN "meta_no_index" boolean;
  ALTER TABLE "foxgr"."_homepage_v" ADD COLUMN "version_meta_image_id" integer;
  ALTER TABLE "foxgr"."_homepage_v" ADD COLUMN "version_meta_canonical" varchar;
  ALTER TABLE "foxgr"."_homepage_v" ADD COLUMN "version_meta_no_index" boolean;
  ALTER TABLE "foxgr"."pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_media_block" ADD CONSTRAINT "pages_blocks_media_block_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_media_block" ADD CONSTRAINT "pages_blocks_media_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_columns_columns" ADD CONSTRAINT "pages_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_columns" ADD CONSTRAINT "pages_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_button_banner_buttons" ADD CONSTRAINT "pages_blocks_button_banner_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages_blocks_button_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_button_banner" ADD CONSTRAINT "pages_blocks_button_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_embed" ADD CONSTRAINT "pages_blocks_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_spacer" ADD CONSTRAINT "pages_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_hero_stats" ADD CONSTRAINT "pages_blocks_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_intro_columns" ADD CONSTRAINT "pages_blocks_intro_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages_blocks_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_intro" ADD CONSTRAINT "pages_blocks_intro_character_image_id_media_id_fk" FOREIGN KEY ("character_image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_intro" ADD CONSTRAINT "pages_blocks_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_image_break" ADD CONSTRAINT "pages_blocks_image_break_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_image_break" ADD CONSTRAINT "pages_blocks_image_break_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_services" ADD CONSTRAINT "pages_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_case_studies" ADD CONSTRAINT "pages_blocks_case_studies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_testimonial" ADD CONSTRAINT "pages_blocks_testimonial_testimonial_id_testimonials_id_fk" FOREIGN KEY ("testimonial_id") REFERENCES "foxgr"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_testimonial" ADD CONSTRAINT "pages_blocks_testimonial_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_insights" ADD CONSTRAINT "pages_blocks_insights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_approach_steps" ADD CONSTRAINT "pages_blocks_approach_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages_blocks_approach"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_approach" ADD CONSTRAINT "pages_blocks_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_about_stats" ADD CONSTRAINT "pages_blocks_about_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages_blocks_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_about" ADD CONSTRAINT "pages_blocks_about_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_about" ADD CONSTRAINT "pages_blocks_about_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_engagements_offers" ADD CONSTRAINT "pages_blocks_engagements_offers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages_blocks_engagements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_engagements" ADD CONSTRAINT "pages_blocks_engagements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_faq_faqs" ADD CONSTRAINT "pages_blocks_faq_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_breadcrumbs" ADD CONSTRAINT "pages_breadcrumbs_doc_id_pages_id_fk" FOREIGN KEY ("doc_id") REFERENCES "foxgr"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_breadcrumbs" ADD CONSTRAINT "pages_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages" ADD CONSTRAINT "pages_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_rels" ADD CONSTRAINT "pages_rels_service_pages_fk" FOREIGN KEY ("service_pages_id") REFERENCES "foxgr"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."pages_rels" ADD CONSTRAINT "pages_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "foxgr"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_media_block" ADD CONSTRAINT "_pages_v_blocks_media_block_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_media_block" ADD CONSTRAINT "_pages_v_blocks_media_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_columns_columns" ADD CONSTRAINT "_pages_v_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_columns" ADD CONSTRAINT "_pages_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_button_banner_buttons" ADD CONSTRAINT "_pages_v_blocks_button_banner_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v_blocks_button_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_button_banner" ADD CONSTRAINT "_pages_v_blocks_button_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_embed" ADD CONSTRAINT "_pages_v_blocks_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_spacer" ADD CONSTRAINT "_pages_v_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_hero_stats" ADD CONSTRAINT "_pages_v_blocks_hero_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_intro_columns" ADD CONSTRAINT "_pages_v_blocks_intro_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v_blocks_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_intro" ADD CONSTRAINT "_pages_v_blocks_intro_character_image_id_media_id_fk" FOREIGN KEY ("character_image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_intro" ADD CONSTRAINT "_pages_v_blocks_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_image_break" ADD CONSTRAINT "_pages_v_blocks_image_break_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_image_break" ADD CONSTRAINT "_pages_v_blocks_image_break_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_services" ADD CONSTRAINT "_pages_v_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_case_studies" ADD CONSTRAINT "_pages_v_blocks_case_studies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_testimonial" ADD CONSTRAINT "_pages_v_blocks_testimonial_testimonial_id_testimonials_id_fk" FOREIGN KEY ("testimonial_id") REFERENCES "foxgr"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_testimonial" ADD CONSTRAINT "_pages_v_blocks_testimonial_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_insights" ADD CONSTRAINT "_pages_v_blocks_insights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_approach_steps" ADD CONSTRAINT "_pages_v_blocks_approach_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v_blocks_approach"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_approach" ADD CONSTRAINT "_pages_v_blocks_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_about_stats" ADD CONSTRAINT "_pages_v_blocks_about_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v_blocks_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_about" ADD CONSTRAINT "_pages_v_blocks_about_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_about" ADD CONSTRAINT "_pages_v_blocks_about_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_engagements_offers" ADD CONSTRAINT "_pages_v_blocks_engagements_offers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v_blocks_engagements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_engagements" ADD CONSTRAINT "_pages_v_blocks_engagements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_faq_faqs" ADD CONSTRAINT "_pages_v_blocks_faq_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_version_breadcrumbs" ADD CONSTRAINT "_pages_v_version_breadcrumbs_doc_id_pages_id_fk" FOREIGN KEY ("doc_id") REFERENCES "foxgr"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_version_breadcrumbs" ADD CONSTRAINT "_pages_v_version_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v" ADD CONSTRAINT "_pages_v_version_parent_id_pages_id_fk" FOREIGN KEY ("version_parent_id") REFERENCES "foxgr"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "foxgr"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_service_pages_fk" FOREIGN KEY ("service_pages_id") REFERENCES "foxgr"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "foxgr"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "foxgr"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."redirects_rels" ADD CONSTRAINT "redirects_rels_service_pages_fk" FOREIGN KEY ("service_pages_id") REFERENCES "foxgr"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."redirects_rels" ADD CONSTRAINT "redirects_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "foxgr"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_redirects_v" ADD CONSTRAINT "_redirects_v_parent_id_redirects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "foxgr"."redirects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_redirects_v_rels" ADD CONSTRAINT "_redirects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "foxgr"."_redirects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_redirects_v_rels" ADD CONSTRAINT "_redirects_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_redirects_v_rels" ADD CONSTRAINT "_redirects_v_rels_service_pages_fk" FOREIGN KEY ("service_pages_id") REFERENCES "foxgr"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_redirects_v_rels" ADD CONSTRAINT "_redirects_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "foxgr"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."settings_social" ADD CONSTRAINT "settings_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."site_settings" ADD CONSTRAINT "site_settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."site_settings" ADD CONSTRAINT "site_settings_logo_inverse_id_media_id_fk" FOREIGN KEY ("logo_inverse_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."site_settings" ADD CONSTRAINT "site_settings_default_share_image_id_media_id_fk" FOREIGN KEY ("default_share_image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."site_settings_rels" ADD CONSTRAINT "site_settings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "foxgr"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."site_settings_rels" ADD CONSTRAINT "site_settings_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "foxgr"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_settings_social_v" ADD CONSTRAINT "_settings_social_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_logo_inverse_id_media_id_fk" FOREIGN KEY ("version_logo_inverse_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_default_share_image_id_media_id_fk" FOREIGN KEY ("version_default_share_image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_site_settings_v_rels" ADD CONSTRAINT "_site_settings_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "foxgr"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_site_settings_v_rels" ADD CONSTRAINT "_site_settings_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "foxgr"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."nav_dd" ADD CONSTRAINT "nav_dd_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."nav_items" ADD CONSTRAINT "nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."nav_col_links" ADD CONSTRAINT "nav_col_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."nav_cols"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."nav_cols" ADD CONSTRAINT "nav_cols_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."nav_legal" ADD CONSTRAINT "nav_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."navigation_rels" ADD CONSTRAINT "navigation_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "foxgr"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."navigation_rels" ADD CONSTRAINT "navigation_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."navigation_rels" ADD CONSTRAINT "navigation_rels_service_pages_fk" FOREIGN KEY ("service_pages_id") REFERENCES "foxgr"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."navigation_rels" ADD CONSTRAINT "navigation_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "foxgr"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_nav_dd_v" ADD CONSTRAINT "_nav_dd_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_nav_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_nav_items_v" ADD CONSTRAINT "_nav_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_nav_col_links_v" ADD CONSTRAINT "_nav_col_links_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_nav_cols_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_nav_cols_v" ADD CONSTRAINT "_nav_cols_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_nav_legal_v" ADD CONSTRAINT "_nav_legal_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "foxgr"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "foxgr"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_service_pages_fk" FOREIGN KEY ("service_pages_id") REFERENCES "foxgr"."service_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."_navigation_v_rels" ADD CONSTRAINT "_navigation_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "foxgr"."admins"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "foxgr"."pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "foxgr"."pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "foxgr"."pages_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_media_block_order_idx" ON "foxgr"."pages_blocks_media_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_media_block_parent_id_idx" ON "foxgr"."pages_blocks_media_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_media_block_path_idx" ON "foxgr"."pages_blocks_media_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_media_block_media_idx" ON "foxgr"."pages_blocks_media_block" USING btree ("media_id");
  CREATE INDEX "pages_blocks_columns_columns_order_idx" ON "foxgr"."pages_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_columns_columns_parent_id_idx" ON "foxgr"."pages_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_columns_order_idx" ON "foxgr"."pages_blocks_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_columns_parent_id_idx" ON "foxgr"."pages_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_columns_path_idx" ON "foxgr"."pages_blocks_columns" USING btree ("_path");
  CREATE INDEX "pages_blocks_button_banner_buttons_order_idx" ON "foxgr"."pages_blocks_button_banner_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_button_banner_buttons_parent_id_idx" ON "foxgr"."pages_blocks_button_banner_buttons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_button_banner_order_idx" ON "foxgr"."pages_blocks_button_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_button_banner_parent_id_idx" ON "foxgr"."pages_blocks_button_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_button_banner_path_idx" ON "foxgr"."pages_blocks_button_banner" USING btree ("_path");
  CREATE INDEX "pages_blocks_embed_order_idx" ON "foxgr"."pages_blocks_embed" USING btree ("_order");
  CREATE INDEX "pages_blocks_embed_parent_id_idx" ON "foxgr"."pages_blocks_embed" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_embed_path_idx" ON "foxgr"."pages_blocks_embed" USING btree ("_path");
  CREATE INDEX "pages_blocks_spacer_order_idx" ON "foxgr"."pages_blocks_spacer" USING btree ("_order");
  CREATE INDEX "pages_blocks_spacer_parent_id_idx" ON "foxgr"."pages_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_spacer_path_idx" ON "foxgr"."pages_blocks_spacer" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_stats_order_idx" ON "foxgr"."pages_blocks_hero_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_stats_parent_id_idx" ON "foxgr"."pages_blocks_hero_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "foxgr"."pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "foxgr"."pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "foxgr"."pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_intro_columns_order_idx" ON "foxgr"."pages_blocks_intro_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_intro_columns_parent_id_idx" ON "foxgr"."pages_blocks_intro_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_intro_order_idx" ON "foxgr"."pages_blocks_intro" USING btree ("_order");
  CREATE INDEX "pages_blocks_intro_parent_id_idx" ON "foxgr"."pages_blocks_intro" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_intro_path_idx" ON "foxgr"."pages_blocks_intro" USING btree ("_path");
  CREATE INDEX "pages_blocks_intro_character_image_idx" ON "foxgr"."pages_blocks_intro" USING btree ("character_image_id");
  CREATE INDEX "pages_blocks_image_break_order_idx" ON "foxgr"."pages_blocks_image_break" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_break_parent_id_idx" ON "foxgr"."pages_blocks_image_break" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_break_path_idx" ON "foxgr"."pages_blocks_image_break" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_break_image_idx" ON "foxgr"."pages_blocks_image_break" USING btree ("image_id");
  CREATE INDEX "pages_blocks_services_order_idx" ON "foxgr"."pages_blocks_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_parent_id_idx" ON "foxgr"."pages_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_path_idx" ON "foxgr"."pages_blocks_services" USING btree ("_path");
  CREATE INDEX "pages_blocks_case_studies_order_idx" ON "foxgr"."pages_blocks_case_studies" USING btree ("_order");
  CREATE INDEX "pages_blocks_case_studies_parent_id_idx" ON "foxgr"."pages_blocks_case_studies" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_case_studies_path_idx" ON "foxgr"."pages_blocks_case_studies" USING btree ("_path");
  CREATE INDEX "pages_blocks_testimonial_order_idx" ON "foxgr"."pages_blocks_testimonial" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonial_parent_id_idx" ON "foxgr"."pages_blocks_testimonial" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonial_path_idx" ON "foxgr"."pages_blocks_testimonial" USING btree ("_path");
  CREATE INDEX "pages_blocks_testimonial_testimonial_idx" ON "foxgr"."pages_blocks_testimonial" USING btree ("testimonial_id");
  CREATE INDEX "pages_blocks_insights_order_idx" ON "foxgr"."pages_blocks_insights" USING btree ("_order");
  CREATE INDEX "pages_blocks_insights_parent_id_idx" ON "foxgr"."pages_blocks_insights" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_insights_path_idx" ON "foxgr"."pages_blocks_insights" USING btree ("_path");
  CREATE INDEX "pages_blocks_approach_steps_order_idx" ON "foxgr"."pages_blocks_approach_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_approach_steps_parent_id_idx" ON "foxgr"."pages_blocks_approach_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_approach_order_idx" ON "foxgr"."pages_blocks_approach" USING btree ("_order");
  CREATE INDEX "pages_blocks_approach_parent_id_idx" ON "foxgr"."pages_blocks_approach" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_approach_path_idx" ON "foxgr"."pages_blocks_approach" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_stats_order_idx" ON "foxgr"."pages_blocks_about_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_stats_parent_id_idx" ON "foxgr"."pages_blocks_about_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_order_idx" ON "foxgr"."pages_blocks_about" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_parent_id_idx" ON "foxgr"."pages_blocks_about" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_path_idx" ON "foxgr"."pages_blocks_about" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_image_idx" ON "foxgr"."pages_blocks_about" USING btree ("image_id");
  CREATE INDEX "pages_blocks_engagements_offers_order_idx" ON "foxgr"."pages_blocks_engagements_offers" USING btree ("_order");
  CREATE INDEX "pages_blocks_engagements_offers_parent_id_idx" ON "foxgr"."pages_blocks_engagements_offers" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_engagements_order_idx" ON "foxgr"."pages_blocks_engagements" USING btree ("_order");
  CREATE INDEX "pages_blocks_engagements_parent_id_idx" ON "foxgr"."pages_blocks_engagements" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_engagements_path_idx" ON "foxgr"."pages_blocks_engagements" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_faqs_order_idx" ON "foxgr"."pages_blocks_faq_faqs" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_faqs_parent_id_idx" ON "foxgr"."pages_blocks_faq_faqs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "foxgr"."pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "foxgr"."pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "foxgr"."pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "foxgr"."pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "foxgr"."pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "foxgr"."pages_blocks_cta" USING btree ("_path");
  CREATE INDEX "pages_breadcrumbs_order_idx" ON "foxgr"."pages_breadcrumbs" USING btree ("_order");
  CREATE INDEX "pages_breadcrumbs_parent_id_idx" ON "foxgr"."pages_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "pages_breadcrumbs_doc_idx" ON "foxgr"."pages_breadcrumbs" USING btree ("doc_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "foxgr"."pages" USING btree ("slug");
  CREATE INDEX "pages_parent_idx" ON "foxgr"."pages" USING btree ("parent_id");
  CREATE INDEX "pages_meta_meta_image_idx" ON "foxgr"."pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "foxgr"."pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "foxgr"."pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "foxgr"."pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "foxgr"."pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "foxgr"."pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "foxgr"."pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "foxgr"."pages_rels" USING btree ("pages_id");
  CREATE INDEX "pages_rels_service_pages_id_idx" ON "foxgr"."pages_rels" USING btree ("service_pages_id");
  CREATE INDEX "pages_rels_admins_id_idx" ON "foxgr"."pages_rels" USING btree ("admins_id");
  CREATE INDEX "_pages_v_blocks_rich_text_order_idx" ON "foxgr"."_pages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_parent_id_idx" ON "foxgr"."_pages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_path_idx" ON "foxgr"."_pages_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_media_block_order_idx" ON "foxgr"."_pages_v_blocks_media_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_media_block_parent_id_idx" ON "foxgr"."_pages_v_blocks_media_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_media_block_path_idx" ON "foxgr"."_pages_v_blocks_media_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_media_block_media_idx" ON "foxgr"."_pages_v_blocks_media_block" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_columns_columns_order_idx" ON "foxgr"."_pages_v_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_columns_columns_parent_id_idx" ON "foxgr"."_pages_v_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_columns_order_idx" ON "foxgr"."_pages_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_columns_parent_id_idx" ON "foxgr"."_pages_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_columns_path_idx" ON "foxgr"."_pages_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_button_banner_buttons_order_idx" ON "foxgr"."_pages_v_blocks_button_banner_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_button_banner_buttons_parent_id_idx" ON "foxgr"."_pages_v_blocks_button_banner_buttons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_button_banner_order_idx" ON "foxgr"."_pages_v_blocks_button_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_button_banner_parent_id_idx" ON "foxgr"."_pages_v_blocks_button_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_button_banner_path_idx" ON "foxgr"."_pages_v_blocks_button_banner" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_embed_order_idx" ON "foxgr"."_pages_v_blocks_embed" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_embed_parent_id_idx" ON "foxgr"."_pages_v_blocks_embed" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_embed_path_idx" ON "foxgr"."_pages_v_blocks_embed" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_spacer_order_idx" ON "foxgr"."_pages_v_blocks_spacer" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_spacer_parent_id_idx" ON "foxgr"."_pages_v_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_spacer_path_idx" ON "foxgr"."_pages_v_blocks_spacer" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_stats_order_idx" ON "foxgr"."_pages_v_blocks_hero_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_stats_parent_id_idx" ON "foxgr"."_pages_v_blocks_hero_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "foxgr"."_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "foxgr"."_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "foxgr"."_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_intro_columns_order_idx" ON "foxgr"."_pages_v_blocks_intro_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_intro_columns_parent_id_idx" ON "foxgr"."_pages_v_blocks_intro_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_intro_order_idx" ON "foxgr"."_pages_v_blocks_intro" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_intro_parent_id_idx" ON "foxgr"."_pages_v_blocks_intro" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_intro_path_idx" ON "foxgr"."_pages_v_blocks_intro" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_intro_character_image_idx" ON "foxgr"."_pages_v_blocks_intro" USING btree ("character_image_id");
  CREATE INDEX "_pages_v_blocks_image_break_order_idx" ON "foxgr"."_pages_v_blocks_image_break" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_break_parent_id_idx" ON "foxgr"."_pages_v_blocks_image_break" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_break_path_idx" ON "foxgr"."_pages_v_blocks_image_break" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_break_image_idx" ON "foxgr"."_pages_v_blocks_image_break" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_services_order_idx" ON "foxgr"."_pages_v_blocks_services" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_services_parent_id_idx" ON "foxgr"."_pages_v_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_services_path_idx" ON "foxgr"."_pages_v_blocks_services" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_case_studies_order_idx" ON "foxgr"."_pages_v_blocks_case_studies" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_case_studies_parent_id_idx" ON "foxgr"."_pages_v_blocks_case_studies" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_case_studies_path_idx" ON "foxgr"."_pages_v_blocks_case_studies" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_testimonial_order_idx" ON "foxgr"."_pages_v_blocks_testimonial" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_testimonial_parent_id_idx" ON "foxgr"."_pages_v_blocks_testimonial" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonial_path_idx" ON "foxgr"."_pages_v_blocks_testimonial" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_testimonial_testimonial_idx" ON "foxgr"."_pages_v_blocks_testimonial" USING btree ("testimonial_id");
  CREATE INDEX "_pages_v_blocks_insights_order_idx" ON "foxgr"."_pages_v_blocks_insights" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_insights_parent_id_idx" ON "foxgr"."_pages_v_blocks_insights" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_insights_path_idx" ON "foxgr"."_pages_v_blocks_insights" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_approach_steps_order_idx" ON "foxgr"."_pages_v_blocks_approach_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_approach_steps_parent_id_idx" ON "foxgr"."_pages_v_blocks_approach_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_approach_order_idx" ON "foxgr"."_pages_v_blocks_approach" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_approach_parent_id_idx" ON "foxgr"."_pages_v_blocks_approach" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_approach_path_idx" ON "foxgr"."_pages_v_blocks_approach" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_stats_order_idx" ON "foxgr"."_pages_v_blocks_about_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_stats_parent_id_idx" ON "foxgr"."_pages_v_blocks_about_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_order_idx" ON "foxgr"."_pages_v_blocks_about" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_parent_id_idx" ON "foxgr"."_pages_v_blocks_about" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_path_idx" ON "foxgr"."_pages_v_blocks_about" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_image_idx" ON "foxgr"."_pages_v_blocks_about" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_engagements_offers_order_idx" ON "foxgr"."_pages_v_blocks_engagements_offers" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_engagements_offers_parent_id_idx" ON "foxgr"."_pages_v_blocks_engagements_offers" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_engagements_order_idx" ON "foxgr"."_pages_v_blocks_engagements" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_engagements_parent_id_idx" ON "foxgr"."_pages_v_blocks_engagements" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_engagements_path_idx" ON "foxgr"."_pages_v_blocks_engagements" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_faqs_order_idx" ON "foxgr"."_pages_v_blocks_faq_faqs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_faqs_parent_id_idx" ON "foxgr"."_pages_v_blocks_faq_faqs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "foxgr"."_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "foxgr"."_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "foxgr"."_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "foxgr"."_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "foxgr"."_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "foxgr"."_pages_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_version_breadcrumbs_order_idx" ON "foxgr"."_pages_v_version_breadcrumbs" USING btree ("_order");
  CREATE INDEX "_pages_v_version_breadcrumbs_parent_id_idx" ON "foxgr"."_pages_v_version_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_breadcrumbs_doc_idx" ON "foxgr"."_pages_v_version_breadcrumbs" USING btree ("doc_id");
  CREATE INDEX "_pages_v_parent_idx" ON "foxgr"."_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "foxgr"."_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_parent_idx" ON "foxgr"."_pages_v" USING btree ("version_parent_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "foxgr"."_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "foxgr"."_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "foxgr"."_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "foxgr"."_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "foxgr"."_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "foxgr"."_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "foxgr"."_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "foxgr"."_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_rels_order_idx" ON "foxgr"."_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "foxgr"."_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "foxgr"."_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "foxgr"."_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_rels_service_pages_id_idx" ON "foxgr"."_pages_v_rels" USING btree ("service_pages_id");
  CREATE INDEX "_pages_v_rels_admins_id_idx" ON "foxgr"."_pages_v_rels" USING btree ("admins_id");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "foxgr"."redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "foxgr"."redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "foxgr"."redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "foxgr"."redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "foxgr"."redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "foxgr"."redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "foxgr"."redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_service_pages_id_idx" ON "foxgr"."redirects_rels" USING btree ("service_pages_id");
  CREATE INDEX "redirects_rels_admins_id_idx" ON "foxgr"."redirects_rels" USING btree ("admins_id");
  CREATE INDEX "_redirects_v_parent_idx" ON "foxgr"."_redirects_v" USING btree ("parent_id");
  CREATE INDEX "_redirects_v_version_version_from_idx" ON "foxgr"."_redirects_v" USING btree ("version_from");
  CREATE INDEX "_redirects_v_version_version_updated_at_idx" ON "foxgr"."_redirects_v" USING btree ("version_updated_at");
  CREATE INDEX "_redirects_v_version_version_created_at_idx" ON "foxgr"."_redirects_v" USING btree ("version_created_at");
  CREATE INDEX "_redirects_v_created_at_idx" ON "foxgr"."_redirects_v" USING btree ("created_at");
  CREATE INDEX "_redirects_v_updated_at_idx" ON "foxgr"."_redirects_v" USING btree ("updated_at");
  CREATE INDEX "_redirects_v_rels_order_idx" ON "foxgr"."_redirects_v_rels" USING btree ("order");
  CREATE INDEX "_redirects_v_rels_parent_idx" ON "foxgr"."_redirects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_redirects_v_rels_path_idx" ON "foxgr"."_redirects_v_rels" USING btree ("path");
  CREATE INDEX "_redirects_v_rels_pages_id_idx" ON "foxgr"."_redirects_v_rels" USING btree ("pages_id");
  CREATE INDEX "_redirects_v_rels_service_pages_id_idx" ON "foxgr"."_redirects_v_rels" USING btree ("service_pages_id");
  CREATE INDEX "_redirects_v_rels_admins_id_idx" ON "foxgr"."_redirects_v_rels" USING btree ("admins_id");
  CREATE INDEX "payload_jobs_log_order_idx" ON "foxgr"."payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "foxgr"."payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "foxgr"."payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "foxgr"."payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "foxgr"."payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "foxgr"."payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "foxgr"."payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "foxgr"."payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_until_idx" ON "foxgr"."payload_jobs" USING btree ("processing_until");
  CREATE INDEX "payload_jobs_concurrency_key_idx" ON "foxgr"."payload_jobs" USING btree ("concurrency_key");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "foxgr"."payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "foxgr"."payload_jobs" USING btree ("created_at");
  CREATE INDEX "settings_social_order_idx" ON "foxgr"."settings_social" USING btree ("_order");
  CREATE INDEX "settings_social_parent_id_idx" ON "foxgr"."settings_social" USING btree ("_parent_id");
  CREATE INDEX "site_settings_logo_idx" ON "foxgr"."site_settings" USING btree ("logo_id");
  CREATE INDEX "site_settings_logo_inverse_idx" ON "foxgr"."site_settings" USING btree ("logo_inverse_id");
  CREATE INDEX "site_settings_default_share_image_idx" ON "foxgr"."site_settings" USING btree ("default_share_image_id");
  CREATE INDEX "site_settings_rels_order_idx" ON "foxgr"."site_settings_rels" USING btree ("order");
  CREATE INDEX "site_settings_rels_parent_idx" ON "foxgr"."site_settings_rels" USING btree ("parent_id");
  CREATE INDEX "site_settings_rels_path_idx" ON "foxgr"."site_settings_rels" USING btree ("path");
  CREATE INDEX "site_settings_rels_admins_id_idx" ON "foxgr"."site_settings_rels" USING btree ("admins_id");
  CREATE INDEX "_settings_social_v_order_idx" ON "foxgr"."_settings_social_v" USING btree ("_order");
  CREATE INDEX "_settings_social_v_parent_id_idx" ON "foxgr"."_settings_social_v" USING btree ("_parent_id");
  CREATE INDEX "_site_settings_v_version_version_logo_idx" ON "foxgr"."_site_settings_v" USING btree ("version_logo_id");
  CREATE INDEX "_site_settings_v_version_version_logo_inverse_idx" ON "foxgr"."_site_settings_v" USING btree ("version_logo_inverse_id");
  CREATE INDEX "_site_settings_v_version_version_default_share_image_idx" ON "foxgr"."_site_settings_v" USING btree ("version_default_share_image_id");
  CREATE INDEX "_site_settings_v_created_at_idx" ON "foxgr"."_site_settings_v" USING btree ("created_at");
  CREATE INDEX "_site_settings_v_updated_at_idx" ON "foxgr"."_site_settings_v" USING btree ("updated_at");
  CREATE INDEX "_site_settings_v_rels_order_idx" ON "foxgr"."_site_settings_v_rels" USING btree ("order");
  CREATE INDEX "_site_settings_v_rels_parent_idx" ON "foxgr"."_site_settings_v_rels" USING btree ("parent_id");
  CREATE INDEX "_site_settings_v_rels_path_idx" ON "foxgr"."_site_settings_v_rels" USING btree ("path");
  CREATE INDEX "_site_settings_v_rels_admins_id_idx" ON "foxgr"."_site_settings_v_rels" USING btree ("admins_id");
  CREATE INDEX "nav_dd_order_idx" ON "foxgr"."nav_dd" USING btree ("_order");
  CREATE INDEX "nav_dd_parent_id_idx" ON "foxgr"."nav_dd" USING btree ("_parent_id");
  CREATE INDEX "nav_items_order_idx" ON "foxgr"."nav_items" USING btree ("_order");
  CREATE INDEX "nav_items_parent_id_idx" ON "foxgr"."nav_items" USING btree ("_parent_id");
  CREATE INDEX "nav_col_links_order_idx" ON "foxgr"."nav_col_links" USING btree ("_order");
  CREATE INDEX "nav_col_links_parent_id_idx" ON "foxgr"."nav_col_links" USING btree ("_parent_id");
  CREATE INDEX "nav_cols_order_idx" ON "foxgr"."nav_cols" USING btree ("_order");
  CREATE INDEX "nav_cols_parent_id_idx" ON "foxgr"."nav_cols" USING btree ("_parent_id");
  CREATE INDEX "nav_legal_order_idx" ON "foxgr"."nav_legal" USING btree ("_order");
  CREATE INDEX "nav_legal_parent_id_idx" ON "foxgr"."nav_legal" USING btree ("_parent_id");
  CREATE INDEX "navigation_rels_order_idx" ON "foxgr"."navigation_rels" USING btree ("order");
  CREATE INDEX "navigation_rels_parent_idx" ON "foxgr"."navigation_rels" USING btree ("parent_id");
  CREATE INDEX "navigation_rels_path_idx" ON "foxgr"."navigation_rels" USING btree ("path");
  CREATE INDEX "navigation_rels_pages_id_idx" ON "foxgr"."navigation_rels" USING btree ("pages_id");
  CREATE INDEX "navigation_rels_service_pages_id_idx" ON "foxgr"."navigation_rels" USING btree ("service_pages_id");
  CREATE INDEX "navigation_rels_admins_id_idx" ON "foxgr"."navigation_rels" USING btree ("admins_id");
  CREATE INDEX "_nav_dd_v_order_idx" ON "foxgr"."_nav_dd_v" USING btree ("_order");
  CREATE INDEX "_nav_dd_v_parent_id_idx" ON "foxgr"."_nav_dd_v" USING btree ("_parent_id");
  CREATE INDEX "_nav_items_v_order_idx" ON "foxgr"."_nav_items_v" USING btree ("_order");
  CREATE INDEX "_nav_items_v_parent_id_idx" ON "foxgr"."_nav_items_v" USING btree ("_parent_id");
  CREATE INDEX "_nav_col_links_v_order_idx" ON "foxgr"."_nav_col_links_v" USING btree ("_order");
  CREATE INDEX "_nav_col_links_v_parent_id_idx" ON "foxgr"."_nav_col_links_v" USING btree ("_parent_id");
  CREATE INDEX "_nav_cols_v_order_idx" ON "foxgr"."_nav_cols_v" USING btree ("_order");
  CREATE INDEX "_nav_cols_v_parent_id_idx" ON "foxgr"."_nav_cols_v" USING btree ("_parent_id");
  CREATE INDEX "_nav_legal_v_order_idx" ON "foxgr"."_nav_legal_v" USING btree ("_order");
  CREATE INDEX "_nav_legal_v_parent_id_idx" ON "foxgr"."_nav_legal_v" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_created_at_idx" ON "foxgr"."_navigation_v" USING btree ("created_at");
  CREATE INDEX "_navigation_v_updated_at_idx" ON "foxgr"."_navigation_v" USING btree ("updated_at");
  CREATE INDEX "_navigation_v_rels_order_idx" ON "foxgr"."_navigation_v_rels" USING btree ("order");
  CREATE INDEX "_navigation_v_rels_parent_idx" ON "foxgr"."_navigation_v_rels" USING btree ("parent_id");
  CREATE INDEX "_navigation_v_rels_path_idx" ON "foxgr"."_navigation_v_rels" USING btree ("path");
  CREATE INDEX "_navigation_v_rels_pages_id_idx" ON "foxgr"."_navigation_v_rels" USING btree ("pages_id");
  CREATE INDEX "_navigation_v_rels_service_pages_id_idx" ON "foxgr"."_navigation_v_rels" USING btree ("service_pages_id");
  CREATE INDEX "_navigation_v_rels_admins_id_idx" ON "foxgr"."_navigation_v_rels" USING btree ("admins_id");
  ALTER TABLE "foxgr"."service_pages" ADD CONSTRAINT "service_pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_service_pages_v" ADD CONSTRAINT "_service_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "foxgr"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "foxgr"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "foxgr"."homepage" ADD CONSTRAINT "homepage_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "foxgr"."_homepage_v" ADD CONSTRAINT "_homepage_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "foxgr"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "service_pages_meta_meta_image_idx" ON "foxgr"."service_pages" USING btree ("meta_image_id");
  CREATE INDEX "_service_pages_v_version_meta_version_meta_image_idx" ON "foxgr"."_service_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "foxgr"."payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "foxgr"."payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "homepage_meta_meta_image_idx" ON "foxgr"."homepage" USING btree ("meta_image_id");
  CREATE INDEX "_homepage_v_version_meta_version_meta_image_idx" ON "foxgr"."_homepage_v" USING btree ("version_meta_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "foxgr"."pages_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_media_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_button_banner_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_button_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_embed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_hero_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_intro_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_image_break" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_case_studies" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_testimonial" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_insights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_approach_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_approach" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_about_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_about" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_engagements_offers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_engagements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_faq_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_breadcrumbs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_media_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_button_banner_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_button_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_embed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_spacer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_hero_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_intro_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_image_break" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_case_studies" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_testimonial" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_insights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_approach_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_approach" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_about_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_about" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_engagements_offers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_engagements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_faq_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_blocks_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_version_breadcrumbs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_pages_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."redirects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."redirects_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_redirects_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_redirects_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."payload_jobs_log" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."payload_jobs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."settings_social" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."site_settings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."site_settings_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_settings_social_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_site_settings_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_site_settings_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."nav_dd" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."nav_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."nav_col_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."nav_cols" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."nav_legal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."navigation" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."navigation_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_nav_dd_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_nav_items_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_nav_col_links_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_nav_cols_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_nav_legal_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_navigation_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."_navigation_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "foxgr"."payload_jobs_stats" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "foxgr"."pages_blocks_rich_text" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_media_block" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_columns_columns" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_columns" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_button_banner_buttons" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_button_banner" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_embed" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_spacer" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_hero_stats" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_hero" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_intro_columns" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_intro" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_image_break" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_services" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_case_studies" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_testimonial" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_insights" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_approach_steps" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_approach" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_about_stats" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_about" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_engagements_offers" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_engagements" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_faq_faqs" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_faq" CASCADE;
  DROP TABLE "foxgr"."pages_blocks_cta" CASCADE;
  DROP TABLE "foxgr"."pages_breadcrumbs" CASCADE;
  DROP TABLE "foxgr"."pages" CASCADE;
  DROP TABLE "foxgr"."pages_rels" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_rich_text" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_media_block" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_columns_columns" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_columns" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_button_banner_buttons" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_button_banner" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_embed" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_spacer" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_hero_stats" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_hero" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_intro_columns" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_intro" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_image_break" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_services" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_case_studies" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_testimonial" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_insights" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_approach_steps" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_approach" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_about_stats" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_about" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_engagements_offers" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_engagements" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_faq_faqs" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_faq" CASCADE;
  DROP TABLE "foxgr"."_pages_v_blocks_cta" CASCADE;
  DROP TABLE "foxgr"."_pages_v_version_breadcrumbs" CASCADE;
  DROP TABLE "foxgr"."_pages_v" CASCADE;
  DROP TABLE "foxgr"."_pages_v_rels" CASCADE;
  DROP TABLE "foxgr"."redirects" CASCADE;
  DROP TABLE "foxgr"."redirects_rels" CASCADE;
  DROP TABLE "foxgr"."_redirects_v" CASCADE;
  DROP TABLE "foxgr"."_redirects_v_rels" CASCADE;
  DROP TABLE "foxgr"."payload_jobs_log" CASCADE;
  DROP TABLE "foxgr"."payload_jobs" CASCADE;
  DROP TABLE "foxgr"."settings_social" CASCADE;
  DROP TABLE "foxgr"."site_settings" CASCADE;
  DROP TABLE "foxgr"."site_settings_rels" CASCADE;
  DROP TABLE "foxgr"."_settings_social_v" CASCADE;
  DROP TABLE "foxgr"."_site_settings_v" CASCADE;
  DROP TABLE "foxgr"."_site_settings_v_rels" CASCADE;
  DROP TABLE "foxgr"."nav_dd" CASCADE;
  DROP TABLE "foxgr"."nav_items" CASCADE;
  DROP TABLE "foxgr"."nav_col_links" CASCADE;
  DROP TABLE "foxgr"."nav_cols" CASCADE;
  DROP TABLE "foxgr"."nav_legal" CASCADE;
  DROP TABLE "foxgr"."navigation" CASCADE;
  DROP TABLE "foxgr"."navigation_rels" CASCADE;
  DROP TABLE "foxgr"."_nav_dd_v" CASCADE;
  DROP TABLE "foxgr"."_nav_items_v" CASCADE;
  DROP TABLE "foxgr"."_nav_col_links_v" CASCADE;
  DROP TABLE "foxgr"."_nav_cols_v" CASCADE;
  DROP TABLE "foxgr"."_nav_legal_v" CASCADE;
  DROP TABLE "foxgr"."_navigation_v" CASCADE;
  DROP TABLE "foxgr"."_navigation_v_rels" CASCADE;
  DROP TABLE "foxgr"."payload_jobs_stats" CASCADE;
  ALTER TABLE "foxgr"."service_pages" DROP CONSTRAINT "service_pages_meta_image_id_media_id_fk";
  
  ALTER TABLE "foxgr"."_service_pages_v" DROP CONSTRAINT "_service_pages_v_version_meta_image_id_media_id_fk";
  
  ALTER TABLE "foxgr"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pages_fk";
  
  ALTER TABLE "foxgr"."payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_redirects_fk";
  
  ALTER TABLE "foxgr"."homepage" DROP CONSTRAINT "homepage_meta_image_id_media_id_fk";
  
  ALTER TABLE "foxgr"."_homepage_v" DROP CONSTRAINT "_homepage_v_version_meta_image_id_media_id_fk";
  
  DROP INDEX "foxgr"."service_pages_meta_meta_image_idx";
  DROP INDEX "foxgr"."_service_pages_v_version_meta_version_meta_image_idx";
  DROP INDEX "foxgr"."payload_locked_documents_rels_pages_id_idx";
  DROP INDEX "foxgr"."payload_locked_documents_rels_redirects_id_idx";
  DROP INDEX "foxgr"."homepage_meta_meta_image_idx";
  DROP INDEX "foxgr"."_homepage_v_version_meta_version_meta_image_idx";
  ALTER TABLE "foxgr"."service_pages" DROP COLUMN "meta_image_id";
  ALTER TABLE "foxgr"."service_pages" DROP COLUMN "meta_canonical";
  ALTER TABLE "foxgr"."service_pages" DROP COLUMN "meta_no_index";
  ALTER TABLE "foxgr"."_service_pages_v" DROP COLUMN "version_meta_image_id";
  ALTER TABLE "foxgr"."_service_pages_v" DROP COLUMN "version_meta_canonical";
  ALTER TABLE "foxgr"."_service_pages_v" DROP COLUMN "version_meta_no_index";
  ALTER TABLE "foxgr"."payload_locked_documents_rels" DROP COLUMN "pages_id";
  ALTER TABLE "foxgr"."payload_locked_documents_rels" DROP COLUMN "redirects_id";
  ALTER TABLE "foxgr"."homepage" DROP COLUMN "meta_image_id";
  ALTER TABLE "foxgr"."homepage" DROP COLUMN "meta_canonical";
  ALTER TABLE "foxgr"."homepage" DROP COLUMN "meta_no_index";
  ALTER TABLE "foxgr"."_homepage_v" DROP COLUMN "version_meta_image_id";
  ALTER TABLE "foxgr"."_homepage_v" DROP COLUMN "version_meta_canonical";
  ALTER TABLE "foxgr"."_homepage_v" DROP COLUMN "version_meta_no_index";
  DROP TYPE "foxgr"."enum_pages_blocks_rich_text_width";
  DROP TYPE "foxgr"."enum_pages_blocks_rich_text_background";
  DROP TYPE "foxgr"."enum_pages_blocks_rich_text_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_media_block_size";
  DROP TYPE "foxgr"."enum_pages_blocks_media_block_background";
  DROP TYPE "foxgr"."enum_pages_blocks_media_block_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_columns_columns_link_type";
  DROP TYPE "foxgr"."enum_pages_blocks_columns_background";
  DROP TYPE "foxgr"."enum_pages_blocks_columns_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_button_banner_buttons_link_type";
  DROP TYPE "foxgr"."enum_pages_blocks_button_banner_background";
  DROP TYPE "foxgr"."enum_pages_blocks_button_banner_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_embed_max_width";
  DROP TYPE "foxgr"."enum_pages_blocks_embed_background";
  DROP TYPE "foxgr"."enum_pages_blocks_embed_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_spacer_size";
  DROP TYPE "foxgr"."enum_pages_blocks_spacer_background";
  DROP TYPE "foxgr"."enum_pages_blocks_intro_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_image_break_overlay";
  DROP TYPE "foxgr"."enum_pages_blocks_services_theme";
  DROP TYPE "foxgr"."enum_pages_blocks_services_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_case_studies_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_testimonial_theme";
  DROP TYPE "foxgr"."enum_pages_blocks_testimonial_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_insights_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_approach_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_about_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_engagements_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_faq_spacing";
  DROP TYPE "foxgr"."enum_pages_blocks_cta_spacing";
  DROP TYPE "foxgr"."enum_pages_status";
  DROP TYPE "foxgr"."enum__pages_v_blocks_rich_text_width";
  DROP TYPE "foxgr"."enum__pages_v_blocks_rich_text_background";
  DROP TYPE "foxgr"."enum__pages_v_blocks_rich_text_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_media_block_size";
  DROP TYPE "foxgr"."enum__pages_v_blocks_media_block_background";
  DROP TYPE "foxgr"."enum__pages_v_blocks_media_block_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_columns_columns_link_type";
  DROP TYPE "foxgr"."enum__pages_v_blocks_columns_background";
  DROP TYPE "foxgr"."enum__pages_v_blocks_columns_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_button_banner_buttons_link_type";
  DROP TYPE "foxgr"."enum__pages_v_blocks_button_banner_background";
  DROP TYPE "foxgr"."enum__pages_v_blocks_button_banner_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_embed_max_width";
  DROP TYPE "foxgr"."enum__pages_v_blocks_embed_background";
  DROP TYPE "foxgr"."enum__pages_v_blocks_embed_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_spacer_size";
  DROP TYPE "foxgr"."enum__pages_v_blocks_spacer_background";
  DROP TYPE "foxgr"."enum__pages_v_blocks_intro_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_image_break_overlay";
  DROP TYPE "foxgr"."enum__pages_v_blocks_services_theme";
  DROP TYPE "foxgr"."enum__pages_v_blocks_services_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_case_studies_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_testimonial_theme";
  DROP TYPE "foxgr"."enum__pages_v_blocks_testimonial_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_insights_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_approach_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_about_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_engagements_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_faq_spacing";
  DROP TYPE "foxgr"."enum__pages_v_blocks_cta_spacing";
  DROP TYPE "foxgr"."enum__pages_v_version_status";
  DROP TYPE "foxgr"."enum_redirects_to_type";
  DROP TYPE "foxgr"."enum_redirects_type";
  DROP TYPE "foxgr"."enum__redirects_v_version_to_type";
  DROP TYPE "foxgr"."enum__redirects_v_version_type";
  DROP TYPE "foxgr"."enum_payload_jobs_log_task_slug";
  DROP TYPE "foxgr"."enum_payload_jobs_log_state";
  DROP TYPE "foxgr"."enum_payload_jobs_log_parent_task_slug";
  DROP TYPE "foxgr"."enum_payload_jobs_task_slug";
  DROP TYPE "foxgr"."enum_settings_social_platform";
  DROP TYPE "foxgr"."enum__settings_social_v_platform";
  DROP TYPE "foxgr"."enum_nav_dd_link_type";
  DROP TYPE "foxgr"."enum_nav_items_link_type";
  DROP TYPE "foxgr"."enum_nav_items_dropdown";
  DROP TYPE "foxgr"."enum_nav_col_links_link_type";
  DROP TYPE "foxgr"."enum_nav_cols_auto_links";
  DROP TYPE "foxgr"."enum_nav_legal_link_type";
  DROP TYPE "foxgr"."enum_navigation_header_button_link_type";
  DROP TYPE "foxgr"."enum__nav_dd_v_link_type";
  DROP TYPE "foxgr"."enum__nav_items_v_link_type";
  DROP TYPE "foxgr"."enum__nav_items_v_dropdown";
  DROP TYPE "foxgr"."enum__nav_col_links_v_link_type";
  DROP TYPE "foxgr"."enum__nav_cols_v_auto_links";
  DROP TYPE "foxgr"."enum__nav_legal_v_link_type";
  DROP TYPE "foxgr"."enum__navigation_v_version_header_button_link_type";`)
}
