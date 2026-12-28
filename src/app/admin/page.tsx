"use client";

import { useState } from "react";
import { SITE_CONFIG, GENERATORS, CATEGORIES, ARTISTS, GeneratorItem, SiteConfig } from "../../data/generators";
import { Plus, Trash2, Upload, Save, Lock, ArrowLeft } from "lucide-react";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const [config, setConfig] = useState<SiteConfig>(SITE_CONFIG);
  const [items, setItems] = useState<GeneratorItem[]>(GENERATORS);

  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newType, setNewType] = useState<"comment" | "caption">("comment");
  const [newArtist, setNewArtist] = useState<"PERTH" | "SANTA" | "DUO">("DUO");
  const [newCategory, setNewCategory] = useState("FOOD & BEVERAGE");
  const [newBrand, setNewBrand] = useState("");
  const [newUrl, setNewUrl] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login", password }),
    });
    setLoading(false);
    if (res.ok) {
      setUnlocked(true);
    } else {
      setStatus("Incorrect password.");
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const initials = newArtist === "PERTH" ? "PT" : newArtist === "SANTA" ? "SP" : "PS";
    const badgeStyle = newArtist === "PERTH" ? "black" : newArtist === "SANTA" ? "red" : "light";

    const item: GeneratorItem = {
      id: Date.now().toString(),
      type: newType,
      title: newTitle.trim(),
      description: newDesc.trim() || `${newArtist} ${newCategory.toLowerCase()} generator`,
      artist: newArtist,
      category: newCategory,
      brand: newBrand.trim().toUpperCase() || newArtist,
      initials,
      badgeStyle,
      url: newUrl.trim(),
    };

    setItems([item, ...items]);
    setNewTitle("");
    setNewDesc("");
    setNewBrand("");
    setNewUrl("");
    setStatus("Added to list! Tap 'Publish Changes' at the bottom to make it live.");
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setStatus("Uploading photo...");

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = (reader.result as string).split(",")[1];
      const ext = file.name.split(".").pop() || "jpg";
      const filename = `hero-${Date.now()}.${ext}`;

      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "uploadImage", password, filename, base64 }),
      });

      setLoading(false);
      if (res.ok) {
        const data = await res.json();
        setConfig({ ...config, heroImage: data.path });
        setStatus("Photo uploaded! Now tap 'Publish Changes' below to save.");
      } else {
        setStatus("Photo upload failed.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAll = async () => {
    setLoading(true);
    setStatus("Publishing to live website...");
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "saveData", password, siteConfig: config, generators: items }),
    });
    setLoading(false);
    if (res.ok) {
      setStatus("Saved! Your live website will update in ~30 seconds.");
    } else {
      setStatus("Failed to save. Check Vercel environment variables.");
    }
  };
  if (!unlocked) {
    return (
      <main className="min-h-screen bg-[#111111] text-white flex items-center justify-center p-6">
        <form onSubmit={handleLogin} className="w-full max-w-sm bg-neutral-900 p-6 rounded-2xl border border-white/10">
          <div className="flex items-center gap-2 text-[#DC2626] font-mono text-xs uppercase mb-2">
            <Lock className="w-4 h-4" /> PerthSanta Control Panel
          </div>
          <h1 className="font-serif text-2xl mb-4">Admin Login</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="w-full bg-black border border-white/15 rounded-xl px-4 py-3 text-sm mb-4 focus:outline-none focus:border-[#DC2626]"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#DC2626] text-white font-mono text-xs uppercase tracking-wider py-3.5 rounded-xl hover:bg-red-700"
          >
            {loading ? "Checking..." : "Unlock Dashboard"}
          </button>
          {status && <p className="text-xs text-red-400 mt-3 text-center">{status}</p>}
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F8F8] text-[#111111] pb-28">
      <header className="bg-[#111111] text-white px-5 py-4 flex items-center justify-between sticky top-0 z-20">
        <a href="/" className="flex items-center gap-2 font-mono text-xs text-neutral-300 hover:text-white">
          <ArrowLeft className="w-4 h-4" /> Back to Site
        </a>
        <span className="font-serif text-sm tracking-wider uppercase">PERTHSANTA ADMIN</span>
      </header>

      <div className="max-w-lg mx-auto p-5 space-y-8">
        {status && (
          <div className="bg-[#111111] text-white text-xs p-3.5 rounded-xl border-l-4 border-[#DC2626]">
            {status}
          </div>
        )}

        <section className="bg-white p-5 rounded-2xl border border-black/10">
          <h2 className="font-serif text-xl mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#DC2626]" /> Add New Generator
          </h2>
          <form onSubmit={handleAddItem} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as "comment" | "caption")}
                className="bg-neutral-50 border border-black/15 rounded-xl px-3 py-2.5 text-xs font-mono"
              >
                <option value="comment">COMMENT GEN</option>
                <option value="caption">CAPTION GEN</option>
              </select>
              <select
                value={newArtist}
                onChange={(e) => setNewArtist(e.target.value as "PERTH" | "SANTA" | "DUO")}
                className="bg-neutral-50 border border-black/15 rounded-xl px-3 py-2.5 text-xs font-mono"
              >
                {ARTISTS.filter((a) => a !== "ALL").map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full bg-neutral-50 border border-black/15 rounded-xl px-3 py-2.5 text-xs font-mono"
            >
              {CATEGORIES.filter((c) => c !== "ALL").map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Title (e.g. Perth — Brand Campaign)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full bg-neutral-50 border border-black/15 rounded-xl px-3.5 py-2.5 text-sm"
              required
            />
            <input
              type="text"
              placeholder="Short description"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full bg-neutral-50 border border-black/15 rounded-xl px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              placeholder="Brand / Tag (optional)"
              value={newBrand}
              onChange={(e) => setNewBrand(e.target.value)}
              className="w-full bg-neutral-50 border border-black/15 rounded-xl px-3.5 py-2.5 text-sm"
            />
            <input
              type="url"
              placeholder="Lovable URL (leave empty for 'Soon')"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className="w-full bg-neutral-50 border border-black/15 rounded-xl px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="w-full bg-[#111111] text-white font-mono text-xs uppercase py-3 rounded-xl hover:bg-neutral-800"
            >
              + Add to List
            </button>
          </form>
        </section>

        <section className="bg-white p-5 rounded-2xl border border-black/10 space-y-4">
          <h2 className="font-serif text-xl">Hero Photo &amp; Social Links</h2>
          <div>
            <label className="block font-mono text-[11px] uppercase text-neutral-500 mb-1.5">
              Upload Hero Photo From Phone
            </label>
            <label className="flex items-center justify-center gap-2 border-2 border-dashed border-black/20 rounded-xl p-4 cursor-pointer hover:border-[#DC2626] text-xs font-mono">
              <Upload className="w-4 h-4 text-[#DC2626]" /> Choose Photo
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase text-neutral-500 mb-1">
              Instagram URL (leave blank to hide)
            </label>
            <input
              type="url"
              value={config.instagramUrl}
              onChange={(e) => setConfig({ ...config, instagramUrl: e.target.value })}
              placeholder="https://instagram.com"
              className="w-full bg-neutral-50 border border-black/15 rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase text-neutral-500 mb-1">
              X / Twitter URL (leave blank to hide)
            </label>
            <input
              type="url"
              value={config.twitterUrl}
              onChange={(e) => setConfig({ ...config, twitterUrl: e.target.value })}
              placeholder="https://x.com"
              className="w-full bg-neutral-50 border border-black/15 rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>
        </section>

        <section className="bg-white p-5 rounded-2xl border border-black/10 space-y-3">
          <h2 className="font-serif text-xl">Existing Generators ({items.length})</h2>
          {items.map((item) => (
            <div key={item.id} className="p-3.5 rounded-xl border border-black/10 space-y-2">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-neutral-100 mr-1.5">
                    {item.artist}
                  </span>
                  <span className="font-mono text-[10px] uppercase text-neutral-500">{item.category}</span>
                  <p className="font-semibold text-sm mt-1">{item.title}</p>
                </div>
                <button
                  onClick={() => setItems(items.filter((i) => i.id !== item.id))}
                  className="text-neutral-400 hover:text-[#DC2626] p-1"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <input
                type="url"
                value={item.url}
                onChange={(e) =>
                  setItems(items.map((i) => (i.id === item.id ? { ...i, url: e.target.value } : i)))
                }
                placeholder="Paste Lovable URL here..."
                className="w-full bg-neutral-50 border border-black/15 rounded-lg px-3 py-2 text-xs"
              />
            </div>
          ))}
        </section>
      </div>

      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-black/10 p-4">
        <div className="max-w-lg mx-auto">
          <button
            onClick={handleSaveAll}
            disabled={loading}
            className="w-full bg-[#DC2626] text-white font-mono text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg hover:bg-red-700"
          >
            <Save className="w-4 h-4" /> {loading ? "Saving..." : "Publish Changes"}
          </button>
        </div>
      </div>
    </main>
  );
}

  
