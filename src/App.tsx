import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus,
  MessageSquare,
  Settings,
  Lock,
  Eye,
  EyeOff,
  Save,
  Trash2,
  X,
  Menu,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { ZionChat } from './components/ZionChat';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const ADMIN_PASS = 'Adr@#$212548';

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === ADMIN_PASS) {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Frequência de acesso incorreta. Tente novamente.');
      setAdminPassword('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAdminPassword('');
    setIsAdminModalOpen(false);
  };

  return (
    <div className="flex h-screen bg-[#212121] text-[#ececec] font-sans selection:bg-[#f27d26]/30 overflow-hidden">
      <div className="noise" />
      
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? '260px' : '0px' }}
        className="bg-[#171717] flex-shrink-0 overflow-hidden flex flex-col border-r border-white/5"
      >
        <div className="w-[260px] h-full flex flex-col p-3">
          <button className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#2f2f2f] transition-colors mb-4 border border-white/10">
            <Plus size={16} />
            <span className="text-sm font-medium">Nova Transmissão</span>
          </button>

          <div className="flex-1 overflow-y-auto space-y-1">
            <div className="px-3 py-2 text-[10px] font-mono uppercase opacity-40 tracking-widest">Histórico Quântico</div>
            {[
              "Convergência Não-Dual",
              "Protocolo Zion 999",
              "Insights de Neurociência",
              "Geometria Sagrada Ih"
            ].map((item, i) => (
              <button key={i} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#2f2f2f] transition-colors text-sm text-left truncate group">
                <MessageSquare size={14} className="opacity-40 group-hover:opacity-100" />
                <span className="truncate">{item}</span>
              </button>
            ))}
          </div>

          <div className="mt-auto pt-4 border-t border-white/5 space-y-1">
            <button 
              onClick={() => setIsAdminModalOpen(true)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#2f2f2f] transition-colors text-sm"
            >
              <Settings size={16} className="opacity-40" />
              <span>Configurações Zion</span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative">
        {/* Header / Top Bar */}
        <header className="h-14 flex items-center justify-between px-4 border-b border-white/5 bg-[#212121]/80 backdrop-blur-md z-30">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-[#2f2f2f] rounded-lg transition-colors text-white/60"
            >
              {isSidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
            </button>
            <div className="flex items-center gap-2 ml-2">
              <div className="w-6 h-6 rounded-full bg-[#00f2ff]/20 flex items-center justify-center border border-[#00f2ff]/30">
                <Sparkles size={12} className="text-[#00f2ff]" />
              </div>
              <h1 className="font-serif italic text-lg tracking-tight">777IA <span className="text-[10px] font-mono opacity-40 not-italic ml-1 uppercase">v3.0</span></h1>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00ff00] animate-pulse" />
              <span className="text-[9px] font-mono uppercase opacity-70 tracking-widest">Zion Active</span>
            </div>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-hidden flex flex-col items-center relative">
          <div className="w-full max-w-3xl h-full flex flex-col">
            <ZionChat />
          </div>
        </div>
      </div>

      {/* Admin Modal */}
      <AnimatePresence>
        {isAdminModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-[#2f2f2f] rounded-3xl border border-white/10 overflow-hidden shadow-2xl"
            >
              {!isAuthenticated ? (
                <div className="p-8">
                  <div className="flex flex-col items-center text-center mb-8">
                    <div className="w-16 h-16 bg-[#f27d26]/20 rounded-full flex items-center justify-center mb-4 border border-[#f27d26]/30">
                      <Lock size={32} className="text-[#f27d26]" />
                    </div>
                    <h2 className="text-2xl font-serif italic">Acesso Restrito</h2>
                    <p className="text-xs font-mono uppercase opacity-40 mt-2 tracking-widest">Administrador Zion</p>
                  </div>

                  <form onSubmit={handleAdminLogin} className="space-y-4">
                    <div className="relative">
                      <input 
                        type={showPassword ? "text" : "password"}
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="Chave de Frequência"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-5 text-sm focus:outline-none focus:border-[#f27d26]/50 transition-all font-mono"
                        autoFocus
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>

                    {loginError && (
                      <p className="text-[10px] text-red-500 font-mono text-center animate-pulse">
                        {loginError}
                      </p>
                    )}

                    <div className="flex gap-3 pt-2">
                      <button 
                        type="button"
                        onClick={() => setIsAdminModalOpen(false)}
                        className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-mono uppercase hover:bg-white/10 transition-all"
                      >
                        Cancelar
                      </button>
                      <button 
                        type="submit"
                        className="flex-1 py-3 rounded-xl bg-[#f27d26] text-black font-bold text-xs font-mono uppercase hover:bg-[#f27d26]/80 transition-all"
                      >
                        Autenticar
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-2xl font-serif italic">Configurações</h2>
                      <p className="text-[10px] font-mono uppercase opacity-40 tracking-widest">Painel de Controle Zion</p>
                    </div>
                    <button 
                      onClick={handleLogout}
                      className="p-2 text-white/30 hover:text-red-500 transition-colors"
                      title="Sair"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono uppercase opacity-40 ml-1">Instrução de Sistema</label>
                      <textarea 
                        className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-xs font-mono focus:outline-none focus:border-[#00f2ff]/50 transition-all resize-none"
                        defaultValue="Protocolo Zion v3.0 ativo. SDR em monitoramento constante..."
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                        <p className="text-[10px] font-mono uppercase opacity-40 mb-2">Modo Debug</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono">Inativo</span>
                          <div className="w-8 h-4 bg-white/10 rounded-full relative">
                            <div className="absolute left-1 top-1 w-2 h-2 bg-white/30 rounded-full" />
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                        <p className="text-[10px] font-mono uppercase opacity-40 mb-2">Logs Quânticos</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono">Ativo</span>
                          <div className="w-8 h-4 bg-[#00ff00]/20 rounded-full relative">
                            <div className="absolute right-1 top-1 w-2 h-2 bg-[#00ff00]" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-white/10">
                      <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#00f2ff]/10 border border-[#00f2ff]/30 text-[#00f2ff] text-xs font-mono uppercase hover:bg-[#00f2ff]/20 transition-all">
                        <Save size={14} />
                        Salvar Alterações
                      </button>
                      <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-mono uppercase hover:bg-red-500/20 transition-all">
                        <Trash2 size={14} />
                        Limpar Memória Zion
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
