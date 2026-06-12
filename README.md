# React Referencia

Projeto simples em React para servir como referencia pratica dos conceitos principais, espelhando a ideia do projeto Angular em `~/work/learn/angular/referencia`.

## O que tem aqui

- Componentes funcionais
- React Router
- Context API
- Estado com `useState`
- Valores derivados com `useMemo`
- Acoes estabilizadas com `useCallback`
- Formulario controlado
- Renderizacao condicional
- Listas com `map`
- Efeitos com `useEffect`
- Refs com `useRef`
- TypeScript para modelagem do dominio

## Rodar localmente

```bash
npm run dev
```

Depois acesse a URL indicada pelo Vite, normalmente `http://localhost:5173/`.

## Comparacao rapida com Angular

| Angular | React neste projeto |
| --- | --- |
| Component standalone | Function component |
| RouterOutlet | Routes/Route |
| routerLink | Link/NavLink |
| Service com signal | Context provider com useState |
| computed | useMemo |
| Reactive Forms | Formulario controlado |
| Pipe | Funcao utilitaria ou componente pequeno |
| Diretiva atributiva | Classe/componente baseado em props |
| ngOnInit/ngOnDestroy | useEffect com cleanup |
