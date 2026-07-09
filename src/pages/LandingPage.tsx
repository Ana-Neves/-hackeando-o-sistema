import { Link } from 'react-router-dom';
import { Compass, Target, Map, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { Logo } from '../components/Logo';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F4F0E6] text-[#2B2A29] font-sans">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between max-w-6xl mx-auto border-b border-stone-200/50">
        <div className="flex items-center gap-3">
          <Logo className="w-12 h-12" />
          <span className="font-bold text-xl tracking-tight leading-tight">Hackeando<br/>o Sistema</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium hover:text-[#D75C44] transition-colors">Entrar</Link>
          <Link to="/signup" className="text-sm font-bold bg-[#D75C44] text-white px-5 py-2.5 rounded-xl hover:bg-[#c2503a] transition-colors shadow-sm">Cadastre-se</Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="px-6 py-20 max-w-6xl mx-auto text-center space-y-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-stone-900 max-w-4xl mx-auto leading-tight"
          >
            A educação pode mudar tudo. <span className="text-amber-600">Nós ajudamos a encontrar o caminho.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-stone-600 max-w-2xl mx-auto"
          >
            Acesso à universidade, bolsas de estudo, cultura e apoio emocional. A plataforma que conecta você às oportunidades que transformam realidades.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link to="/signup" className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-amber-600/20">
              Começar minha jornada
            </Link>
            <a href="#conhecer" className="w-full sm:w-auto bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 px-8 py-4 rounded-xl font-bold text-lg transition-colors">
              Conhecer o projeto
            </a>
          </motion.div>
        </section>

        {/* Methodology Storytelling */}
        <section id="conhecer" className="bg-white py-24 border-t border-stone-200">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-6">A Tecnologia Social por trás do Hackeando o Sistema</h2>
              <p className="text-lg text-stone-600 max-w-3xl mx-auto">
                O Hackeando o Sistema não é apenas uma plataforma de oportunidades. É o ecossistema digital que estende uma intervenção educacional imersiva de 5 dias focada em mobilidade social, empoderamento cognitivo e expansão cultural.
              </p>
            </div>

            <div className="space-y-24">
              {/* Pillar 1 */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 text-rose-700 font-bold text-sm">
                    <span>❤️</span> Capital Emocional
                  </div>
                  <h3 className="text-3xl font-bold text-stone-900">1. Memory Leak<br/><span className="text-stone-400 font-medium">Diagnóstico do Sistema</span></h3>
                  <div className="space-y-4 text-stone-600 text-lg">
                    <p>Muitos jovens acreditam que a falta de progresso é apenas falta de esforço. O Hackeando o Sistema ensina que realidades difíceis consomem recursos cognitivos.</p>
                    <p>O objetivo é compreender a escassez cognitiva, a sobrecarga mental e como a pressão da sobrevivência diária afeta a tomada de decisões, além de entender como rotinas e ambientes podem drenar nossa energia.</p>
                  </div>
                  <blockquote className="border-l-4 border-amber-500 pl-6 text-xl font-medium text-stone-900 italic">
                    "Antes de mudar o futuro, precisamos entender o sistema que está rodando em segundo plano."
                  </blockquote>
                </div>
                <div className="order-1 md:order-2 bg-stone-100 rounded-3xl aspect-square flex items-center justify-center border border-stone-200">
                  <span className="text-9xl">🧠</span>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="bg-stone-100 rounded-3xl aspect-square flex items-center justify-center border border-stone-200">
                  <span className="text-9xl">🛡️</span>
                </div>
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 text-rose-700 font-bold text-sm">
                    <span>❤️</span> Capital Emocional
                  </div>
                  <h3 className="text-3xl font-bold text-stone-900">2. Firewall Emocional<br/><span className="text-stone-400 font-medium">Direção vs Reação</span></h3>
                  <div className="space-y-4 text-stone-600 text-lg">
                    <p>Este pilar ajuda os estudantes a entender reações automáticas, ciclos de autossabotagem e a tomada de decisão sob pressão.</p>
                    <p>Combatemos a romantização da pobreza. O objetivo não é glorificar o sofrimento, mas criar estratégias para interromper ciclos que impedem o crescimento.</p>
                  </div>
                  <blockquote className="border-l-4 border-amber-500 pl-6 text-xl font-medium text-stone-900 italic">
                    "Você não precisa apenas resistir ao sistema. Você precisa aprender a navegar nele."
                  </blockquote>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-bold text-sm">
                    <span>📚</span> Capital Cultural
                  </div>
                  <h3 className="text-3xl font-bold text-stone-900">3. Antivírus Cultural<br/><span className="text-stone-400 font-medium">Expansão de Horizonte</span></h3>
                  <div className="space-y-4 text-stone-600 text-lg">
                    <p>Cultura, arte, história, música, literatura e conhecimento são ferramentas de mobilidade.</p>
                    <p>Eles ajudam os estudantes a expandir a imaginação sobre futuros possíveis, construir capital cultural, desenvolver pensamento crítico e proteger a mente contra a desesperança.</p>
                  </div>
                  <blockquote className="border-l-4 border-amber-500 pl-6 text-xl font-medium text-stone-900 italic">
                    "O conhecimento amplia o mapa de possibilidades."
                  </blockquote>
                </div>
                <div className="order-1 md:order-2 bg-stone-100 rounded-3xl aspect-square flex items-center justify-center border border-stone-200">
                  <span className="text-9xl">🔭</span>
                </div>
              </div>

              {/* Pillar 4 */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="bg-stone-100 rounded-3xl aspect-square flex items-center justify-center border border-stone-200">
                  <span className="text-9xl">🚪</span>
                </div>
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm">
                      <span>💰</span> Capital Econômico
                    </div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">
                      <span>🤝</span> Capital Social
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-stone-900">4. Encontrando Backdoors<br/><span className="text-stone-400 font-medium">O Mapa de Oportunidades</span></h3>
                  <div className="space-y-4 text-stone-600 text-lg">
                    <p>Muitas oportunidades existem, mas os estudantes frequentemente não sabem como acessá-las.</p>
                    <p>Neste pilar, ensinamos como encontrar bolsas de estudo, entender sistemas públicos, acessar cursos e programas, e como decodificar a burocracia do sistema.</p>
                  </div>
                  <blockquote className="border-l-4 border-amber-500 pl-6 text-xl font-medium text-stone-900 italic">
                    "O sistema possui caminhos escondidos. Nós ensinamos onde encontrá-los."
                  </blockquote>
                </div>
              </div>

              {/* Pillar 5 */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 font-bold text-sm">
                    <span>🏅</span> Capital Simbólico
                  </div>
                  <h3 className="text-3xl font-bold text-stone-900">5. Acesso Root<br/><span className="text-stone-400 font-medium">Construindo o Futuro</span></h3>
                  <div className="space-y-4 text-stone-600 text-lg">
                    <p>O estágio final representa a autonomia. Os estudantes completam a jornada entendendo que seu futuro é construído através de ações acumuladas e que pensar a longo prazo importa.</p>
                    <p>Pequenas decisões hoje criam grandes oportunidades amanhã.</p>
                  </div>
                  <blockquote className="border-l-4 border-amber-500 pl-6 text-xl font-medium text-stone-900 italic">
                    "Depois dessa jornada, o estudante deixa de ser apenas usuário do sistema. Ele aprende a acessar suas próprias possibilidades."
                  </blockquote>
                </div>
                <div className="order-1 md:order-2 bg-stone-100 rounded-3xl aspect-square flex items-center justify-center border border-stone-200">
                  <span className="text-9xl">🚀</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="bg-stone-900 py-24 text-white">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
            <h2 className="text-4xl font-bold mb-8">Nossa Missão</h2>
            <div className="grid sm:grid-cols-2 gap-8 text-left">
              <div className="bg-stone-800 p-8 rounded-3xl">
                <h4 className="text-xl font-bold mb-4 flex items-center gap-3">
                  <span className="bg-stone-700 w-10 h-10 rounded-full flex items-center justify-center">1</span> 
                  Reduzir Evasão
                </h4>
                <p className="text-stone-400">Combater a evasão escolar e a falta de perspectiva, mostrando caminhos concretos.</p>
              </div>
              <div className="bg-stone-800 p-8 rounded-3xl">
                <h4 className="text-xl font-bold mb-4 flex items-center gap-3">
                  <span className="bg-stone-700 w-10 h-10 rounded-full flex items-center justify-center">2</span> 
                  Projeto de Vida
                </h4>
                <p className="text-stone-400">Apoiar os estudantes na construção de projetos de vida sólidos e realizáveis.</p>
              </div>
              <div className="bg-stone-800 p-8 rounded-3xl">
                <h4 className="text-xl font-bold mb-4 flex items-center gap-3">
                  <span className="bg-stone-700 w-10 h-10 rounded-full flex items-center justify-center">3</span> 
                  Ampliar Acessos
                </h4>
                <p className="text-stone-400">Aumentar o acesso a oportunidades educacionais, culturais e profissionais.</p>
              </div>
              <div className="bg-stone-800 p-8 rounded-3xl">
                <h4 className="text-xl font-bold mb-4 flex items-center gap-3">
                  <span className="bg-stone-700 w-10 h-10 rounded-full flex items-center justify-center">4</span> 
                  Visão de Longo Prazo
                </h4>
                <p className="text-stone-400">Desenvolver a visão de longo prazo e a autonomia para navegar no sistema.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-stone-900 border-t border-stone-800 py-8">
        <div className="max-w-7xl mx-auto px-6 flex justify-center">
          <Link to="/admin/login" className="text-stone-500 hover:text-stone-300 text-sm transition-colors">
            Acesso Administrativo
          </Link>
        </div>
      </footer>
    </div>
  );
}
