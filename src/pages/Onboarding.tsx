import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, ChevronRight, Check } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Logo } from '../components/Logo';

const BRAZILIAN_STATES = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
];

export function Onboarding() {
  const navigate = useNavigate();
  const { userProfile, updateProfile, completeOnboarding } = useAppContext();
  const [step, setStep] = useState(1);
  const totalSteps = 8;

  // Form State
  const [age, setAge] = useState(userProfile.age?.toString() || '');
  const [city, setCity] = useState(userProfile.city || '');
  const [state, setState] = useState(userProfile.state || '');
  
  const [education, setEducation] = useState(userProfile.education || '');
  
  const [currentMoment, setCurrentMoment] = useState(userProfile.currentMoment || '');
  const [timeCommitment, setTimeCommitment] = useState(userProfile.timeCommitment || '');
  const [learningPreference, setLearningPreference] = useState<string[]>(userProfile.learningPreference || []);
  const [pastExperience, setPastExperience] = useState(userProfile.pastExperience || '');
  
  const [interests, setInterests] = useState<string[]>(userProfile.interests || []);
  const [goals, setGoals] = useState<string[]>(userProfile.goals || []);
  const [supportAreas, setSupportAreas] = useState<string[]>(userProfile.supportAreas || []);
  
  const [eduType, setEduType] = useState('Pública');
  const [internet, setInternet] = useState('Sim');
  const [income, setIncome] = useState('');

  const nextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      finishOnboarding();
    }
  };

  const finishOnboarding = () => {
    updateProfile({
      age: Number(age),
      city,
      state,
      education,
      currentMoment,
      timeCommitment,
      learningPreference,
      pastExperience,
      interests,
      goals,
      supportAreas,
      challenges: [], // Reset as we replaced it with supportAreas
      socioeconomic: {
        educationType: eduType,
        internetAccess: internet,
        income,
      },
      // Generate initial mission based on first goal/interest/support
      activeMissions: [
        {
          id: 101,
          title: goals.includes('Entrar na Universidade') || goals.includes('Entrar na universidade')
            ? 'Descubra como o SISU funciona na prática' 
            : supportAreas.includes('Saúde emocional')
              ? 'Descubra recursos para fortalecer seu equilíbrio emocional'
              : currentMoment === 'Estou procurando meu primeiro emprego'
                ? 'Explore oportunidades de estágio e primeiro emprego'
                : 'Explore o Radar de Oportunidades',
          progress: 0
        }
      ]
    });
    completeOnboarding();
    navigate('/app');
  };

  const toggleSelection = (list: string[], setList: (l: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <h2 className="text-3xl font-bold text-stone-900">Antes de começar sua jornada, queremos conhecer você.</h2>
            <p className="text-stone-600 text-lg">Para hackear o sistema, precisamos entender de onde você está partindo.</p>
            
            <div className="space-y-4 pt-4">
               <div>
                  <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-wide">Idade</label>
                  <input type="number" value={age} onChange={e => setAge(e.target.value)} className="w-full bg-white border border-stone-300 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" placeholder="Ex: 17" />
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-wide">Estado</label>
                    <select value={state} onChange={e => setState(e.target.value)} className="w-full bg-white border border-stone-300 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500">
                      <option value="">Selecione...</option>
                      {BRAZILIAN_STATES.map(uf => <option key={uf} value={uf}>{uf}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-2 uppercase tracking-wide">Cidade</label>
                    <input type="text" value={city} onChange={e => setCity(e.target.value)} className="w-full bg-white border border-stone-300 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500" placeholder="Ex: São Paulo" />
                  </div>
               </div>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <h2 className="text-3xl font-bold text-stone-900">Qual é o seu momento atual?</h2>
            <p className="text-stone-600">Isso nos ajuda a personalizar sua jornada.</p>
            <div className="grid grid-cols-1 gap-3 pt-4">
              {['Estou estudando e buscando oportunidades', 'Estou estudando e trabalhando', 'Estou procurando meu primeiro emprego', 'Estou sem estudar no momento', 'Estou fazendo uma transição de carreira'].map(opt => (
                <button
                  key={opt}
                  onClick={() => setCurrentMoment(opt)}
                  className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${currentMoment === opt ? 'border-amber-500 bg-amber-50 text-amber-900' : 'border-stone-200 bg-white text-stone-700 hover:border-amber-200'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <h2 className="text-3xl font-bold text-stone-900">Quanto tempo você consegue dedicar por semana para investir no seu futuro?</h2>
            <div className="grid grid-cols-1 gap-3 pt-4">
              {['Menos de 2 horas', 'De 2 a 5 horas', 'De 5 a 10 horas', 'Mais de 10 horas'].map(opt => (
                <button
                  key={opt}
                  onClick={() => setTimeCommitment(opt)}
                  className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${timeCommitment === opt ? 'border-amber-500 bg-amber-50 text-amber-900' : 'border-stone-200 bg-white text-stone-700 hover:border-amber-200'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <h2 className="text-3xl font-bold text-stone-900">Como você prefere aprender?</h2>
            <p className="text-stone-600 font-bold">Você pode escolher mais de uma opção.</p>
            <div className="grid grid-cols-1 gap-3 pt-4">
              {['Vídeos curtos', 'Textos e guias', 'Cursos completos', 'Eventos presenciais', 'Conversas com mentores'].map(opt => (
                <button
                  key={opt}
                  onClick={() => toggleSelection(learningPreference, setLearningPreference, opt)}
                  className={`p-4 rounded-xl border-2 text-left font-medium transition-all flex items-center justify-between ${learningPreference.includes(opt) ? 'border-amber-500 bg-amber-50 text-amber-900' : 'border-stone-200 bg-white text-stone-700 hover:border-amber-200'}`}
                >
                  {opt}
                  {learningPreference.includes(opt) && <Check className="w-5 h-5 text-amber-600" />}
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 5:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <h2 className="text-3xl font-bold text-stone-900">Você já participou de alguma oportunidade antes?</h2>
            <div className="grid grid-cols-1 gap-3 pt-4">
              {['Nunca participei', 'Já fiz cursos gratuitos', 'Já participei de projetos', 'Já participei de programas de liderança', 'Já participei de eventos, pesquisas ou olimpíadas'].map(opt => (
                <button
                  key={opt}
                  onClick={() => setPastExperience(opt)}
                  className={`p-4 rounded-xl border-2 text-left font-medium transition-all flex items-center justify-between ${pastExperience === opt ? 'border-amber-500 bg-amber-50 text-amber-900' : 'border-stone-200 bg-white text-stone-700 hover:border-amber-200'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 6:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <h2 className="text-3xl font-bold text-stone-900">Em qual área você gostaria de receber mais apoio?</h2>
             <p className="text-stone-600 font-bold">Você pode escolher mais de uma opção.</p>
            <div className="grid grid-cols-1 gap-3 pt-4">
              {['Estudos', 'Carreira', 'Finanças', 'Saúde emocional', 'Cultura e experiências', 'Networking'].map(opt => (
                <button
                  key={opt}
                  onClick={() => toggleSelection(supportAreas, setSupportAreas, opt)}
                  className={`p-4 rounded-xl border-2 text-left font-medium transition-all flex items-center justify-between ${supportAreas.includes(opt) ? 'border-amber-500 bg-amber-50 text-amber-900' : 'border-stone-200 bg-white text-stone-700 hover:border-amber-200'}`}
                >
                  {opt}
                  {supportAreas.includes(opt) && <Check className="w-5 h-5 text-amber-600" />}
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 7:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <h2 className="text-3xl font-bold text-stone-900">Quais são seus maiores objetivos?</h2>
            <p className="text-stone-600 font-bold">Você pode escolher mais de uma opção.</p>
            <div className="grid grid-cols-1 gap-3 pt-4">
              {['Entrar na Universidade', 'Conseguir o primeiro emprego', 'Aprender um novo idioma', 'Fazer intercâmbio', 'Criar meu próprio negócio'].map(opt => (
                <button
                  key={opt}
                  onClick={() => toggleSelection(goals, setGoals, opt)}
                  className={`p-4 rounded-xl border-2 text-left font-medium transition-all flex items-center justify-between ${goals.includes(opt) ? 'border-amber-500 bg-amber-50 text-amber-900' : 'border-stone-200 bg-white text-stone-700 hover:border-amber-200'}`}
                >
                  {opt}
                  {goals.includes(opt) && <Check className="w-5 h-5 text-amber-600" />}
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 8:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <h2 className="text-3xl font-bold text-stone-900">Contexto Socioeconômico</h2>
            <p className="text-stone-600 text-lg">Essas informações (opcionais) nos ajudam a encontrar oportunidades, como cotas e bolsas, que façam sentido para sua realidade.</p>
            
            <div className="space-y-6 pt-4">
               <div>
                 <label className="block text-sm font-bold text-stone-700 mb-3 uppercase tracking-wide">Você estuda ou estudou em escola:</label>
                 <div className="flex gap-3">
                   {['Pública', 'Particular', 'Particular com Bolsa'].map(opt => (
                     <button
                        key={opt}
                        onClick={() => setEduType(opt)}
                        className={`px-4 py-3 rounded-xl border-2 font-medium flex-1 ${eduType === opt ? 'border-amber-500 bg-amber-50 text-amber-900' : 'border-stone-200 bg-white text-stone-700'}`}
                      >
                        {opt}
                      </button>
                   ))}
                 </div>
               </div>
               
               <div>
                 <label className="block text-sm font-bold text-stone-700 mb-3 uppercase tracking-wide">Renda Familiar Mensal (Opcional)</label>
                 <select value={income} onChange={e => setIncome(e.target.value)} className="w-full bg-white border border-stone-300 rounded-xl py-3 px-4 focus:ring-amber-500 focus:border-amber-500">
                    <option value="">Prefiro não informar</option>
                    <option value="ate-1.5">Até 1,5 salário mínimo por pessoa</option>
                    <option value="ate-3">Até 3 salários mínimos por pessoa</option>
                    <option value="mais-3">Mais de 3 salários mínimos por pessoa</option>
                 </select>
               </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F0E6] flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between border-b border-stone-200 bg-white">
        <div className="flex items-center gap-3">
          <Logo className="w-10 h-10" />
          <span className="font-bold tracking-tight text-[#2B2A29]">Hackeando o Sistema</span>
        </div>
        <div className="text-sm font-bold text-stone-400">
          Passo {step} de {totalSteps}
        </div>
      </header>

      <div className="w-full h-1 bg-stone-200">
        <div 
          className="h-full bg-amber-500 transition-all duration-300 ease-out"
          style={{ width: `${(step / totalSteps) * 100}%` }}
        />
      </div>

      <main className="flex-1 max-w-2xl w-full mx-auto p-6 md:p-8 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <div key={step} className="w-full">
            {renderStep()}
          </div>
        </AnimatePresence>
      </main>

      <footer className="p-6 md:p-8 max-w-2xl w-full mx-auto flex justify-between items-center bg-white/50 backdrop-blur-sm border-t border-stone-200 mt-auto">
        {step > 1 ? (
          <button 
            onClick={() => setStep(step - 1)}
            className="text-stone-500 font-bold hover:text-stone-900 px-4 py-2 transition-colors"
          >
            Voltar
          </button>
        ) : <div></div>}
        
        <button 
          onClick={nextStep}
          className="bg-stone-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-stone-800 transition-colors flex items-center gap-2 shadow-sm"
        >
          {step === totalSteps ? 'Finalizar' : 'Continuar'}
          {step !== totalSteps && <ChevronRight className="w-5 h-5" />}
        </button>
      </footer>
    </div>
  );
}
