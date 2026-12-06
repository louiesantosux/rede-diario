import Link from 'next/link';
import { APP_NAME } from '@/lib/config';

const PONTOS = [
  'Sem curtidas, contadores nem ranking.',
  'O feed segue a ordem de publicação e termina quando você está em dia.',
  'Você escolhe quem vê cada coisa que publica.',
  'Seu espaço com a sua cara: cores, fundo, fonte e música.',
];

// Página inicial pública (index): mesmo visual das telas de entrada.
export default function LandingPage() {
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
        <main id="conteudo" className="auth-main auth-main--landing">
          <div className="stack auth-landing">
            <h1 style={{ margin: 0 }}>Um diário com amigos, não uma vitrine.</h1>
            <p style={{ margin: 0 }}>
              Crie wikis sobre o que você ama, monte moodboards e playlists e escreva no seu ritmo. Aqui não há
              curtidas, seguidores nem algoritmo: o início mostra apenas os posts mais recentes de quem você
              escolheu e termina quando você está em dia.
            </p>
            <div className="row">
              <Link className="btn btn--primary" href="/cadastro">
                Criar conta
              </Link>
              <Link className="btn" href="/entrar">
                Entrar
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
