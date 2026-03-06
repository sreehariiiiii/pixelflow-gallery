import { useState, useMemo } from 'react';

const DATA = [
  { id: 1, name: 'Alpine Summit', category: 'Nature', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: 'Tokyo District', category: 'Urban', url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'Pacific Coast', category: 'Nature', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'Berlin Metro', category: 'Urban', url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80' },
  { id: 5, name: 'Redwood Path', category: 'Nature', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80' },
  { id: 6, name: 'New York Alley', category: 'Urban', url: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80' },
];

export default function GalleryApp() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImg, setSelectedImg] = useState(null);

  // Memoized filtering for better performance
  const filteredData = useMemo(() => {
    return DATA.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCat;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 p-6 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <h1 className="text-2xl font-black tracking-tight text-slate-800">PIXEL<span className="text-blue-600">FLOW</span></h1>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <input 
              type="text"
              placeholder="Search inspiration..."
              className="px-4 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-blue-500 outline-none transition-all w-full md:w-64"
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="flex bg-slate-200 p-1 rounded-full">
              {['All', 'Nature', 'Urban'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredData.map(item => (
            <div 
              key={item.id}
              onClick={() => setSelectedImg(item)}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-400 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square overflow-hidden">
                <img 
                  src={item.url} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-sm font-medium">View Project →</span>
                </div>
              </div>
              <div className="p-4">
                <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">{item.category}</span>
                <h2 className="text-lg font-bold mt-1 text-slate-800">{item.name}</h2>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredData.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg">No matches found for "{search}"</p>
            <button onClick={() => {setSearch(''); setActiveCategory('All')}} className="mt-4 text-blue-500 font-bold underline">Clear filters</button>
          </div>
        )}
      </main>

      {/* MODAL / LIGHTBOX */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImg(null)}
        >
          <div className="relative max-w-5xl w-full flex flex-col items-center animate-in zoom-in-95 duration-300">
            <button className="absolute -top-12 right-0 text-white hover:text-blue-400 text-4xl transition-colors">&times;</button>
            <img src={selectedImg.url} alt={selectedImg.name} className="max-h-[75vh] w-auto rounded-xl shadow-2xl border border-white/10" />
            <div className="mt-6 text-center">
              <h3 className="text-white text-3xl font-black italic uppercase tracking-tighter">{selectedImg.name}</h3>
              <p className="text-blue-400 font-mono mt-2 tracking-widest">{selectedImg.category}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
