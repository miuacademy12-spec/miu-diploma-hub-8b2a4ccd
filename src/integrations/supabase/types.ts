export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      academic_programs: {
        Row: {
          created_at: string
          description: string | null
          gradient: string | null
          icon_name: string | null
          id: string
          is_active: boolean
          link_url: string | null
          semester_number: number
          sort_order: number
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          gradient?: string | null
          icon_name?: string | null
          id?: string
          is_active?: boolean
          link_url?: string | null
          semester_number: number
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          gradient?: string | null
          icon_name?: string | null
          id?: string
          is_active?: boolean
          link_url?: string | null
          semester_number?: number
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_config: {
        Row: {
          active_provider: string
          gemini_api_key: string | null
          id: string
          is_live_preview_enabled: boolean | null
          system_prompt: string | null
          training_data: string | null
          updated_at: string | null
        }
        Insert: {
          active_provider?: string
          gemini_api_key?: string | null
          id?: string
          is_live_preview_enabled?: boolean | null
          system_prompt?: string | null
          training_data?: string | null
          updated_at?: string | null
        }
        Update: {
          active_provider?: string
          gemini_api_key?: string | null
          id?: string
          is_live_preview_enabled?: boolean | null
          system_prompt?: string | null
          training_data?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      ai_conversations: {
        Row: {
          created_at: string | null
          id: string
          title: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          title?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          title?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string | null
          id: string
          role: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string | null
          id?: string
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string | null
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_section: {
        Row: {
          cta_text: string | null
          cta_url: string | null
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean
          subtitle: string | null
          title: string
          updated_at: string
        }
        Insert: {
          cta_text?: string | null
          cta_url?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          subtitle?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          cta_text?: string | null
          cta_url?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      batches: {
        Row: {
          cover_image_url: string | null
          created_at: string
          description: string | null
          end_date: string | null
          id: string
          is_active: boolean
          name: string
          price: number
          semester: string | null
          start_date: string | null
          updated_at: string
        }
        Insert: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean
          name: string
          price?: number
          semester?: string | null
          start_date?: string | null
          updated_at?: string
        }
        Update: {
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean
          name?: string
          price?: number
          semester?: string | null
          start_date?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author_id: string | null
          content: string | null
          cover_image_url: string | null
          created_at: string
          excerpt: string | null
          id: string
          is_published: boolean
          published_at: string | null
          slug: string
          tags: string[] | null
          title: string
          updated_at: string
        }
        Insert: {
          author_id?: string | null
          content?: string | null
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          is_published?: boolean
          published_at?: string | null
          slug: string
          tags?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          content?: string | null
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          is_published?: boolean
          published_at?: string | null
          slug?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      departments: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          name_bn: string
          name_en: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          name_bn: string
          name_en: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name_bn?: string
          name_en?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      drive_folders: {
        Row: {
          category: string
          created_at: string
          folder_id: string
          folder_name: string
          id: string
          updated_at: string
        }
        Insert: {
          category: string
          created_at?: string
          folder_id: string
          folder_name: string
          id?: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          folder_id?: string
          folder_name?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      enrollments: {
        Row: {
          amount_paid: number | null
          batch_id: string
          enrolled_at: string
          id: string
          payment_reference: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          amount_paid?: number | null
          batch_id: string
          enrolled_at?: string
          id?: string
          payment_reference?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_paid?: number | null
          batch_id?: string
          enrolled_at?: string
          id?: string
          payment_reference?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "batches"
            referencedColumns: ["id"]
          },
        ]
      }
      exams: {
        Row: {
          batch_id: string | null
          created_at: string
          description: string | null
          duration_minutes: number | null
          ends_at: string | null
          id: string
          is_published: boolean
          semester: string | null
          starts_at: string | null
          subject: string | null
          title: string
          total_marks: number | null
          updated_at: string
        }
        Insert: {
          batch_id?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          ends_at?: string | null
          id?: string
          is_published?: boolean
          semester?: string | null
          starts_at?: string | null
          subject?: string | null
          title: string
          total_marks?: number | null
          updated_at?: string
        }
        Update: {
          batch_id?: string | null
          created_at?: string
          description?: string | null
          duration_minutes?: number | null
          ends_at?: string | null
          id?: string
          is_published?: boolean
          semester?: string | null
          starts_at?: string | null
          subject?: string | null
          title?: string
          total_marks?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "exams_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "batches"
            referencedColumns: ["id"]
          },
        ]
      }
      feature_cards: {
        Row: {
          created_at: string
          description: string | null
          gradient: string | null
          icon_name: string | null
          id: string
          is_active: boolean
          link_url: string | null
          sort_order: number
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          gradient?: string | null
          icon_name?: string | null
          id?: string
          is_active?: boolean
          link_url?: string | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          gradient?: string | null
          icon_name?: string | null
          id?: string
          is_active?: boolean
          link_url?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      hero_banners: {
        Row: {
          created_at: string
          id: string
          image_url: string
          is_active: boolean
          link_url: string | null
          mobile_image_url: string | null
          sort_order: number
          subtitle: string | null
          title: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          is_active?: boolean
          link_url?: string | null
          mobile_image_url?: string | null
          sort_order?: number
          subtitle?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          is_active?: boolean
          link_url?: string | null
          mobile_image_url?: string | null
          sort_order?: number
          subtitle?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      live_classes: {
        Row: {
          batch_id: string | null
          created_at: string
          description: string | null
          drive_file_id: string | null
          duration_minutes: number | null
          id: string
          is_free: boolean
          is_published: boolean
          scheduled_at: string | null
          subject: string | null
          teacher_id: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string
          video_source: Database["public"]["Enums"]["video_source"]
          video_url: string | null
        }
        Insert: {
          batch_id?: string | null
          created_at?: string
          description?: string | null
          drive_file_id?: string | null
          duration_minutes?: number | null
          id?: string
          is_free?: boolean
          is_published?: boolean
          scheduled_at?: string | null
          subject?: string | null
          teacher_id?: string | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
          video_source?: Database["public"]["Enums"]["video_source"]
          video_url?: string | null
        }
        Update: {
          batch_id?: string | null
          created_at?: string
          description?: string | null
          drive_file_id?: string | null
          duration_minutes?: number | null
          id?: string
          is_free?: boolean
          is_published?: boolean
          scheduled_at?: string | null
          subject?: string | null
          teacher_id?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          video_source?: Database["public"]["Enums"]["video_source"]
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "live_classes_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_classes_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "teachers"
            referencedColumns: ["id"]
          },
        ]
      }
      materials: {
        Row: {
          cover_image_url: string | null
          created_at: string
          department_id: string | null
          description: string | null
          drive_file_id: string | null
          drive_mime_type: string | null
          file_size_kb: number | null
          file_type: string | null
          file_url: string | null
          id: string
          is_active: boolean
          is_public: boolean
          is_published: boolean
          login_required: boolean
          original_filename: string | null
          semester: string | null
          semester_num: number | null
          sort_order: number
          subject: string | null
          subject_id: string | null
          title: string
          updated_at: string
        }
        Insert: {
          cover_image_url?: string | null
          created_at?: string
          department_id?: string | null
          description?: string | null
          drive_file_id?: string | null
          drive_mime_type?: string | null
          file_size_kb?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_active?: boolean
          is_public?: boolean
          is_published?: boolean
          login_required?: boolean
          original_filename?: string | null
          semester?: string | null
          semester_num?: number | null
          sort_order?: number
          subject?: string | null
          subject_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          cover_image_url?: string | null
          created_at?: string
          department_id?: string | null
          description?: string | null
          drive_file_id?: string | null
          drive_mime_type?: string | null
          file_size_kb?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          is_active?: boolean
          is_public?: boolean
          is_published?: boolean
          login_required?: boolean
          original_filename?: string | null
          semester?: string | null
          semester_num?: number | null
          sort_order?: number
          subject?: string | null
          subject_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "materials_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "materials_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      media_library: {
        Row: {
          created_at: string
          file_name: string
          file_size_kb: number | null
          file_type: string | null
          file_url: string
          folder: string | null
          id: string
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          file_name: string
          file_size_kb?: number | null
          file_type?: string | null
          file_url: string
          folder?: string | null
          id?: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size_kb?: number | null
          file_type?: string | null
          file_url?: string
          folder?: string | null
          id?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      notices: {
        Row: {
          attachment_url: string | null
          body: string | null
          category: string | null
          created_at: string
          id: string
          is_active: boolean
          is_pinned: boolean
          priority: string | null
          publish_at: string | null
          title: string
          updated_at: string
        }
        Insert: {
          attachment_url?: string | null
          body?: string | null
          category?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_pinned?: boolean
          priority?: string | null
          publish_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          attachment_url?: string | null
          body?: string | null
          category?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_pinned?: boolean
          priority?: string | null
          publish_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          address: string | null
          avatar_url: string | null
          bio: string | null
          board_roll: string | null
          created_at: string
          current_semester: string | null
          department: string | null
          department_id: string | null
          email: string | null
          full_name: string | null
          id: string
          institution: string | null
          phone: string | null
          photo_url: string | null
          polytechnic_name: string | null
          polytechnic_type: string | null
          roll_number: string | null
          semester: string | null
          technology: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          avatar_url?: string | null
          bio?: string | null
          board_roll?: string | null
          created_at?: string
          current_semester?: string | null
          department?: string | null
          department_id?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          institution?: string | null
          phone?: string | null
          photo_url?: string | null
          polytechnic_name?: string | null
          polytechnic_type?: string | null
          roll_number?: string | null
          semester?: string | null
          technology?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          avatar_url?: string | null
          bio?: string | null
          board_roll?: string | null
          created_at?: string
          current_semester?: string | null
          department?: string | null
          department_id?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          institution?: string | null
          phone?: string | null
          photo_url?: string | null
          polytechnic_name?: string | null
          polytechnic_type?: string | null
          roll_number?: string | null
          semester?: string | null
          technology?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      short_suggestions: {
        Row: {
          cover_image_url: string | null
          created_at: string
          department_id: string | null
          description: string | null
          drive_file_id: string | null
          drive_mime_type: string | null
          file_size_kb: number | null
          id: string
          is_active: boolean
          is_published: boolean
          login_required: boolean
          original_filename: string | null
          pdf_url: string | null
          semester: string | null
          semester_num: number | null
          sort_order: number
          subject_id: string | null
          title: string
          updated_at: string
        }
        Insert: {
          cover_image_url?: string | null
          created_at?: string
          department_id?: string | null
          description?: string | null
          drive_file_id?: string | null
          drive_mime_type?: string | null
          file_size_kb?: number | null
          id?: string
          is_active?: boolean
          is_published?: boolean
          login_required?: boolean
          original_filename?: string | null
          pdf_url?: string | null
          semester?: string | null
          semester_num?: number | null
          sort_order?: number
          subject_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          cover_image_url?: string | null
          created_at?: string
          department_id?: string | null
          description?: string | null
          drive_file_id?: string | null
          drive_mime_type?: string | null
          file_size_kb?: number | null
          id?: string
          is_active?: boolean
          is_published?: boolean
          login_required?: boolean
          original_filename?: string | null
          pdf_url?: string | null
          semester?: string | null
          semester_num?: number | null
          sort_order?: number
          subject_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "short_suggestions_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "short_suggestions_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      subjects: {
        Row: {
          created_at: string
          department_id: string
          id: string
          is_active: boolean
          name_bn: string
          name_en: string
          semester: number
          sort_order: number
          subject_code: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          department_id: string
          id?: string
          is_active?: boolean
          name_bn: string
          name_en: string
          semester: number
          sort_order?: number
          subject_code: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          department_id?: string
          id?: string
          is_active?: boolean
          name_bn?: string
          name_en?: string
          semester?: number
          sort_order?: number
          subject_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subjects_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      teachers: {
        Row: {
          bio: string | null
          created_at: string
          designation: string | null
          facebook_url: string | null
          id: string
          is_active: boolean
          name: string
          photo_url: string | null
          sort_order: number
          subject: string | null
          updated_at: string
          youtube_url: string | null
        }
        Insert: {
          bio?: string | null
          created_at?: string
          designation?: string | null
          facebook_url?: string | null
          id?: string
          is_active?: boolean
          name: string
          photo_url?: string | null
          sort_order?: number
          subject?: string | null
          updated_at?: string
          youtube_url?: string | null
        }
        Update: {
          bio?: string | null
          created_at?: string
          designation?: string | null
          facebook_url?: string | null
          id?: string
          is_active?: boolean
          name?: string
          photo_url?: string | null
          sort_order?: number
          subject?: string | null
          updated_at?: string
          youtube_url?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "teacher" | "student"
      video_source: "youtube" | "drive" | "vimeo" | "other"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "teacher", "student"],
      video_source: ["youtube", "drive", "vimeo", "other"],
    },
  },
} as const
