### Overview

Este repositório implementa um **mini game inspirado em Raids de Pokémon**. O jogador enfrenta um **boss** único e poderoso enquanto monta uma equipe de cinco Pokémon para derrotá-lo. O jogo usa a **PokéAPI** como fonte de dados para sprites, atributos e movimentos, e foi desenvolvido com **React**, **Vite** e **Tailwind CSS**.

---

### Gameplay

- **Objetivo**  
  - **Vencer**: reduzir o HP do boss a zero.  
  - **Perder**: todos os cinco Pokémon da sua equipe ficam com HP zero.

- **Setup da Raid**  
  - Um **boss aleatório** é gerado no **nível 100** com **IV = 31**, **EV = 0**, HP dobrado para balanceamento e até **3 golpes ofensivos**.
  - O jogador recebe **8 candidatos** aleatórios; cada candidato tem nível aleatório até 70.  
  - O jogador escolhe **5** entre os 8 para formar a equipe.

- **Fluxo de batalha**  
  - A batalha é por **turnos**. Em cada round todos os combatentes vivos agem **uma vez**.  
  - Cada ação é um ataque simples que aplica dano ao alvo. O boss ataca um alvo aleatório vivo da equipe.  
  - O round termina quando todos os combatentes vivos agiram. Em seguida verifica‑se condição de vitória ou derrota.

---

### Sistema de atributos e dano

- **Atributos**: HP, Attack e Defense são calculados a partir dos valores base da PokéAPI. IV = 31 e EV = 0 para todos; os atributos permanecem fixos durante a batalha. O HP do Boss é dobrado após o cálculo, sem alterar Attack ou Defense. Speed, Special Attack e Special Defense não são usados.

- **Fórmula de atributos**:

  ```text
  HP = floor(((2 * baseHP + 31) * level) / 100) + level + 10
  Attack/Defense = floor(((2 * baseStat + 31) * level) / 100) + 5
  ```

- **Efetividade**: a tabela dos 18 tipos combina os multiplicadores contra cada tipo do defensor. O resultado é o produto: `0`, `0.25`, `0.5`, `1`, `2` ou `4`. Imunidade sempre causa dano zero.

- **Dano**: golpes físicos e especiais usam a mesma fórmula e sempre usam Attack do atacante e Defense do defensor. Não há STAB, variação aleatória, precisão, multiplicador de dano de Raid ou alteração temporária de atributos.

  ```text
  Dano base = (((2 * nível do atacante / 5) + 2)
               * poder do golpe * (Attack / Defense) / 50) + 2
  Dano final = floor(dano base * efetividade * multiplicador crítico)
  ```

- **Crítico**: cada ataque faz uma verificação independente. A chance é 10% para Pokémon dos jogadores e 25% para o Boss; quando ocorre, o multiplicador é 1.5. O crítico é rolado independentemente da efetividade, mas não altera imunidade.

### Exemplos matemáticos

Nos exemplos 1–7, use nível 50, poder 60, Attack 100 e Defense 100. Assim:

```text
Dano base = (((2 * 50 / 5) + 2) * 60 * (100 / 100) / 50) + 2
          = 28.4
```

Considere crítico = 1, exceto nos exemplos que dizem crítico.

1. **Ataque normal** — efetividade 1x:
   `floor(28.4 * 1 * 1) = 28`
2. **Super efetivo** — efetividade 2x:
   `floor(28.4 * 2 * 1) = 56`
3. **Duplamente super efetivo** — efetividade 4x:
   `floor(28.4 * 4 * 1) = 113`
4. **Pouco efetivo** — efetividade 0.5x:
   `floor(28.4 * 0.5 * 1) = 14`
5. **Imune** — efetividade 0x, mesmo com crítico:
   `floor(28.4 * 0 * 1.5) = 0`
6. **Acerto crítico** — efetividade 1x:
   `floor(28.4 * 1 * 1.5) = 42`
7. **Efetividade e crítico** — efetividade 2x e crítico 1.5x:
   `floor(28.4 * 2 * 1.5) = 85`
8. **Nível baixo contra Boss nível 100** — atacante nível 35, poder 80, Attack 80, Defense do Boss 120, efetividade 1x e sem crítico:
   `floor(((((2 * 35 / 5) + 2) * 80 * (80 / 120) / 50) + 2) * 1 * 1) = 19`
9. **Nível alto contra Boss nível 100** — atacante nível 70, poder 80, Attack 110, Defense do Boss 120, efetividade 1x e sem crítico:
   `floor(((((2 * 70 / 5) + 2) * 80 * (110 / 120) / 50) + 2) * 1 * 1) = 46`

Os exemplos usam os atributos Attack e Defense já escalados pelo nível; eles não mudam durante a partida.

---