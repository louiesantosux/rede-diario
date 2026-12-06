import { APP_NAME } from '@/lib/config';

const PONTOS = [
  'Sem curtidas, contadores nem ranking.',
  'O feed segue a ordem de publicação e termina quando você está em dia.',
  'Você escolhe quem vê cada coisa que publica.',
  'Seu espaço com a sua cara: cores, fundo, fonte e música.',
];

// Telas de entrada: apresentação do site ao lado do formulário (embaixo dele no celular).
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <aside className="auth-side" aria-label={`Sobre o ${APP_NAME}`}>
          <p className="auth-side__brand">{APP_NAME}</p>
          <p className="auth-side__tagline">Um diário com os seus amigos, do seu jeito.</p>
          <ul className="auth-side__points">
            {PONTOS.map((p) => (
              <li key={p}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </aside>
        <div className="auth-main">{children}</div>
      </div>
    </div>
  );
}
