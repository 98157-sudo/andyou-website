"use client";
// 찜·예약 신청을 이 기기(localStorage)에 저장한다.
// 2단계에서 로그인(Supabase Auth)을 붙이면 같은 함수 이름으로 DB에 저장하도록 바꾼다.
import { useSyncExternalStore } from "react";

type Listener = () => void;

function createStore<T>(key: string, initial: T) {
  const listeners = new Set<Listener>();
  let cache: T | null = null;
  const read = (): T => {
    if (cache !== null) return cache;
    try {
      const raw = localStorage.getItem(key);
      cache = raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      cache = initial;
    }
    return cache;
  };
  const write = (v: T) => {
    cache = v;
    localStorage.setItem(key, JSON.stringify(v));
    listeners.forEach((l) => l());
  };
  const subscribe = (l: Listener) => {
    listeners.add(l);
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) {
        cache = null;
        l();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(l);
      window.removeEventListener("storage", onStorage);
    };
  };
  const use = () => useSyncExternalStore(subscribe, read, () => initial);
  return { read, write, use };
}

/* ---------- 찜 ---------- */
const EMPTY: string[] = [];
const likes = createStore<string[]>("andyou.likes", EMPTY);
export const useLikes = likes.use;
export function toggleLike(id: string) {
  const cur = likes.read();
  likes.write(cur.includes(id) ? cur.filter((x) => x !== id) : [id, ...cur]);
}

/* ---------- 예약 신청 ---------- */
export interface Reservation {
  id: string;
  productId: string;
  productName: string;
  groom: { name: string; phone: string };
  bride: { name: string; phone: string };
  place: string;
  hall: string;
  date: string;
  time: string;
  optionIds: string[];
  total: number;
  memo: string;
  createdAt: string;
}
const NO_RES: Reservation[] = [];
const reservations = createStore<Reservation[]>("andyou.reservations", NO_RES);
export const useReservations = reservations.use;
export function addReservation(r: Omit<Reservation, "id" | "createdAt">) {
  const item: Reservation = { ...r, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  reservations.write([item, ...reservations.read()]);
  return item;
}
export function cancelReservation(id: string) {
  reservations.write(reservations.read().filter((r) => r.id !== id));
}
