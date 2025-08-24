import React from "react";
import PhotoCard from "./components/PhotoCard";
import { registerUser, listPhotos, createPhoto } from "./api";

type Coords = { lat: number; lon: number };

function toDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject)=>{
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function App() {
  const [userid, setUserid] = React.useState("");
  const [address, setAddress] = React.useState("");
  const [coords, setCoords] = React.useState<Coords | null>(null);
  const [locationLabel, setLocationLabel] = React.useState("");
  const [file, setFile] = React.useState<File | null>(null);
  const [photos, setPhotos] = React.useState([] as any[]);
  const [busy, setBusy] = React.useState(false);

  async function refresh() {
    const p = await listPhotos();
    setPhotos(p);
  }

  async function doRegister() {
    if (!userid.trim()) return alert("Enter your name");
    await registerUser(userid.trim());
    alert("Registered");
  }

  async function useCurrentLocation() {
    if (!navigator.geolocation) { alert("Geolocation not supported"); return; }
    navigator.geolocation.getCurrentPosition(async (pos)=>{
      const c = { lat: pos.coords.latitude, lon: pos.coords.longitude };
      setCoords(c);
      try {
        const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${c.lat}&lon=${c.lon}`;
        const res = await fetch(url, { headers: { "Accept": "application/json" } });
        const json = await res.json();
        setLocationLabel(json.display_name || `${c.lat.toFixed(5)}, ${c.lon.toFixed(5)}`);
      } catch {
        setLocationLabel(`${c.lat.toFixed(5)}, ${c.lon.toFixed(5)}`);
      }
    }, (err)=> alert(err.message));
  }

  async function lookupAddress() {
    if (!address.trim()) return;
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`;
    const res = await fetch(url, { headers: { "Accept": "application/json" } });
    const arr = await res.json();
    if (arr && arr[0]) {
      const c = { lat: parseFloat(arr[0].lat), lon: parseFloat(arr[0].lon) };
      setCoords(c);
      setLocationLabel(arr[0].display_name || address);
    } else {
      alert("No results");
    }
  }

  async function submitEntry() {
    if (!userid.trim()) return alert("Enter your name then Register");
    if (!file) return alert("Choose a photo");
    if (!coords || !locationLabel) return alert("Set a location");

    setBusy(true);
    try {
      const dataUri = await toDataUri(file);
      await createPhoto({ userid: userid.trim(), uri: dataUri, locationLabel, lat: coords.lat, lon: coords.lon });
      setFile(null);
      await refresh();
      alert("Uploaded");
    } catch (e:any) {
      alert(e.message || String(e));
    } finally {
      setBusy(false);
    }
  }

  React.useEffect(()=>{ refresh() }, []);

  return (
    <div style={{maxWidth:900, margin:"0 auto", padding:"16px"}}>
      <h1>EMA PhotoShare</h1>
      <div className="card">
        <div className="row">
          <input className="input" placeholder="Your name" value={userid} onChange={e=>setUserid(e.target.value)} />
          <button className="btn" onClick={doRegister}>Register</button>
        </div>

        <div className="divider"></div>

        <div className="row">
          <input className="input" placeholder="Enter address" value={address} onChange={e=>setAddress(e.target.value)} />
          <button className="btn secondary" onClick={lookupAddress}>Lookup address</button>
          <button className="btn secondary" onClick={useCurrentLocation}>Use current location</button>
        </div>
        {locationLabel && <div style={{marginTop:8}}><strong>Location:</strong> {locationLabel}</div>}

        <div className="divider"></div>

        <div className="row">
          <input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0] || null)} />
          <button className="btn" disabled={busy} onClick={submitEntry}>{busy ? "Uploading..." : "Submit entry"}</button>
        </div>
      </div>

      <div className="divider"></div>

      <h2>Entries</h2>
      <div className="row" style={{flexDirection:'column', alignItems:'stretch'}}>
        {photos.map((p:any)=> (
          <PhotoCard key={p.id} p={p} userid={userid} onChanged={refresh} />
        ))}
      </div>
    </div>
  );
}
