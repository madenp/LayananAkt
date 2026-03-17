const { useState, useEffect, useMemo } = React;

// TODO: Ganti URL dengan URL Web App Apps Script milik anda (Deploy -> New Deployment -> Web App)
const API_URL = "https://script.google.com/macros/s/AKfycbwH4IdBeNsWVVCIEszuWN_7YID4XjrVqp8BNJQARfyWIBhmBh4LWVKreCc-vgE_6clDTA/exec";

// Mapping Label Kolom Sesuai Request User
const COLUMN_LABELS = {
  "A": "Time Stamp",
  "B": "Nama",
  "C": "NIM",
  "D": "No WA",
  "E": "Link Download",
  "F": "Status"
};

// Ikon sederhana
const LoadingIcon = () => (
    <svg className="animate-spin h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const Footer = ({ className = "" }) => (
    <div className={`py-6 text-center ${className}`}>
        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">
            &copy; 2026 Layanan Akademik v1.0 • Developed by @madenp_ (instagram)
        </p>
    </div>
);

// --- SEPARATED COMPONENTS ---

const LandingPage = ({ setHash }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans">
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 animate-slide-down">
                {/* Menu Mahasiswa */}
                <div 
                    onClick={() => setHash('#user')}
                    className="group cursor-pointer relative bg-blue-600 rounded-3xl p-8 shadow-2xl shadow-blue-200 overflow-hidden transform transition-all hover:scale-[1.02] active:scale-95 flex flex-col items-center justify-center text-center"
                >
                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500 rounded-full opacity-20 transition-transform group-hover:scale-150 duration-700"></div>
                    <div className="relative z-10">
                        <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/20 backdrop-blur-md">
                            <svg viewBox="0 0 24 24" className="w-10 h-10 text-white fill-none stroke-current stroke-2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                        </div>
                        <h2 className="text-3xl font-extrabold text-white mb-2 italic tracking-tighter uppercase">Menu Mahasiswa</h2>
                        <p className="text-blue-100 font-medium mb-8">Ajukan Permohonan Surat Aktif Kuliah Secara Ringkas</p>
                        <span className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-extrabold text-sm uppercase tracking-widest shadow-lg">
                            Mulai Sekarang
                            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                        </span>
                    </div>
                </div>

                {/* Menu Admin */}
                <div 
                    onClick={() => setHash('#login')}
                    className="group cursor-pointer bg-white rounded-3xl p-8 shadow-xl border border-gray-100 flex flex-col items-center justify-center text-center transform transition-all hover:scale-[1.01] active:scale-95"
                >
                    <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-gray-100 text-gray-400 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-none stroke-current stroke-2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2 italic tracking-tighter uppercase">Menu Admin</h2>
                    <p className="text-gray-400 text-sm mb-8">Kelola Data dan Status Permohonan Mahasiswa</p>
                    <span className="inline-flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest group-hover:underline">
                        Masuk ke Dashboard
                    </span>
                </div>
            </div>
            <div className="absolute bottom-4 left-0 right-0">
                <Footer />
            </div>
        </div>
    );
};

const UserPage = ({ setHash }) => {
    const [loading, setLoading] = useState(true);

    return (
        <div className="h-screen bg-gray-50 font-sans antialiased overflow-hidden flex flex-col">
            <nav className="bg-white border-b border-gray-100 shadow-sm h-20 flex-shrink-0 flex items-center px-6 relative z-10">
                <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
                    <div className="flex items-center gap-4 animate-slide-down">
                        <button 
                            onClick={() => setHash('#landing')}
                            className="group"
                            title="Kembali ke Beranda"
                        >
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-100 hover:scale-110 active:scale-95 transition-all">
                                <svg viewBox="0 0 448 512" className="w-6 h-6" fill="rgb(59, 67, 255)">
                                    <path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.2 288 416 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-306.7 0L214.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"/>
                                </svg>
                            </div>
                        </button>
                        <div className="flex flex-col">
                            <h1 className="text-xl font-extrabold tracking-tighter text-blue-900 italic uppercase leading-none">PAKAR</h1>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Form Permohonan Mahasiswa</span>
                        </div>
                    </div>
                    
                    <div className="hidden md:flex items-center gap-2 text-gray-500 animate-slide-down" style={{animationDelay: '0.1s'}}>
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
                        <span className="text-xs font-medium">Mohon isi data dengan benar sesuai identitas akademik.</span>
                    </div>
                </div>
            </nav>

            <main className="flex-grow w-full bg-white relative">
                {loading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white z-20">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Memuat Formulir...</p>
                        </div>
                    </div>
                )}
                
                <iframe 
                    src="https://docs.google.com/forms/d/e/1FAIpQLSdWGqWsGSDcF116MvTcktsPof6CFVgo8spkqRW3re8hSOFoaQ/viewform?embedded=true" 
                    className="absolute inset-0 w-full h-full border-none"
                    onLoad={() => setLoading(false)}
                >Memuat…</iframe>
            </main>

            <div className="md:hidden bg-blue-600 text-white p-3 text-center text-[10px] font-bold uppercase tracking-widest z-20">
                Pastikan identitas yang diisi sudah benar
            </div>
            <Footer className="bg-white border-t border-gray-50" />
        </div>
    );
};

const LoginPage = ({ handleLogin, loginData, setLoginData, loginError, saving, setHash }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 font-sans">
            <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                <div className="bg-blue-600 p-8 text-center text-white relative">
                    <button 
                        onClick={() => setHash('#landing')}
                        className="absolute top-6 left-6 w-12 h-12 bg-white rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-xl group"
                        title="Kembali ke Beranda"
                    >
                        <svg viewBox="0 0 448 512" className="w-6 h-6" fill="rgb(59, 67, 255)">
                            <path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.2 288 416 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-306.7 0L214.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"/>
                        </svg>
                    </button>
                    <div className="w-16 h-16 bg-blue-500/50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-400">
                        <svg viewBox="0 0 24 24" className="w-10 h-10 text-white fill-none stroke-current stroke-2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    </div>
                    <h2 className="text-2xl font-bold italic tracking-tighter">PAKAR LOGIN</h2>
                    <p className="text-blue-100 text-sm mt-1">Pelayanan Aktif Kuliah Akademik Ringkas</p>
                </div>
                
                <form onSubmit={handleLogin} className="p-8 space-y-5">
                    {loginError && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-bold border border-red-100 text-center">
                            {loginError}
                        </div>
                    )}
                    
                    <div className="space-y-1">
                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">Username</label>
                        <input 
                            type="text"
                            required
                            value={loginData.username}
                            onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            placeholder="Username admin"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
                        <input 
                            type="password"
                            required
                            value={loginData.password}
                            onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            placeholder="••••••••"
                        />
                    </div>

                    <button 
                        type="submit"
                        disabled={saving}
                        className="w-full py-4 bg-blue-600 text-white rounded-xl font-extrabold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                        {saving ? <LoadingIcon /> : null}
                        {saving ? 'MEMVERIFIKASI...' : 'MASUK KE DASHBOARD'}
                    </button>
                </form>
                
                <Footer className="bg-gray-50 border-t border-gray-100" />
            </div>
        </div>
    );
};

const AdminPage = ({ 
    dataSheets, activeSheet, setActiveSheet, loading, error, fetchData, 
    handleLogout, handleEditClick, setConfirmModal, availableHeaders 
}) => {
    const sheetNames = Object.keys(dataSheets);
    const currentData = activeSheet ? dataSheets[activeSheet] : [];

    const SkeletonLoader = () => (
        <div className="animate-pulse flex flex-col gap-4">
            <div className="h-10 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-4">
               <div className="h-12 bg-gray-200 rounded"></div>
               <div className="h-12 bg-gray-100 rounded"></div>
               <div className="h-12 bg-gray-50 rounded"></div>
               <div className="h-12 bg-gray-100 rounded"></div>
               <div className="h-12 bg-gray-50 rounded"></div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 relative pb-12 font-sans">
            {/* Navbar */}
            <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-100">
                            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                        </div>
                        <h1 className="text-xl font-extrabold tracking-tighter text-blue-900 italic uppercase">PAKAR Dashboard</h1>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex flex-col items-end mr-4">
                             <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Admin Aktif</span>
                             <span className="text-xs font-bold text-gray-700">{localStorage.getItem('username')}</span>
                        </div>
                        <button 
                            onClick={fetchData}
                            className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white px-4 py-2 rounded-xl text-sm font-bold transition-all border border-blue-100 flex items-center gap-2"
                        >
                            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2"><path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
                            Refresh
                        </button>
                        <button 
                            onClick={handleLogout}
                            className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-xl text-sm font-bold transition-all border border-red-100"
                        >
                            Log Out
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {loading ? (
                    <SkeletonLoader />
                ) : error ? (
                    <div className="bg-red-50 text-red-700 p-6 rounded-xl border border-red-200 flex flex-col items-center justify-center text-center gap-4">
                        <svg className="w-12 h-12 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <p className="font-medium text-lg">{error}</p>
                        <button onClick={fetchData} className="px-4 py-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-md font-medium transition-colors">Coba Lagi</button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {/* Tab Sheets */}
                        {sheetNames.length > 0 && (
                            <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
                                {sheetNames.map(sheet => (
                                    <button
                                        key={sheet}
                                        onClick={() => setActiveSheet(sheet)}
                                        className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ease-in-out
                                            ${activeSheet === sheet 
                                                ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-200' 
                                                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                                            }`}
                                    >
                                        Sheet: {sheet}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Data Table Card */}
                        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50 bg-opacity-50">
                                <h2 className="text-lg font-semibold text-gray-800">
                                    Daftar Data - {activeSheet}
                                </h2>
                                <button onClick={fetchData} className="text-blue-600 hover:text-blue-800 flex items-center gap-2 text-sm font-medium bg-blue-50 px-3 py-1.5 rounded-md transition-colors hover:bg-blue-100">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                                    Refresh Data
                                </button>
                            </div>
                            
                            <div className="p-6">
                                {currentData.length === 0 ? (
                                    <div className="text-center text-gray-500 py-12">
                                        <p className="text-lg">Data kosong pada sheet ini.</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {[...currentData].reverse().map((row, idx) => {
                                            const name = row['B'] || "Tanpa Nama";
                                            const time = row['A'] || "Waktu tidak tersedia";
                                            
                                            const getFormattedTime = (str) => {
                                                if (!str || str === "Waktu tidak tersedia") return str;
                                                let d;
                                                if (str.includes('/')) {
                                                    const parts = str.split(' ');
                                                    const dateParts = parts[0].split('/');
                                                    const day = parseInt(dateParts[0], 10);
                                                    const month = parseInt(dateParts[1], 10) - 1;
                                                    const year = parseInt(dateParts[2], 10);
                                                    if (parts[1]) {
                                                        const timeParts = parts[1].split(':');
                                                        d = new Date(year, month, day, parseInt(timeParts[0], 10), parseInt(timeParts[1], 10), parseInt(timeParts[2] || 0, 10));
                                                    } else {
                                                        d = new Date(year, month, day);
                                                    }
                                                } else {
                                                    d = new Date(str);
                                                }
                                                if (isNaN(d.getTime())) return str;
                                                return new Intl.DateTimeFormat('id-ID', { 
                                                    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' 
                                                }).format(d);
                                            };
                                            const dayInfo = getFormattedTime(time);
                                            const nim = row['C'] || "-";
                                            const wa = row['D'] || "-";
                                            const downloadLink = row['E'] || "";

                                            const getWALink = (num, msg) => {
                                                if (!num || num === "-") return null;
                                                let clean = num.toString().replace(/\D/g, "");
                                                if (clean.startsWith("0")) clean = "62" + clean.slice(1);
                                                return `https://wa.me/${clean}?text=${encodeURIComponent(msg)}`;
                                            };
                                            
                                            const msg1 = `Halo ${name}, permohonan Surat Aktif Kuliah Anda sudah kami terima dan akan segera diproses. Terima kasih.`;
                                            const msg2 = `Halo ${name}, Surat Aktif Kuliah Anda sudah tersedia. Silakan download melalui link berikut: ${downloadLink}`;
                                            const waLink1 = getWALink(wa, msg1);
                                            const waLink2 = getWALink(wa, msg2);
                                            
                                            const otherFields = availableHeaders.filter(h => !['A', 'B', 'C', 'D', 'E', 'F'].includes(h));

                                            return (
                                                <div key={idx} className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group relative overflow-hidden">
                                                    {row['F'] === "Sudah di kirim" && (
                                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-[0.15]">
                                                            <span className="text-green-600 font-black text-6xl uppercase tracking-[0.2em] transform -rotate-[25deg] select-none border-y-8 border-green-600 py-2">
                                                                COMPLETE
                                                            </span>
                                                        </div>
                                                    )}
                                                    <div className="bg-blue-600 px-5 py-4 flex justify-between items-start">
                                                        <div className="flex flex-col">
                                                            <span className="text-blue-100 text-[10px] font-bold uppercase tracking-widest leading-none mb-1">Nama Pemohon</span>
                                                            <h3 className="text-white font-bold text-lg leading-tight line-clamp-1">{name}</h3>
                                                        </div>
                                                        <span className="bg-blue-500 text-blue-100 text-[10px] px-2 py-1 rounded font-mono">#{row.row_index}</span>
                                                    </div>

                                                    <div className="p-5 flex-grow space-y-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="bg-blue-50 p-2 rounded-lg text-blue-500"><svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></div>
                                                            <div className="flex flex-col">
                                                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Waktu Pengajuan</span>
                                                                <span className="text-sm text-gray-700 font-medium">{dayInfo} ({time.split(' ')[1] || ''})</span>
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center gap-3">
                                                            <div className="bg-blue-50 p-2 rounded-lg text-blue-500"><svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M7 7h10M7 12h10M7 17h10"/></svg></div>
                                                            <div className="flex flex-col">
                                                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">NIM</span>
                                                                <span className="text-sm text-gray-700 font-medium">{nim}</span>
                                                            </div>
                                                        </div>

                                                        <div className="space-y-3">
                                                            <div className="flex items-center gap-3">
                                                                <div className="bg-green-50 p-2 rounded-lg text-green-600"><svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div>
                                                                <div className="flex flex-col">
                                                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">WA</span>
                                                                    <span className="text-sm text-gray-700 font-medium">{wa}</span>
                                                                </div>
                                                            </div>
                                                            
                                                            <div className="flex items-center gap-3">
                                                                <div className="bg-blue-50 p-2 rounded-lg text-blue-500"><svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                                                                <div className="flex flex-col">
                                                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Status</span>
                                                                    <span className={`text-sm font-bold ${row['F'] ? 'text-blue-600' : 'text-orange-500 italic'}`}>
                                                                        {row['F'] || "Menunggu Konfirmasi"}
                                                                    </span>
                                                                </div>
                                                            </div>

                                                            <div className="flex flex-col gap-2 pt-2">
                                                                <button onClick={() => setConfirmModal({open: true, row, type: 'DITERIMA', waLink: waLink1, statusValue: 'Membuat Aktif Kuliah'})} className="flex items-center justify-center gap-2 bg-green-50 text-green-700 py-2.5 rounded-lg hover:bg-green-100 transition-colors text-[11px] font-bold border border-green-200">DITERIMA</button>
                                                                <button onClick={() => downloadLink && setConfirmModal({open: true, row, type: 'SIAP DOWNLOAD', waLink: waLink2, statusValue: 'Sudah di kirim'})} className={`flex items-center justify-center gap-2 py-2.5 rounded-lg transition-colors text-[11px] font-bold border ${downloadLink ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-50 text-gray-400 cursor-not-allowed'}`}>SIAP DOWNLOAD</button>
                                                            </div>
                                                        </div>

                                                        {otherFields.length > 0 && (
                                                            <div className="pt-2 mt-2 border-t border-gray-100 grid grid-cols-2 gap-2">
                                                                {otherFields.map(h => (
                                                                    <div key={h} className="flex flex-col">
                                                                        <span className="text-[9px] uppercase font-bold text-gray-400">{COLUMN_LABELS[h] || h}</span>
                                                                        <span className="text-xs text-gray-600 truncate">{row[h] || '-'}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="px-5 py-4 bg-gray-50 border-t border-gray-100">
                                                        <button 
                                                            onClick={() => handleEditClick(row)}
                                                            className="w-full py-2.5 bg-white border border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-200 rounded-xl font-bold text-xs uppercase tracking-widest shadow-sm"
                                                        >
                                                            Perbarui Status / Data
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

// --- MAIN APP COMPONENT ---

const App = () => {
    // Routing State
    const [hash, setHash] = useState(window.location.hash || '#landing');

    // Shared States
    const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');
    const [dataSheets, setDataSheets] = useState({});
    const [activeSheet, setActiveSheet] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [loginData, setLoginData] = useState({ username: '', password: '' });
    const [loginError, setLoginError] = useState("");

    // Modal States
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editingRow, setEditingRow] = useState(null);
    const [editFormData, setEditFormData] = useState({});
    const [saving, setSaving] = useState(false);
    const [confirmModal, setConfirmModal] = useState({ open: false, row: null, type: '', waLink: '', statusValue: '' });

    // Listen to hash change
    useEffect(() => {
        const handleHashChange = () => {
            const currentHash = window.location.hash || '#landing';
            // Specific handle for empty hash
            if (currentHash === "" || currentHash === "#") {
                setHash("#landing");
            } else {
                setHash(currentHash);
            }
        };
        window.addEventListener('hashchange', handleHashChange);
        // Initial check
        handleHashChange();
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    // Effect to update browser hash when state changes
    useEffect(() => {
        if (window.location.hash !== hash) {
            window.location.hash = hash;
        }
    }, [hash]);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(API_URL);
            const json = await response.json();
            if (json.status === "success") {
                setDataSheets(json.data);
                const sheets = Object.keys(json.data);
                if (sheets.length > 0 && !activeSheet) setActiveSheet(sheets[0]);
            } else {
                setError(json.message);
            }
        } catch (err) {
            setError(`Gagal mengambil data: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isLoggedIn && hash === '#admin') fetchData();
    }, [isLoggedIn, hash]);

    // Handle Login
    const handleLogin = async (e) => {
        e.preventDefault();
        setSaving(true);
        setLoginError("");
        try {
            const response = await fetch(`${API_URL}?action=login&username=${encodeURIComponent(loginData.username)}&password=${encodeURIComponent(loginData.password)}`);
            const res = await response.json();
            if (res.status === "success") {
                setIsLoggedIn(true);
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', loginData.username);
                setHash('#admin');
            } else {
                setLoginError(res.message);
            }
        } catch (err) {
            setLoginError("Koneksi gagal.");
        } finally {
            setSaving(false);
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        setHash('#landing');
    };

    const handleEditClick = (row) => {
        setEditingRow(row);
        const formData = { ...row };
        delete formData.row_index;
        setEditFormData(formData);
        setEditModalOpen(true);
    };

    const saveEdit = async () => {
        setSaving(true);
        try {
            const payload = { action: "update", sheetName: activeSheet, rowIndex: editingRow.row_index, data: editFormData };
            const response = await fetch(API_URL, { method: "POST", body: JSON.stringify(payload) });
            const json = await response.json();
            if (json.status === "success") {
                alert("Berhasil!");
                setEditModalOpen(false);
                fetchData();
            } else {
                alert("Error: " + json.message);
            }
        } catch (error) {
            alert("Terjadi kesalahan: " + error.message);
        } finally {
            setSaving(false);
        }
    };

    const handleWAConfirm = async () => {
        const { row, statusValue, waLink } = confirmModal;
        setSaving(true);
        try {
            const payload = { action: "update", sheetName: activeSheet, rowIndex: row.row_index, data: { "F": statusValue } };
            await fetch(API_URL, { method: "POST", body: JSON.stringify(payload) });
            window.open(waLink, "_blank");
            setConfirmModal({ ...confirmModal, open: false });
            fetchData();
        } catch (err) {
            window.open(waLink, "_blank");
            setConfirmModal({ ...confirmModal, open: false });
        } finally {
            setSaving(false);
        }
    };

    const availableHeaders = useMemo(() => {
        const currentData = activeSheet ? dataSheets[activeSheet] : [];
        if (!currentData || currentData.length === 0) return [];
        const keySet = new Set();
        currentData.forEach(row => Object.keys(row).forEach(k => {
            if (k !== 'row_index') keySet.add(k);
        }));
        return Array.from(keySet).sort();
    }, [dataSheets, activeSheet]);

    // Routing Logic
    let content;
    const currentHash = hash || '#landing';

    if (currentHash === '#user') {
        content = <UserPage setHash={setHash} />;
    } else if (currentHash === '#admin') {
        if (!isLoggedIn) {
            // Can't setHash during render, side effect or use empty return and let useEffect handle it
            // Simple guard: redirect via useEffect or just show login
            content = (
                <LoginPage 
                    handleLogin={handleLogin} 
                    loginData={loginData} 
                    setLoginData={setLoginData} 
                    loginError="Silahkan login terlebih dahulu untuk mengakses dashboard." 
                    saving={saving} 
                    setHash={setHash} 
                />
            );
        } else {
            content = (
                <AdminPage 
                    dataSheets={dataSheets} 
                    activeSheet={activeSheet} 
                    setActiveSheet={setActiveSheet} 
                    loading={loading} 
                    error={error} 
                    fetchData={fetchData} 
                    handleLogout={handleLogout} 
                    handleEditClick={handleEditClick} 
                    setConfirmModal={setConfirmModal} 
                    availableHeaders={availableHeaders}
                />
            );
        }
    } else if (currentHash === '#login') {
        if (isLoggedIn) {
            content = (
                <AdminPage 
                    dataSheets={dataSheets} 
                    activeSheet={activeSheet} 
                    setActiveSheet={setActiveSheet} 
                    loading={loading} 
                    error={error} 
                    fetchData={fetchData} 
                    handleLogout={handleLogout} 
                    handleEditClick={handleEditClick} 
                    setConfirmModal={setConfirmModal} 
                    availableHeaders={availableHeaders}
                />
            );
        } else {
            content = (
                <LoginPage 
                    handleLogin={handleLogin} 
                    loginData={loginData} 
                    setLoginData={setLoginData} 
                    loginError={loginError} 
                    saving={saving} 
                    setHash={setHash} 
                />
            );
        }
    } else {
        content = <LandingPage setHash={setHash} />;
    }

    return (
        <>
            {content}

            {/* SHARED MODALS */}
            {editModalOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 transition-opacity" onClick={() => !saving && setEditModalOpen(false)}>
                            <div className="absolute inset-0 bg-gray-900 opacity-75 backdrop-blur-sm"></div>
                        </div>
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
                        <div className="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
                            <div className="bg-white px-4 pt-5 pb-4 sm:p-6">
                                <h3 className="text-xl font-bold mb-4 border-b pb-3">Update Data (Baris {editingRow.row_index})</h3>
                                <div className="max-h-[60vh] overflow-y-auto space-y-4">
                                    {availableHeaders.map(h => (
                                        <div key={h}>
                                            <label className="block text-sm font-semibold text-gray-700">{COLUMN_LABELS[h] || h}</label>
                                            <input 
                                                type="text"
                                                value={editFormData[h] || ""}
                                                onChange={(e) => setEditFormData({...editFormData, [h]: e.target.value})}
                                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm border p-2 bg-gray-50"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-gray-50 px-4 py-3 sm:px-6 flex flex-row-reverse gap-2 border-t">
                                <button onClick={saveEdit} disabled={saving} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold disabled:opacity-50">Simpan</button>
                                <button onClick={() => setEditModalOpen(false)} disabled={saving} className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-bold">Batal</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {confirmModal.open && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <div className="fixed inset-0 bg-blue-900/60 backdrop-blur-sm" onClick={() => !saving && setConfirmModal({ ...confirmModal, open: false })}></div>
                    <div className="bg-white rounded-3xl p-6 shadow-2xl max-w-sm w-full relative text-center">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 mx-auto">
                             <svg viewBox="0 0 24 24" className="w-8 h-8 text-blue-600 fill-none stroke-current stroke-2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        </div>
                        <h3 className="text-xl font-bold mb-2">Konfirmasi Pengiriman</h3>
                        <p className="text-sm text-gray-500 mb-6">Kirim pesan ke <strong>{confirmModal.row['B']}</strong> dan update status menjadi <strong>"{confirmModal.statusValue}"</strong>?</p>
                        <div className="space-y-3">
                            <button onClick={handleWAConfirm} disabled={saving} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-200">Ya, Kirim & Update</button>
                            <button onClick={() => setConfirmModal({ ...confirmModal, open: false })} disabled={saving} className="w-full bg-gray-100 text-gray-600 py-3 rounded-xl font-bold">Batal</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
