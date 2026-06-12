import { useEffect, useRef } from 'react';

interface LifecycleDemoProps {
  label: string;
}

export function LifecycleDemo({ label }: LifecycleDemoProps) {
  const demoBoxRef = useRef<HTMLDivElement | null>(null);

  console.log('[LifecycleDemo] render: componente renderizado');

  useEffect(() => {
    console.log('[LifecycleDemo] mount: equivalente a ngOnInit');

    return () => {
      console.log('[LifecycleDemo] unmount: equivalente a ngOnDestroy');
    };
  }, []);

  useEffect(() => {
    console.log('[LifecycleDemo] effect por prop: equivalente parcial a ngOnChanges', {
      label,
    });
  }, [label]);

  useEffect(() => {
    console.log(
      '[LifecycleDemo] ref disponivel: parecido com ngAfterViewInit',
      demoBoxRef.current,
    );
  }, []);

  return (
    <article className="lifecycle-demo" ref={demoBoxRef}>
      <span>Lifecycle no React</span>
      <h2>{label}</h2>
      <p>
        Abra o console do navegador, entre e saia desta pagina para ver os logs
        de render, mount, effects e unmount.
      </p>
    </article>
  );
}
