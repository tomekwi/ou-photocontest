import React from "react";
import type { Photo } from "../types";
import { votePhoto, commentPhoto } from "../api";

export default function PhotoCard({ p, userid, onChanged }: { p: Photo; userid: string; onChanged: ()=>void }) {
  const [comment, setComment] = React.useState("");

  async function vote() {
    await votePhoto(userid, p.id);
    onChanged();
  }
  async function submitComment() {
    if (!comment.trim()) return;
    await commentPhoto(userid, p.id, comment.trim());
    setComment("");
    onChanged();
  }

  return (
    <div className="card">
      <img className="img" src={p.uri} alt="photo" />
      <div style={{marginTop:8}}>
        <div><strong>By:</strong> {p.user}</div>
        <div><strong>Votes:</strong> {p.votes}</div>
        <div><strong>Location:</strong> {p.locationLabel}</div>
      </div>
      <div className="row" style={{marginTop:8}}>
        <button className="btn" onClick={vote}>+ Vote</button>
      </div>
      <div className="row" style={{marginTop:8}}>
        <input className="input" placeholder="Add a comment" value={comment} onChange={e=>setComment(e.target.value)} />
        <button className="btn secondary" onClick={submitComment}>Submit</button>
      </div>
      {p.comments.length>0 && (
        <div style={{marginTop:8}}>
          <strong>Comments:</strong>
          <ul>
            {p.comments.map((c, i)=>(<li key={i}>{c}</li>))}
          </ul>
        </div>
      )}
    </div>
  );
}
