import React, { useState, useEffect } from 'react';

// Catatan: Fungsi invokeContract biasanya sudah disediakan oleh boilerplate Soroban Studio
// Jika Anda menggunakan manual, pastikan mengimpor client yang sesuai.
const ComicApp = () => {
  const [comics, setComics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: '', chapter: '', link: '' });

  // Fungsi untuk mengambil data dari Blockchain
  const fetchBookmarks = async () => {
    setLoading(true);
    try {
      // Ganti 'get_my_bookmarks' sesuai nama fungsi di Rust
      const result = await window.soroban.invoke('get_my_bookmarks'); 
      setComics(result || []);
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    }
    setLoading(false);
  };

  useEffect(() => { fetchBookmarks(); }, []);

  // Fungsi Tambah Komik
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await window.soroban.invoke('add_comic', {
        title: form.title,
        chapter: parseInt(form.chapter),
        link: form.link
      });
      setForm({ title: '', chapter: '', link: '' });
      fetchBookmarks(); // Refresh list
    } catch (err) { alert("Gagal menambah komik"); }
  };

  // Fungsi Hapus
  const handleDelete = async (id) => {
    if(window.confirm("Hapus komik ini?")) {
      await window.soroban.invoke('delete_comic', { id });
      fetchBookmarks();
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 p-4 md:p-10 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-10 bg-[#1e293b] p-6 rounded-2xl border border-slate-700 shadow-xl">
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              MangaTracker v1.0
            </h1>
            <p className="text-slate-400 text-sm">Stellar Soroban dApp - Weekly Auto Update</p>
          </div>
          <button onClick={fetchBookmarks} className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg transition">
            Sync 🔄
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="bg-[#1e293b] p-6 rounded-2xl border border-slate-700 sticky top-10">
              <h2 className="text-xl font-bold mb-4 text-blue-400">Add New Comic</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs uppercase font-bold text-slate-500">Comic Title</label>
                  <input 
                    className="w-full bg-[#0f172a] border border-slate-600 rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={form.title}
                    onChange={(e) => setForm({...form, title: e.target.value})}
                    placeholder="e.g. One Piece" required
                  />
                </div>
                <div>
                  <label className="text-xs uppercase font-bold text-slate-500">Current Chapter</label>
                  <input 
                    type="number"
                    className="w-full bg-[#0f172a] border border-slate-600 rounded-lg p-3 mt-1 outline-none"
                    value={form.chapter}
                    onChange={(e) => setForm({...form, chapter: e.target.value})}
                    placeholder="1100" required
                  />
                </div>
                <div>
                  <label className="text-xs uppercase font-bold text-slate-500">Read Link (Optional)</label>
                  <input 
                    className="w-full bg-[#0f172a] border border-slate-600 rounded-lg p-3 mt-1 outline-none"
                    value={form.link}
                    onChange={(e) => setForm({...form, link: e.target.value})}
                    placeholder="https://..."
                  />
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-95">
                  Save to Blockchain
                </button>
              </form>
            </div>
          </div>

          {/* List Section */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold mb-4 flex items-center">
              Your Library 
              <span className="ml-3 text-xs bg-blue-900 text-blue-300 px-2 py-1 rounded-full">{comics.length} Comics</span>
            </h2>
            
            {loading ? (
              <div className="text-center py-20 text-slate-500 italic">Reading ledger...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {comics.map((comic) => (
                  <div key={comic.id} className="group bg-[#1e293b] border border-slate-700 p-5 rounded-2xl hover:border-blue-500 transition-all shadow-sm">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition">{comic.title}</h3>
                      <button onClick={() => handleDelete(comic.id)} className="text-slate-600 hover:text-red-500">✕</button>
                    </div>
                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <p className="text-xs text-slate-500 uppercase">Current Chapter</p>
                        <p className="text-2xl font-black text-white">{comic.last_read_chapter}</p>
                      </div>
                      <a 
                        href={comic.link} 
                        target="_blank" 
                        className="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-md border border-slate-600"
                      >
                        Read Online ↗
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {!loading && comics.length === 0 && (
              <div className="bg-[#1e293b]/50 border-2 border-dashed border-slate-700 rounded-2xl p-20 text-center">
                <p className="text-slate-500">No comics found. Start by adding one!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComicApp;