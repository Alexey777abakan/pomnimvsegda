import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MapPin, Heart, ChevronRight, User, Menu, BookOpen, Star } from 'lucide-react'

const people = [
  { id: 1, name: 'Минохмат Ауходеев', year: '1910 — 1985', role: 'Ветеран ВОВ', image: '/portrait-1.png' },
  { id: 2, name: 'Елена Соколова', year: '1922 — 2001', role: 'Военный врач', image: '/portrait-2.png' },
  { id: 3, name: 'Тимофей Яковлев', year: '1915 — 1990', role: 'Труженик тыла', image: '/portrait-3.png' },
]

const TABS = [
  { id: 'memory-pages', label: 'Страницы памяти' },
  { id: 'memories', label: 'Воспоминания' },
  { id: 'places', label: 'Памятные места' },
]

function App() {
  const [activeTab, setActiveTab] = useState('memory-pages')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen flex flex-col w-full bg-[#f5f4f0]" style={{ fontFamily: "'Cormorant Garamond', 'Playfair Display', serif" }}>

      {/* ── NAVIGATION ─────────────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
          ? 'bg-[#f5f4f0]/95 backdrop-blur-md border-b border-[#c8b89a]/30 py-3 shadow-sm'
          : 'bg-gradient-to-b from-black/70 to-transparent border-b border-transparent py-6'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group">
            <span className="text-3xl text-[#cd9e5c] transition-transform group-hover:rotate-180 duration-700 leading-none">∞</span>
            <span className={`text-base tracking-[0.25em] font-semibold uppercase transition-colors duration-300 ${scrolled ? 'text-[#2a2520]' : 'text-white'}`}>
              ПомнимВсегда.РФ
            </span>
          </div>

          {/* Tabs */}
          <div className="hidden md:flex items-center gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2 text-xs tracking-[0.15em] uppercase font-medium transition-all duration-300 rounded-full cursor-pointer ${activeTab === tab.id
                  ? scrolled ? 'text-[#2a2520] bg-[#cd9e5c]/15' : 'text-white bg-white/15'
                  : scrolled ? 'text-[#6b5e4e] hover:text-[#2a2520]' : 'text-white/70 hover:text-white'
                  }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#cd9e5c]"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2">
            <button className={`p-2 rounded-full transition-all cursor-pointer ${scrolled ? 'text-[#6b5e4e] hover:bg-[#2a2520]/10' : 'text-white/80 hover:bg-white/10'}`}>
              <Search size={17} />
            </button>
            <button className={`p-2 rounded-full transition-all cursor-pointer ${scrolled ? 'text-[#6b5e4e] hover:bg-[#2a2520]/10' : 'text-white/80 hover:bg-white/10'}`}>
              <User size={17} />
            </button>
            <button
              onClick={() => setActiveTab('memory-pages')}
              className="ml-2 px-4 py-2 text-xs tracking-widest uppercase font-semibold bg-[#cd9e5c] hover:bg-[#b8893f] text-white rounded-full transition-all hover:shadow-lg hover:shadow-[#cd9e5c]/30 cursor-pointer"
            >
              Создать
            </button>
          </div>

          <button className={`md:hidden p-2 cursor-pointer ${scrolled ? 'text-[#2a2520]' : 'text-white'}`}>
            <Menu size={20} />
          </button>
        </div>
      </motion.nav>

      {/* ── HERO ───────────────────────────────────────────── */}
      <div className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/bg-premium.png')` }}
        />
        {/* Layered overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-[#f5f4f0]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/10 to-black/30" />
        {/* Extra darkening behind text only */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full max-w-5xl h-[60%] bg-black/25 blur-3xl rounded-full" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* Eyebrow */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-[#cd9e5c]/60" />
              <span className="text-[#cd9e5c] text-sm tracking-[0.35em] uppercase font-sans font-medium">Никто не забыт</span>
              <div className="h-px w-12 bg-[#cd9e5c]/60" />
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif mb-6 leading-[1.05] drop-shadow-2xl" style={{ fontWeight: 400, letterSpacing: '-0.01em' }}>
              Увековечьте память<br />
              <span className="italic font-light">о ваших героях</span>
            </h1>

            <p className="text-base md:text-lg text-white/80 font-sans font-light max-w-xl mx-auto mb-10 leading-relaxed">
              Сохраняем истории жизней для будущих поколений.<br />Создайте цифровую страницу вечной памяти.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab('memory-pages')}
                className="px-8 py-4 bg-[#cd9e5c] hover:bg-[#b8893f] text-white rounded-full transition-all shadow-[0_0_25px_rgba(205,158,92,0.4)] hover:shadow-[0_0_40px_rgba(205,158,92,0.6)] font-sans tracking-widest uppercase text-xs font-semibold flex items-center gap-2 cursor-pointer"
              >
                Создать страницу памяти <ChevronRight size={16} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab('memory-pages')}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white rounded-full backdrop-blur-sm transition-all font-sans tracking-widest uppercase text-xs font-medium flex items-center gap-2 cursor-pointer"
              >
                Найти человека <Search size={16} />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans">Листайте вниз</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </div>

      {/* ── STATS BAR ──────────────────────────────────────── */}
      <div className="w-full bg-[#2a2520] py-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 md:grid-cols-3 gap-6 text-center">
          {[
            { num: '12 450', label: 'Страниц памяти' },
            { num: '87 000', label: 'Посетителей в месяц' },
            { num: '230+', label: 'Памятных мест' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl md:text-3xl text-[#cd9e5c] font-serif mb-1">{s.num}</div>
              <div className="text-[#9e8e7e] text-xs tracking-widest uppercase font-sans">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── MAIN CONTENT ───────────────────────────────────── */}
      <main className="w-full max-w-7xl mx-auto px-4 md:px-10 py-20 flex-grow">
        <AnimatePresence mode="wait">

          {/* СТРАНИЦЫ ПАМЯТИ */}
          {activeTab === 'memory-pages' && (
            <motion.div
              key="memory-pages"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
            >
              <div className="flex justify-between items-end mb-12">
                <div>
                  <p className="text-[#cd9e5c] text-xs tracking-[0.3em] uppercase font-sans mb-3">Вечная память</p>
                  <h2 className="text-4xl md:text-5xl font-serif text-[#2a2520]" style={{ fontWeight: 400 }}>Наши герои</h2>
                </div>
                <motion.button
                  whileHover={{ x: 4 }}
                  className="hidden md:flex items-center gap-2 text-[#cd9e5c] hover:text-[#b8893f] transition-colors text-sm font-sans cursor-pointer"
                >
                  Смотреть всех <ChevronRight size={15} />
                </motion.button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {people.map((person, i) => (
                  <motion.div
                    key={person.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.12, duration: 0.5 }}
                    whileHover={{ y: -6 }}
                    className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500 cursor-pointer bg-white"
                  >
                    <div className="relative h-[420px] overflow-hidden">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-105 grayscale group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                      {/* Heart button */}
                      <motion.button
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-rose-500 transition-all cursor-pointer z-10"
                      >
                        <Heart size={16} />
                      </motion.button>
                    </div>

                    {/* Info overlay */}
                    <div className="absolute bottom-0 left-0 w-full p-7">
                      <p className="text-[#cd9e5c] text-xs tracking-[0.25em] font-sans mb-2">{person.year}</p>
                      <h3 className="text-2xl font-serif text-white leading-tight mb-2">{person.name}</h3>
                      <div className="flex items-center gap-2 text-white/60 text-sm font-sans font-light">
                        <Star size={10} className="fill-[#cd9e5c] text-[#cd9e5c]" />
                        {person.role}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA block */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-16 p-10 rounded-3xl border border-[#c8b89a]/40 bg-white/60 backdrop-blur-sm flex flex-col md:flex-row items-center justify-between gap-6"
              >
                <div>
                  <p className="text-[#cd9e5c] text-xs tracking-widest uppercase font-sans mb-2">Поделитесь историей</p>
                  <h3 className="text-2xl font-serif text-[#2a2520]">Создайте страницу памяти для вашего близкого</h3>
                </div>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex-shrink-0 px-8 py-4 bg-[#2a2520] hover:bg-[#3d3530] text-white rounded-full text-xs tracking-widest uppercase font-sans font-semibold transition-all cursor-pointer"
                >
                  Начать сейчас
                </motion.button>
              </motion.div>
            </motion.div>
          )}

          {/* ВОСПОМИНАНИЯ */}
          {activeTab === 'memories' && (
            <motion.div
              key="memories"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="max-w-4xl mx-auto py-10"
            >
              <div className="text-center mb-14">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="h-px w-10 bg-[#cd9e5c]/50" />
                  <BookOpen size={22} className="text-[#cd9e5c]" strokeWidth={1.5} />
                  <div className="h-px w-10 bg-[#cd9e5c]/50" />
                </div>
                <h2 className="text-4xl md:text-5xl font-serif text-[#2a2520]" style={{ fontWeight: 400 }}>Слова, идущие от сердца</h2>
              </div>

              <div className="space-y-6">
                {[
                  { text: 'Бесценный проект для будущих поколений. Теперь вся наша большая семья может заходить на страницу дедушки из любого уголка мира. Это место, где живёт его улыбка.', author: 'Анна Константинова', city: 'Москва' },
                  { text: 'Спасибо, что даёте нам возможность сохранить не только фотографию, но и целую жизнь — со всеми историями, медалями и воспоминаниями.', author: 'Игорь Мельников', city: 'Новосибирск' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="relative p-10 bg-white rounded-3xl shadow-sm border border-[#e8ddd2]"
                  >
                    <span className="absolute top-4 left-7 text-8xl text-[#f0e8e0] font-serif leading-none select-none">"</span>
                    <p className="relative z-10 text-xl md:text-2xl text-[#3d3530] leading-relaxed font-serif italic mb-8">{item.text}</p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-px bg-[#cd9e5c]" />
                      <div>
                        <p className="text-[#2a2520] font-sans font-semibold text-sm">{item.author}</p>
                        <p className="text-[#9e8e7e] font-sans text-xs tracking-wider">{item.city}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ПАМЯТНЫЕ МЕСТА */}
          {activeTab === 'places' && (
            <motion.div
              key="places"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
            >
              <div className="mb-12">
                <p className="text-[#cd9e5c] text-xs tracking-[0.3em] uppercase font-sans mb-3">Физические мемориалы</p>
                <h2 className="text-4xl md:text-5xl font-serif text-[#2a2520]" style={{ fontWeight: 400 }}>Памятные локации</h2>
              </div>

              <div className="rounded-3xl overflow-hidden shadow-2xl relative h-[520px] bg-[#1a1c20]">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-50 grayscale"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1600')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c20]/95 via-[#1a1c20]/40 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-12 flex flex-col md:flex-row items-end justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <MapPin size={20} className="text-[#cd9e5c]" />
                      <span className="text-[#cd9e5c] text-xs tracking-widest uppercase font-sans">Черногорск</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl text-white font-serif mb-3">Аллея Памяти</h3>
                    <p className="text-white/60 font-sans font-light max-w-sm">Физический мемориал с QR-кодами, ведущими на цифровые страницы героев</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex-shrink-0 px-6 py-3 bg-[#cd9e5c] hover:bg-[#b8893f] text-white rounded-full text-xs tracking-widest uppercase font-sans font-semibold transition-all cursor-pointer"
                  >
                    Предложить место
                  </motion.button>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                {['Добавить локацию', 'Скачать QR-баннер', 'Связаться с организаторами'].map((label, i) => (
                  <motion.button
                    key={label}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="p-5 bg-white border border-[#e8ddd2] rounded-2xl text-[#2a2520] font-sans text-sm font-medium hover:border-[#cd9e5c] hover:shadow-md transition-all cursor-pointer text-left"
                  >
                    <ChevronRight size={16} className="text-[#cd9e5c] mb-3" />
                    {label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* ── FOOTER ─────────────────────────────────────────── */}
      <footer className="w-full bg-[#1e1b18] text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-10">
          <div className="flex flex-col md:flex-row justify-between gap-12 pb-12 border-b border-white/10">
            <div className="max-w-xs">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-3xl text-[#cd9e5c]">∞</span>
                <span className="text-base tracking-[0.2em] uppercase font-serif">ПомнимВсегда.РФ</span>
              </div>
              <p className="text-[#7a6e64] font-sans font-light text-sm leading-relaxed">
                Сохраняем память людей, которая живёт вечно. Создано с уважением к каждой истории.
              </p>
            </div>
            <div className="flex gap-16">
              {[
                { title: 'Проект', items: ['О нас', 'Правила', 'Партнёры'] },
                { title: 'Связь', items: ['Поддержка', 'Контакты', 'Telegram'] },
              ].map((col) => (
                <div key={col.title}>
                  <h4 className="text-[#cd9e5c] font-sans font-semibold text-xs tracking-[0.25em] uppercase mb-5">{col.title}</h4>
                  <ul className="space-y-3">
                    {col.items.map((item) => (
                      <li key={item} className="text-[#7a6e64] font-sans font-light text-sm hover:text-white transition-colors cursor-pointer">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-[#4a4440] font-sans">
            <p>© 2026 ПомнимВсегда.РФ. Все права защищены.</p>
            <p>Создан с душой и уважением</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
