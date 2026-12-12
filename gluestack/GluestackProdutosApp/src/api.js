import { Platform } from 'react-native';
const configured = process.env.EXPO_PUBLIC_API_URL?.trim();
const fallback = Platform.OS === 'web' ? 'http://localhost:3000' : 'http://10.0.2.2:3000';
export const API_URL = (configured || fallback).replace(/\/$/, '');
export async function apiRequest(path, options = {}) {
 let response;
 try { response = await fetch(API_URL + path, { ...options, headers: { Accept:'application/json', 'Content-Type':'application/json', ...options.headers } }); }
 catch { throw new Error('Não foi possível conectar à API em '+API_URL+'. Verifique se ela está ativa e configure EXPO_PUBLIC_API_URL para este dispositivo.'); }
 const body = await response.json().catch(()=>null);
 if (!response.ok) throw new Error(body?.mensagem || 'A API respondeu com erro ('+response.status+').');
 return body;
}
