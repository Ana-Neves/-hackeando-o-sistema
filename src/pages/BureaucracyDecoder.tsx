import { useState } from 'react';
import { ChevronRight, Search, FileText, Loader2, Landmark, PenTool, GraduationCap, FileSignature } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CapitalsList } from '../components/CapitalsList';
import { useGuides } from '../hooks/useGuides';

// Helper to map icon names to Lucide components
const IconMap: Record<string, any> = {
  PenTool: PenTool,
  Landmark: Landmark,
  GraduationCap: GraduationCap,
  FileSignature: FileSignature,
};

export function BureaucracyDecoder() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  // We use our new hook to fetch data, passing the search query as filter
  const { data: guides, isLoading, isError } = useGuides({ search: searchQuery });

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">Descomplicador</h1>
        <p className="text-stone-500 max-w-2xl">
          Sistemas burocráticos foram feitos para serem difíceis. Nós traduzimos tudo para o português claro.
        </p>
      </header>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
        <input 
          type="text"
          placeholder="Ex: Como pedir isenção no ENEM?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border border-stone-200 rounded-2xl py-4 pl-12 pr-4 text-stone-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm text-lg"
        />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center min-h-[30vh]">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        </div>
      ) : isError ? (
        <div className="p-8 text-center text-stone-500 bg-white rounded-3xl border border-stone-200">
          Ocorreu um erro ao carregar os guias.
        </div>
      ) : guides && guides.length === 0 ? (
        <div className="p-8 text-center text-stone-500 bg-white rounded-3xl border border-stone-200">
          Nenhum guia encontrado para "{searchQuery}".
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {guides?.map((guide) => {
            const Icon = guide.icon && IconMap[guide.icon] ? IconMap[guide.icon] : FileText;
            const mappedCapitals = guide.relatedCapitals?.map(rc => rc.capitalType.name) || [];

            return (
              <div 
                key={guide.id} 
                onClick={() => navigate(`/app/burocracia/${guide.id}`)}
                className="bg-white border border-stone-200 rounded-2xl p-1 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex gap-4 p-5 h-full">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${guide.color || 'bg-stone-50 text-stone-500'}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="font-bold text-lg text-stone-900 group-hover:text-blue-600 transition-colors">{guide.title}</h3>
                    <p className="text-stone-500 text-sm mt-1 line-clamp-2">{guide.description}</p>
                    {mappedCapitals.length > 0 && (
                      <div className="mt-2">
                        <p className="text-[10px] uppercase font-bold tracking-wider text-stone-400 mb-1">Este conteúdo desenvolve:</p>
                        <CapitalsList capitals={mappedCapitals} showName={false} />
                      </div>
                    )}
                  </div>
                  <div className="flex items-center">
                    <ChevronRight className="w-5 h-5 text-stone-300 group-hover:text-blue-500 transition-colors" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      
      {/* Mini Cultural Battery Callout */}
      <section className="mt-12 bg-blue-50 rounded-3xl p-8 border border-blue-100 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-4 tracking-wide uppercase">
            Bateria Cultural
          </div>
          <h2 className="text-2xl font-bold text-stone-900 mb-2">Expanda seu repertório</h2>
          <p className="text-stone-600">
            Filmes, livros e podcasts selecionados para aumentar seu Capital Cultural sem exaustão cognitiva.
          </p>
        </div>
        <div>
          <button onClick={() => navigate('/app/cultura')} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-sm whitespace-nowrap">
            Acessar Bateria
          </button>
        </div>
      </section>
    </div>
  );
}
