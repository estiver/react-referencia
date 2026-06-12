import { ConceptCard } from '../components/ConceptCard';
import { LifecycleDemo } from '../components/LifecycleDemo';

const concepts = [
  {
    area: 'Arquitetura',
    title: 'Componentes funcionais',
    description:
      'A UI e dividida em funcoes que recebem props e retornam JSX.',
  },
  {
    area: 'Estado',
    title: 'useState e Context API',
    description:
      'O provider centraliza tarefas e expoe estado e acoes para as telas.',
  },
  {
    area: 'Navegacao',
    title: 'React Router',
    description:
      'As rotas mapeiam URLs para componentes e permitem redirecionamento.',
  },
  {
    area: 'Formulario',
    title: 'Formulario controlado',
    description:
      'Os campos leem e escrevem em estado React, com validacao no submit.',
  },
  {
    area: 'Renderizacao',
    title: 'Condicionais e listas',
    description:
      'A tela usa map, ternarios e condicionais para renderizar diferentes estados.',
  },
  {
    area: 'Effects',
    title: 'useEffect',
    description:
      'Effects demonstram montagem, atualizacao por dependencia e limpeza.',
  },
];

export function ConceptsPage() {
  return (
    <>
      <section className="page-title">
        <p>Mapa rapido</p>
        <h1>Conceitos principais demonstrados no codigo</h1>
      </section>

      <LifecycleDemo label="Demonstração com logs no console" />

      <section className="concept-grid">
        {concepts.map((concept) => (
          <ConceptCard
            key={concept.title}
            area={concept.area}
            title={concept.title}
            description={concept.description}
          />
        ))}
      </section>
    </>
  );
}
