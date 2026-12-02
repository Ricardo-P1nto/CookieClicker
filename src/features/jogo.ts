export type Dificuldade = 'Fácil' | 'Normal' | 'Difícil';
export const dificuldades: Dificuldade[] = ['Fácil', 'Normal', 'Difícil'];
const multiplicador = { Fácil: 0.5, Normal: 1, Difícil: 1.5 };

export type Configuracao = { nome: string; dificuldade: Dificuldade; meta: number };

type Produto = {
  id: string;
  titulo: string;
  precoInicial: number;
  aumentoPreco: number;
  bonus: number;
  limite: number;
};

export type Melhoria = Produto & { nivel: number; noCarrinho: number };

const catalogo: Produto[] = [
  { id: 'rolo', titulo: 'Rolo de Massa', precoInicial: 20, aumentoPreco: 10, bonus: 1, limite: 100 },
  { id: 'toqueDuplo', titulo: 'Toque duplo', precoInicial: 10, aumentoPreco: 0, bonus: 1, limite: 1 },
  { id: 'fornada', titulo: 'Fornada', precoInicial: 50, aumentoPreco: 30, bonus: 5, limite: 100 },
  { id: 'pepitas', titulo: 'Pepitas de chocolate', precoInicial: 40, aumentoPreco: 10, bonus: 3, limite: 100 },
  { id: 'tabuleiro', titulo: 'Tabuleiro duplo', precoInicial: 80, aumentoPreco: 20, bonus: 6, limite: 100 },
  { id: 'batedeira', titulo: 'Batedeira elétrica', precoInicial: 150, aumentoPreco: 50, bonus: 12, limite: 100 },
];

export type Jogo = Configuracao & { saldo: number; produzidas: number; melhorias: Melhoria[] };

export function criarPartida(config: Configuracao): Jogo {
  return { ...config, saldo: 0, produzidas: 0, melhorias: catalogo.map((m) => ({ ...m, nivel: 0, noCarrinho: 0 })) };
}

export function bolachas(n: number) {
  return `${n} ${n === 1 ? 'bolacha' : 'bolachas'}`;
}

export function ganhoPorToque(jogo: Jogo) {
  return jogo.melhorias.reduce((total, m) => total + m.nivel * m.bonus, 1);
}

export function apanharBolacha(jogo: Jogo): Jogo {
  const ganho = ganhoPorToque(jogo);
  return { ...jogo, saldo: jogo.saldo + ganho, produzidas: jogo.produzidas + ganho };
}

export function precoNivel(m: Melhoria, nivel: number, dificuldade: Dificuldade) {
  return (m.precoInicial + (nivel - 1) * m.aumentoPreco) * multiplicador[dificuldade];
}

export function custoNiveis(m: Melhoria, quantidade: number, dificuldade: Dificuldade) {
  let total = 0;
  for (let i = 0; i < quantidade; i++) {
    total += precoNivel(m, m.nivel + i + 1, dificuldade);
  }
  return total;
}

export type AcaoCarrinho = 'mais' | 'menos' | 'remover';

export function alterarQuantidade(jogo: Jogo, id: string, acao: AcaoCarrinho): Jogo {
  const item = jogo.melhorias.find((m) => m.id === id);
  if (!item) return jogo;
  let quantidade = 0;
  if (acao === 'mais') quantidade = item.noCarrinho + 1;
  if (acao === 'menos') quantidade = item.noCarrinho - 1;
  if (quantidade < 0 || item.nivel + quantidade > item.limite) return jogo;
  return { ...jogo, melhorias: jogo.melhorias.map((m) => m.id === id ? { ...m, noCarrinho: quantidade } : m) };
}

export function totalCarrinho(jogo: Jogo) {
  return jogo.melhorias.reduce((total, m) => total + custoNiveis(m, m.noCarrinho, jogo.dificuldade), 0);
}

export function confirmarCompra(jogo: Jogo): Jogo {
  const invalido = jogo.melhorias.some((m) => !Number.isSafeInteger(m.noCarrinho)
    || m.noCarrinho < 0 || m.nivel + m.noCarrinho > m.limite);
  if (invalido) return jogo;
  const total = totalCarrinho(jogo);
  if (total === 0 || total > jogo.saldo) return jogo;
  return {
    ...jogo,
    saldo: jogo.saldo - total,
    melhorias: jogo.melhorias.map((m) => ({ ...m, nivel: m.nivel + m.noCarrinho, noCarrinho: 0 })),
  };
}
