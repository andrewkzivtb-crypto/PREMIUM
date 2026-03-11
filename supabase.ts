import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      reservations: {
        Row: {
          id: string;
          nome: string;
          whatsapp: string;
          endereco: string;
          tamanho: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          nome: string;
          whatsapp: string;
          endereco: string;
          tamanho: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          nome?: string;
          whatsapp?: string;
          endereco?: string;
          tamanho?: string;
          created_at?: string;
        };
      };
      settings: {
        Row: {
          id: string;
          key: string;
          value: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          value: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          value?: string;
          updated_at?: string;
        };
      };
    };
  };
};
