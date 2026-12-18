# Relatório Técnico — Pokeraiday

## 1. Visibilidade geral

O **Pokeraiday** é uma aplicação web de jogo por turnos inspirada em raids de Pokémon.

O objetivo é:

- Selecionar cinco Pokémon entre oito disponíveis.
- Enfrentar um boss aleatório de nível 100.
- Derrotar o boss antes que toda a equipe seja eliminada.
- Utilizar os dados da **PokéAPI** para atributos, tipos, sprites e movimentos.

A aplicação é funcional, compila em produção e possui uma interface responsiva.

---

## 2. Tecnologias utilizadas

| Tecnologia | Uso |
|---|---|
| React 19 | Interface e gerenciamento de estado |
| Vite 8 | Servidor de desenvolvimento e empacotamento |
| JavaScript ES Modules | Implementação da aplicação |
| Tailwind CSS 4 | Integração com classes utilitárias |
| CSS personalizado | Layout, animações e componentes visuais |
| Lucide React | Ícones |
| PokéAPI | Dados dos Pokémon e movimentos |

### Configuração

- O ponto de entrada é main.jsx.
- A aplicação é montada por `createRoot`.
- vite.config.js configura os plugins React e Tailwind.
- A distribuição é gerada no diretório dist.

---

## 3. Arquitetura

A aplicação utiliza uma arquitetura baseada em componentes e em um hook central de estado.

```text
App.jsx
 └── useRaidGame.js
      ├── pokeApi.js
      ├── battleMath.js
      ├── typeChart.js
      └── constants.js
```

### Responsabilidades

- **App.jsx**: controla qual tela será exibida.
- **useRaidGame.js**: gerencia fases, equipe, boss, turno, round e log de batalha.
- **pokeApi.js**: consulta e normaliza os dados da PokéAPI.
- **battleMath.js**: calcula atributos e dano.
- **typeChart.js**: aplica vantagens e fraquezas de tipos.
- **components/**: apresentação visual reutilizável.
- **pages/**: telas principais do jogo.

---

## 4. Fluxo do jogo

```text
loading
  ↓
home
  ↓
draft
  ↓
battle
  ↓
victory | defeat
```

As fases são controladas pelo estado `phase` dentro de `useRaidGame`.

### Seleção

- O pool contém oito Pokémon.
- O jogador pode selecionar até cinco.
- O boss é sorteado separadamente.
- O boss e os candidatos não possuem o mesmo ID.

### Batalha

- Cada membro da equipe pode agir uma vez por rodada.
- O jogador escolhe manualmente qual aliado está ativo.
- Após todos os aliados agirem, o boss recebe seu turno.
- O boss ataca um alvo vivo aleatório.
- A próxima rodada reinicia o estado `hasActed`.

---

## 5. Cálculos de combate

### Atributos

Os atributos são calculados com:

- IV fixo em 31.
- EV fixo em 0.
- Natureza neutra.
- Nível aleatório entre 35 e 70 para aliados.
- Nível 100 para o boss.

O cálculo considera HP, ataque, defesa, ataque especial, defesa especial e velocidade.

### Dano

O sistema de dano considera:

- Poder do golpe.
- Atributo físico ou especial.
- Defesa correspondente do alvo.
- Multiplicador de tipos.
- STAB de 1,5×.
- Chance de acerto.
- Acerto crítico de 6,25%.
- Multiplicador aleatório entre 0,85 e 1,0.
- Nível do atacante.

O dano mínimo é sempre um ponto de vida.

---

## 6. Integração com a PokéAPI

A aplicação:

- Sorteia IDs até o limite configurado de 649.
- Busca os dados completos dos Pokémon.
- Seleciona até quatro golpes ofensivos para aliados.
- Seleciona até três golpes ofensivos para o boss.
- Utiliza um sprite animado da quinta geração quando disponível.
- Usa artwork oficial ou sprite padrão como alternativa.

Os detalhes dos golpes são armazenados em um cache em memória durante a sessão.

A aplicação não utiliza backend próprio e depende diretamente da disponibilidade da PokéAPI.

---

## 7. Interface

O projeto possui telas separadas para:

- Tela inicial.
- Draft da equipe.
- Batalha.
- Vitória ou derrota.

A interface utiliza:

- Tema escuro.
- Cards sólidos.
- Anéis de HP.
- Feedback visual de dano.
- Animações de impacto.
- Indicador de turno.
- Log de combate com até 30 mensagens.

A divisão em componentes permite boa reutilização de elementos como boss, equipe, golpes e barras de vida.

---

## 8. Qualidade técnica

## Resultado do build

O build de produção foi executado com sucesso:

- 2266 módulos transformados.
- JavaScript final: aproximadamente 329,89 kB.
- JavaScript comprimido: aproximadamente 136,20 kB.
- CSS final: aproximadamente 32,22 kB.

## Resultado do lint

A execução apresentou quatro erros:

1. `Skull` e `Clock` são importados sem uso em TeamMemberCircle.jsx.
2. `startNewRaid()` é chamado diretamente dentro de `useEffect`, acionando a regra `set-state-in-effect`.
3. `GAME_CONFIG` está importado sem uso em battleMath.js.

Também não foram encontrados arquivos de teste automatizados.

---

## 9. Pontos fortes

- Estado da partida centralizado em um único hook.
- Separação clara entre dados, regras de batalha e interface.
- Interface responsiva.
- Uso de cache em memória para golpes.
- Tratamento de estados de carregamento e erro.
- Implementação completa das fases da partida.
- Sistema de tipos com suporte a combinações de dois tipos.
- Interação visual adequada para combate por turnos.

---

## 10. Riscos e limitações

- Dependência integral da disponibilidade da PokéAPI.
- Não há fallback completo caso a rede esteja indisponível.
- Não há persistência de partidas ou estatísticas.
- Não há testes unitários ou de integração.
- Não há controle preciso de velocidade, apesar da existência do atributo.
- Não há sistema de PP, status, buffs ou habilidades.
- Os movimentos não têm efeitos secundários.
- Os temporizadores visuais podem continuar executando após uma reinicialização.
- mockPokemon.js está presente, mas não é utilizado.
- A documentação menciona Next.js, enquanto o projeto utiliza Vite.
- O nome `meu-site-teste` no package.json não representa adequadamente o projeto.
- Não há tratamento de cancelamento de promessas quando uma partida é reiniciada durante o carregamento.

---

## 11. Recomendações

### Prioridade alta

- Corrigir os quatro erros apontados pelo ESLint.
- Remover imports e funções não utilizadas.
- Refatorar a inicialização do raid para evitar `setState` direto no corpo do efeito.
- Centralizar ou cancelar todos os `setTimeout` ao reiniciar ou desmontar.

### Prioridade média

- Adicionar testes para:
  - Cálculo de atributos.
  - Cálculo de dano.
  - Multiplicadores de tipos.
  - Seleção da equipe.
  - Transições de turno.
  - Vitórias e derrotas.

- Melhorar o fallback da PokéAPI.
- Renomear o pacote no package.json.
- Atualizar o README para refletir que o projeto usa Vite.
- Remover ou documentar mockPokemon.js.

### Prioridade futura

- Implementar modo offline.
- Persistir melhores resultados com `localStorage`.
- Adicionar painel de regras.
- Implementar habilidades e efeitos de status.
- Considerar PP e limite de uso dos movimentos.
- Adicionar sistema real de prioridade e velocidade.
- Implementar melhor controle de animações e concorrência.