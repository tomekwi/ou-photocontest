import type { Photo } from "./types";

const API = import.meta.env.VITE_API_BASE || "http://localhost:3000/api";

async function j<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json() as any;
}

export async function registerUser(userid: string) {
  return j(await fetch(`${API}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userid })
  }));
}

export async function listPhotos(): Promise<Photo[]> {
  const data = await j<{status:string, data: Photo[]}>(await fetch(`${API}/photos`));
  return data.data;
}

export async function createPhoto(params: { userid: string; uri: string; locationLabel: string; lat?: number; lon?: number; }): Promise<Photo> {
  const data = await j<{status:string, data: Photo}>(await fetch(`${API}/photos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params)
  }));
  return data.data;
}

export async function votePhoto(userid: string, id: string) {
  return j(await fetch(`${API}/photos/vote/${id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userid })
  }));
}

export async function commentPhoto(userid: string, id: string, comment: string) {
  return j(await fetch(`${API}/photos/comment/${id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userid, comment })
  }));
}
