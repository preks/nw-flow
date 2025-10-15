import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      flows: {
        Row: {
          id: string
          title: string
          type: string
          status: string
          priority: string
          target_employee_id: string | null
          target_employee_name: string | null
          initiator_name: string
          description: string | null
          progress: number
          steps_completed: number
          total_steps: number
          created_at: string
          updated_at: string
          completed_at: string | null
          metadata: Record<string, any>
        }
        Insert: {
          id?: string
          title: string
          type: string
          status?: string
          priority?: string
          target_employee_id?: string | null
          target_employee_name?: string | null
          initiator_name: string
          description?: string | null
          progress?: number
          steps_completed?: number
          total_steps?: number
          created_at?: string
          updated_at?: string
          completed_at?: string | null
          metadata?: Record<string, any>
        }
        Update: {
          id?: string
          title?: string
          type?: string
          status?: string
          priority?: string
          target_employee_id?: string | null
          target_employee_name?: string | null
          initiator_name?: string
          description?: string | null
          progress?: number
          steps_completed?: number
          total_steps?: number
          created_at?: string
          updated_at?: string
          completed_at?: string | null
          metadata?: Record<string, any>
        }
      }
      flow_steps: {
        Row: {
          id: string
          flow_id: string
          step_number: number
          title: string
          description: string | null
          assigned_to: string | null
          status: string
          completed_at: string | null
          created_at: string
          title_key?: string | null
          description_key?: string | null
        }
        Insert: {
          id?: string
          flow_id: string
          step_number: number
          title: string
          description?: string | null
          assigned_to?: string | null
          status?: string
          completed_at?: string | null
          created_at?: string
          title_key?: string | null
          description_key?: string | null
        }
        Update: {
          id?: string
          flow_id?: string
          step_number?: number
          title?: string
          description?: string | null
          assigned_to?: string | null
          status?: string
          completed_at?: string | null
          created_at?: string
          title_key?: string | null
          description_key?: string | null
        }
      }
      flow_events: {
        Row: {
          id: string
          flow_id: string
          event_type: string
          description: string
          user_name: string
          metadata: Record<string, any>
          created_at: string
        }
        Insert: {
          id?: string
          flow_id: string
          event_type: string
          description: string
          user_name: string
          metadata?: Record<string, any>
          created_at?: string
        }
        Update: {
          id?: string
          flow_id?: string
          event_type?: string
          description?: string
          user_name?: string
          metadata?: Record<string, any>
          created_at?: string
        }
      }
    }
  }
}
