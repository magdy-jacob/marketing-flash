export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          id: string
          full_name: string | null
          email: string | null
          role: string
          is_active: boolean
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id: string
          full_name?: string | null
          email?: string | null
          role?: string
          is_active?: boolean
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          full_name?: string | null
          email?: string | null
          role?: string
          is_active?: boolean
          created_at?: string | null
          updated_at?: string | null
        }
      }
      site_settings: {
        Row: {
          id: string
          key: string
          value: Json | null
          description: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          key: string
          value?: Json | null
          description?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          key?: string
          value?: Json | null
          description?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      pages: {
        Row: {
          id: string
          slug: string
          page_type: string
          is_published: boolean | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          slug: string
          page_type: string
          is_published?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          slug?: string
          page_type?: string
          is_published?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      page_translations: {
        Row: {
          id: string
          page_id: string | null
          locale: string
          title: string | null
          description: string | null
          seo_title: string | null
          seo_description: string | null
          seo_keywords: string | null
          canonical_url: string | null
          og_title: string | null
          og_description: string | null
          og_image: string | null
          content: Json | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          page_id?: string | null
          locale: string
          title?: string | null
          description?: string | null
          seo_title?: string | null
          seo_description?: string | null
          seo_keywords?: string | null
          canonical_url?: string | null
          og_title?: string | null
          og_description?: string | null
          og_image?: string | null
          content?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          page_id?: string | null
          locale?: string
          title?: string | null
          description?: string | null
          seo_title?: string | null
          seo_description?: string | null
          seo_keywords?: string | null
          canonical_url?: string | null
          og_title?: string | null
          og_description?: string | null
          og_image?: string | null
          content?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      sections: {
        Row: {
          id: string
          page_id: string | null
          section_key: string
          section_type: string
          sort_order: number | null
          is_visible: boolean | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          page_id?: string | null
          section_key: string
          section_type: string
          sort_order?: number | null
          is_visible?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          page_id?: string | null
          section_key?: string
          section_type?: string
          sort_order?: number | null
          is_visible?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      section_translations: {
        Row: {
          id: string
          section_id: string | null
          locale: string
          content: Json
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          section_id?: string | null
          locale: string
          content?: Json
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          section_id?: string | null
          locale?: string
          content?: Json
          created_at?: string | null
          updated_at?: string | null
        }
      }
      projects: {
        Row: {
          id: string
          slug: string
          status: string | null
          featured: boolean | null
          sort_order: number | null
          client_name: string | null
          project_year: number | null
          category: string | null
          cover_image_url: string | null
          published_at: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          slug: string
          status?: string | null
          featured?: boolean | null
          sort_order?: number | null
          client_name?: string | null
          project_year?: number | null
          category?: string | null
          cover_image_url?: string | null
          published_at?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          slug?: string
          status?: string | null
          featured?: boolean | null
          sort_order?: number | null
          client_name?: string | null
          project_year?: number | null
          category?: string | null
          cover_image_url?: string | null
          published_at?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      project_translations: {
        Row: {
          id: string
          project_id: string | null
          locale: string
          title: string
          short_description: string | null
          description: string | null
          challenge: string | null
          solution: string | null
          results: string | null
          testimonial: string | null
          testimonial_author: string | null
          content: Json | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          project_id?: string | null
          locale: string
          title: string
          short_description?: string | null
          description?: string | null
          challenge?: string | null
          solution?: string | null
          results?: string | null
          testimonial?: string | null
          testimonial_author?: string | null
          content?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          project_id?: string | null
          locale?: string
          title?: string
          short_description?: string | null
          description?: string | null
          challenge?: string | null
          solution?: string | null
          results?: string | null
          testimonial?: string | null
          testimonial_author?: string | null
          content?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      project_media: {
        Row: {
          id: string
          project_id: string | null
          media_type: string
          storage_path: string
          public_url: string | null
          alt_ar: string | null
          alt_en: string | null
          sort_order: number | null
          created_at: string | null
        }
        Insert: {
          id?: string
          project_id?: string | null
          media_type: string
          storage_path: string
          public_url?: string | null
          alt_ar?: string | null
          alt_en?: string | null
          sort_order?: number | null
          created_at?: string | null
        }
        Update: {
          id?: string
          project_id?: string | null
          media_type?: string
          storage_path?: string
          public_url?: string | null
          alt_ar?: string | null
          alt_en?: string | null
          sort_order?: number | null
          created_at?: string | null
        }
      }
      services: {
        Row: {
          id: string
          slug: string
          icon: string | null
          sort_order: number | null
          is_active: boolean | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          slug: string
          icon?: string | null
          sort_order?: number | null
          is_active?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          slug?: string
          icon?: string | null
          sort_order?: number | null
          is_active?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      service_translations: {
        Row: {
          id: string
          service_id: string | null
          locale: string
          name: string
          short_description: string | null
          description: string | null
          content: Json | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          service_id?: string | null
          locale: string
          name: string
          short_description?: string | null
          description?: string | null
          content?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          service_id?: string | null
          locale?: string
          name?: string
          short_description?: string | null
          description?: string | null
          content?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      team_members: {
        Row: {
          id: string
          name: string
          role: string | null
          image_url: string | null
          linkedin_url: string | null
          sort_order: number | null
          is_active: boolean | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          name: string
          role?: string | null
          image_url?: string | null
          linkedin_url?: string | null
          sort_order?: number | null
          is_active?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          role?: string | null
          image_url?: string | null
          linkedin_url?: string | null
          sort_order?: number | null
          is_active?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      team_member_translations: {
        Row: {
          id: string
          team_member_id: string | null
          locale: string
          role: string | null
          bio: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          team_member_id?: string | null
          locale: string
          role?: string | null
          bio?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          team_member_id?: string | null
          locale?: string
          role?: string | null
          bio?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      faqs: {
        Row: {
          id: string
          sort_order: number | null
          is_active: boolean | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          sort_order?: number | null
          is_active?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          sort_order?: number | null
          is_active?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      faq_translations: {
        Row: {
          id: string
          faq_id: string | null
          locale: string
          question: string
          answer: string
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          faq_id?: string | null
          locale: string
          question: string
          answer: string
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          faq_id?: string | null
          locale?: string
          question?: string
          answer?: string
          created_at?: string | null
          updated_at?: string | null
        }
      }
      visitors: {
        Row: {
          id: string
          anonymous_id: string
          first_seen_at: string | null
          last_seen_at: string | null
          first_referrer: string | null
          first_landing_page: string | null
          device_type: string | null
          browser: string | null
          os: string | null
          country: string | null
          language: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          anonymous_id: string
          first_seen_at?: string | null
          last_seen_at?: string | null
          first_referrer?: string | null
          first_landing_page?: string | null
          device_type?: string | null
          browser?: string | null
          os?: string | null
          country?: string | null
          language?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          anonymous_id?: string
          first_seen_at?: string | null
          last_seen_at?: string | null
          first_referrer?: string | null
          first_landing_page?: string | null
          device_type?: string | null
          browser?: string | null
          os?: string | null
          country?: string | null
          language?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      sessions: {
        Row: {
          id: string
          visitor_id: string | null
          started_at: string | null
          last_activity_at: string | null
          ended_at: string | null
          landing_page: string | null
          exit_page: string | null
          referrer: string | null
          device_type: string | null
          browser: string | null
          os: string | null
          country: string | null
          language: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          visitor_id?: string | null
          started_at?: string | null
          last_activity_at?: string | null
          ended_at?: string | null
          landing_page?: string | null
          exit_page?: string | null
          referrer?: string | null
          device_type?: string | null
          browser?: string | null
          os?: string | null
          country?: string | null
          language?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          visitor_id?: string | null
          started_at?: string | null
          last_activity_at?: string | null
          ended_at?: string | null
          landing_page?: string | null
          exit_page?: string | null
          referrer?: string | null
          device_type?: string | null
          browser?: string | null
          os?: string | null
          country?: string | null
          language?: string | null
          created_at?: string | null
        }
      }
      leads: {
        Row: {
          id: string
          name: string
          email: string | null
          phone: string | null
          company: string | null
          service: string | null
          budget: string | null
          message: string | null
          source: string | null
          locale: string | null
          landing_page: string | null
          status: string | null
          visitor_id: string | null
          session_id: string | null
          metadata: Json | null
          internal_notes: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          name: string
          email?: string | null
          phone?: string | null
          company?: string | null
          service?: string | null
          budget?: string | null
          message?: string | null
          source?: string | null
          locale?: string | null
          landing_page?: string | null
          status?: string | null
          visitor_id?: string | null
          session_id?: string | null
          metadata?: Json | null
          internal_notes?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          email?: string | null
          phone?: string | null
          company?: string | null
          service?: string | null
          budget?: string | null
          message?: string | null
          source?: string | null
          locale?: string | null
          landing_page?: string | null
          status?: string | null
          visitor_id?: string | null
          session_id?: string | null
          metadata?: Json | null
          internal_notes?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      page_views: {
        Row: {
          id: string
          session_id: string | null
          visitor_id: string | null
          path: string
          page_title: string | null
          locale: string | null
          entered_at: string | null
          left_at: string | null
          duration_seconds: number | null
          created_at: string | null
        }
        Insert: {
          id?: string
          session_id?: string | null
          visitor_id?: string | null
          path: string
          page_title?: string | null
          locale?: string | null
          entered_at?: string | null
          left_at?: string | null
          duration_seconds?: number | null
          created_at?: string | null
        }
        Update: {
          id?: string
          session_id?: string | null
          visitor_id?: string | null
          path?: string
          page_title?: string | null
          locale?: string | null
          entered_at?: string | null
          left_at?: string | null
          duration_seconds?: number | null
          created_at?: string | null
        }
      }
      analytics_events: {
        Row: {
          id: string
          session_id: string | null
          visitor_id: string | null
          event_name: string
          event_data: Json | null
          path: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          session_id?: string | null
          visitor_id?: string | null
          event_name: string
          event_data?: Json | null
          path?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          session_id?: string | null
          visitor_id?: string | null
          event_name?: string
          event_data?: Json | null
          path?: string | null
          created_at?: string | null
        }
      }
      media: {
        Row: {
          id: string
          file_name: string
          storage_path: string
          public_url: string | null
          file_type: string | null
          mime_type: string | null
          file_size: number | null
          alt_ar: string | null
          alt_en: string | null
          created_by: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          file_name: string
          storage_path: string
          public_url?: string | null
          file_type?: string | null
          mime_type?: string | null
          file_size?: number | null
          alt_ar?: string | null
          alt_en?: string | null
          created_by?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          file_name?: string
          storage_path?: string
          public_url?: string | null
          file_type?: string | null
          mime_type?: string | null
          file_size?: number | null
          alt_ar?: string | null
          alt_en?: string | null
          created_by?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      activity_logs: {
        Row: {
          id: string
          admin_id: string | null
          action: string
          entity_type: string | null
          entity_id: string | null
          metadata: Json | null
          created_at: string | null
        }
        Insert: {
          id?: string
          admin_id?: string | null
          action: string
          entity_type?: string | null
          entity_id?: string | null
          metadata?: Json | null
          created_at?: string | null
        }
        Update: {
          id?: string
          admin_id?: string | null
          action?: string
          entity_type?: string | null
          entity_id?: string | null
          metadata?: Json | null
          created_at?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
