import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Reservation } from '../types';

// Hook para gerenciar reservas
export function useReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('reservations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedData: Reservation[] = (data || []).map((r) => ({
        id: r.id,
        nome: r.nome,
        whatsapp: r.whatsapp,
        endereco: r.endereco,
        tamanho: r.tamanho,
        data: r.created_at,
      }));

      setReservations(formattedData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar reservas');
    } finally {
      setLoading(false);
    }
  };

  const addReservation = async (reservation: Omit<Reservation, 'id' | 'data'>) => {
    try {
      const { data, error } = await supabase
        .from('reservations')
        .insert({
          nome: reservation.nome,
          whatsapp: reservation.whatsapp,
          endereco: reservation.endereco,
          tamanho: reservation.tamanho,
        })
        .select()
        .single();

      if (error) throw error;

      const newReservation: Reservation = {
        id: data.id,
        nome: data.nome,
        whatsapp: data.whatsapp,
        endereco: data.endereco,
        tamanho: data.tamanho,
        data: data.created_at,
      };

      setReservations((prev) => [newReservation, ...prev]);
      return { success: true, data: newReservation };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao salvar reserva';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  return { reservations, loading, error, addReservation, refetch: fetchReservations };
}

// Hook para gerenciar configurações (estoque)
export function useSettings() {
  const [nikeInStock, setNikeInStockState] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('settings')
        .select('*')
        .eq('key', 'nike_in_stock')
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      if (data) {
        setNikeInStockState(data.value === 'true');
      }
    } catch (err) {
      console.error('Erro ao carregar configurações:', err);
    } finally {
      setLoading(false);
    }
  };

  const setNikeInStock = async (value: boolean) => {
    try {
      // Upsert: atualiza se existir, insere se não existir
      const { error } = await supabase
        .from('settings')
        .upsert(
          { key: 'nike_in_stock', value: value.toString() },
          { onConflict: 'key' }
        );

      if (error) throw error;

      setNikeInStockState(value);
      return { success: true };
    } catch (err) {
      console.error('Erro ao salvar configuração:', err);
      return { success: false };
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return { nikeInStock, setNikeInStock, loading, refetch: fetchSettings };
}
