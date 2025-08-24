import type { Photo } from "./types";

const users = new Set<string>();
const photos: Photo[] = [];

export function isUser(u: string): boolean {
  return users.has(u);
}
export function addUser(u: string) {
  users.add(u);
}
export function listPhotos(): Photo[] {
  // newest first
  return [...photos].sort((a,b)=> (a.createdAt < b.createdAt ? 1 : -1));
}
export function getPhoto(id: string): Photo | undefined {
  return photos.find(p=>p.id===id);
}
export function addPhoto(p: Photo) {
  photos.push(p);
}
export function addVote(id: string): boolean {
  const p = getPhoto(id);
  if (!p) return false;
  p.votes += 1;
  return true;
}
export function addComment(id: string, c: string): boolean {
  const p = getPhoto(id);
  if (!p) return false;
  p.comments.push(c);
  return true;
}
