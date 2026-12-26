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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      ai_service_state: {
        Row: {
          message: string | null
          name: string
          state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          message?: string | null
          name: string
          state?: string
          updated_at?: string
        }
        Update: {
          message?: string | null
          name?: string
          state?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_solution_conversations: {
        Row: {
          access_hash: string
          adviser: string
          budget: number | null
          country: string
          created_at: string
          error: string | null
          id: string
          messages: NonNullable<Json>
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_hash: string
          adviser?: string
          budget?: number | null
          country?: string
          created_at?: string
          error?: string | null
          id?: string
          messages?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Update: {
          access_hash?: string
          adviser?: string
          budget?: number | null
          country?: string
          created_at?: string
          error?: string | null
          id?: string
          messages?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_visibility_checks: {
        Row: {
          accurate: boolean
          appeared: boolean
          checked_on: string
          cited_url: string
          created_at: string
          id: string
          notes: string
          platform: string
          question: string
        }
        ComputedFields: never
        Insert: {
          accurate?: boolean
          appeared?: boolean
          checked_on?: string
          cited_url?: string
          created_at?: string
          id?: string
          notes?: string
          platform: string
          question: string
        }
        Update: {
          accurate?: boolean
          appeared?: boolean
          checked_on?: string
          cited_url?: string
          created_at?: string
          id?: string
          notes?: string
          platform?: string
          question?: string
        }
        Relationships: []
      }
      articles: {
        Row: {
          body: string
          created_at: string
          id: string
          published_at: string | null
          slug: string
          status: string
          summary: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          id?: string
          published_at?: string | null
          slug: string
          status?: string
          summary?: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          published_at?: string | null
          slug?: string
          status?: string
          summary?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      commerce_events: {
        Row: {
          channel: string
          created_at: string
          event: string
          id: string
          page_type: string
          path: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          created_at?: string
          event: string
          id?: string
          page_type: string
          path: string
        }
        Update: {
          channel?: string
          created_at?: string
          event?: string
          id?: string
          page_type?: string
          path?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          assigned_to: string | null
          budget: string | null
          city: string | null
          company: string | null
          confirmed_revenue: number
          country: string | null
          created_at: string
          details: NonNullable<Json>
          email: string | null
          estimated_value: number | null
          follow_up_at: string | null
          id: string
          industry: string | null
          kind: string
          name: string | null
          notes: string | null
          phone: string | null
          priority: string
          ref: string
          revenue_confirmed_on: string | null
          service: string | null
          status: Database["public"]["Enums"]["lead_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          budget?: string | null
          city?: string | null
          company?: string | null
          confirmed_revenue?: number
          country?: string | null
          created_at?: string
          details?: NonNullable<Json>
          email?: string | null
          estimated_value?: number | null
          follow_up_at?: string | null
          id?: string
          industry?: string | null
          kind: string
          name?: string | null
          notes?: string | null
          phone?: string | null
          priority?: string
          ref: string
          revenue_confirmed_on?: string | null
          service?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          budget?: string | null
          city?: string | null
          company?: string | null
          confirmed_revenue?: number
          country?: string | null
          created_at?: string
          details?: NonNullable<Json>
          email?: string | null
          estimated_value?: number | null
          follow_up_at?: string | null
          id?: string
          industry?: string | null
          kind?: string
          name?: string | null
          notes?: string | null
          phone?: string | null
          priority?: string
          ref?: string
          revenue_confirmed_on?: string | null
          service?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
        }
        Relationships: []
      }
      product_edit_log: {
        Row: {
          action: string
          changes: NonNullable<Json>
          created_at: string
          id: string
          slug: string
          staff_email: string | null
          staff_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          slug: string
          staff_email?: string | null
          staff_id?: string | null
        }
        Update: {
          action?: string
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          slug?: string
          staff_email?: string | null
          staff_id?: string | null
        }
        Relationships: []
      }
      product_evidence: {
        Row: {
          conditions: string
          fulfilment: string
          gtin: string | null
          mpn: string | null
          primary_question: string
          reviewer: string
          short_answer: string
          slug: string
          source_kind: string
          specification_source: string
          supplier_confirmed_on: string | null
          updated_at: string
          verified_on: string | null
        }
        ComputedFields: never
        Insert: {
          conditions?: string
          fulfilment?: string
          gtin?: string | null
          mpn?: string | null
          primary_question?: string
          reviewer?: string
          short_answer?: string
          slug: string
          source_kind?: string
          specification_source?: string
          supplier_confirmed_on?: string | null
          updated_at?: string
          verified_on?: string | null
        }
        Update: {
          conditions?: string
          fulfilment?: string
          gtin?: string | null
          mpn?: string | null
          primary_question?: string
          reviewer?: string
          short_answer?: string
          slug?: string
          source_kind?: string
          specification_source?: string
          supplier_confirmed_on?: string | null
          updated_at?: string
          verified_on?: string | null
        }
        Relationships: []
      }
      product_import_backups: {
        Row: {
          change_count: number
          created_at: string
          csv: string
          file_name: string
          id: string
          product_count: number
          staff_email: string | null
          staff_id: string
        }
        ComputedFields: never
        Insert: {
          change_count?: number
          created_at?: string
          csv: string
          file_name?: string
          id?: string
          product_count?: number
          staff_email?: string | null
          staff_id?: string
        }
        Update: {
          change_count?: number
          created_at?: string
          csv?: string
          file_name?: string
          id?: string
          product_count?: number
          staff_email?: string | null
          staff_id?: string
        }
        Relationships: []
      }
      product_overrides: {
        Row: {
          content: NonNullable<Json>
          hidden: boolean
          noindex: boolean
          note: string | null
          price: number | null
          redirect_to: string | null
          show_price: boolean
          slug: string
          stock_status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          hidden?: boolean
          noindex?: boolean
          note?: string | null
          price?: number | null
          redirect_to?: string | null
          show_price?: boolean
          slug: string
          stock_status?: string | null
          updated_at?: string
        }
        Update: {
          content?: NonNullable<Json>
          hidden?: boolean
          noindex?: boolean
          note?: string | null
          price?: number | null
          redirect_to?: string | null
          show_price?: boolean
          slug?: string
          stock_status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      seo_pages: {
        Row: {
          conditions: string
          description: string
          distinct_value: boolean
          editorial_review: boolean
          id: string
          kind: string
          primary_question: string
          product_slugs: string[]
          reviewer: string
          short_answer: string
          slug: string
          source_url: string
          status: string
          technical_review: boolean
          title: string
          updated_at: string
          verified_on: string | null
        }
        ComputedFields: never
        Insert: {
          conditions?: string
          description?: string
          distinct_value?: boolean
          editorial_review?: boolean
          id?: string
          kind?: string
          primary_question?: string
          product_slugs?: string[]
          reviewer?: string
          short_answer?: string
          slug: string
          source_url?: string
          status?: string
          technical_review?: boolean
          title?: string
          updated_at?: string
          verified_on?: string | null
        }
        Update: {
          conditions?: string
          description?: string
          distinct_value?: boolean
          editorial_review?: boolean
          id?: string
          kind?: string
          primary_question?: string
          product_slugs?: string[]
          reviewer?: string
          short_answer?: string
          slug?: string
          source_url?: string
          status?: string
          technical_review?: boolean
          title?: string
          updated_at?: string
          verified_on?: string | null
        }
        Relationships: []
      }
      speed_readings: {
        Row: {
          area: string
          asn: number | null
          city: string | null
          connection: string
          country: string | null
          created_at: string
          download: number
          feedback: string | null
          grid: string | null
          id: string
          latency: number
          location_source: string | null
          network_org: string | null
          participant: string
          provider: string
          provider_source: string | null
          upload: number
        }
        ComputedFields: never
        Insert: {
          area?: string
          asn?: number | null
          city?: string | null
          connection?: string
          country?: string | null
          created_at?: string
          download: number
          feedback?: string | null
          grid?: string | null
          id: string
          latency: number
          location_source?: string | null
          network_org?: string | null
          participant: string
          provider?: string
          provider_source?: string | null
          upload: number
        }
        Update: {
          area?: string
          asn?: number | null
          city?: string | null
          connection?: string
          country?: string | null
          created_at?: string
          download?: number
          feedback?: string | null
          grid?: string | null
          id?: string
          latency?: number
          location_source?: string | null
          network_org?: string | null
          participant?: string
          provider?: string
          provider_source?: string | null
          upload?: number
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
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
      claim_first_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      list_staff: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }[]
      }
      search_staff_accounts: {
        Args: { _search: string }
        Returns: {
          email: string
          user_id: string
        }[]
      }
      set_staff_role: {
        Args: {
          _email: string
          _grant: boolean
          _role: Database["public"]["Enums"]["app_role"]
        }
        Returns: string
      }
    }
    Enums: {
      app_role: "admin" | "sales"
      lead_status:
        | "new"
        | "contacted"
        | "site_survey_required"
        | "survey_scheduled"
        | "quotation_prepared"
        | "quotation_sent"
        | "awaiting_payment"
        | "approved"
        | "installation_scheduled"
        | "installation_completed"
        | "closed"
        | "cancelled"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "sales"],
      lead_status: [
        "new",
        "contacted",
        "site_survey_required",
        "survey_scheduled",
        "quotation_prepared",
        "quotation_sent",
        "awaiting_payment",
        "approved",
        "installation_scheduled",
        "installation_completed",
        "closed",
        "cancelled",
      ],
    },
  },
} as const
