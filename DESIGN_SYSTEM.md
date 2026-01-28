# Design System — Agendamento

## 🎨 Paleta de Cores

### Primary (Verde)
- **primary-500**: `#22c55e` — Verde principal (CTAs, ações)
- **primary-600**: `#16a34a` — Verde escuro (hover, estados)
- **primary-700**: `#15803d` — Verde muito escuro (ativo)
- Aliases: `bg-green-accent`, `text-green-accent`

### Secondary (Azul Marinho)
- **secondary-500**: `#0ea5e9` — Azul marinho (complementar)
- **secondary-600**: `#0284c7` — Azul marinho escuro
- **secondary-700**: `#0369a1` — Azul marinho muito escuro
- Aliases: `bg-navy-accent`, `text-navy-accent`

### Neutral (Preto + Cinzas)
- **neutral-900**: `#212121` — Preto principal
- **neutral-950**: `#0a0a0a` — Preto muito escuro
- **dark**: `#0a0a0a` — Alias para preto puro
- **dark-bg**: `#1a1a1a` — Fundo escuro
- **dark-card**: `#2d2d2d` — Cards escuros

### Tipografia
- **text-light**: `#f5f5f5` — Texto claro
- **text-dark**: `#0a0a0a` — Texto escuro

---

## 🔤 Tipografia

### Família de Fontes
- **Sans**: `Inter` (primária)
- **Mono**: `JetBrains Mono` (código)

### Tamanhos
- `text-xs` → `0.75rem`
- `text-sm` → `0.875rem`
- `text-base` → `1rem`
- `text-lg` → `1.125rem`
- `text-xl` → `1.25rem`
- `text-2xl` → `1.5rem`
- `text-3xl` → `1.875rem`
- `text-4xl` → `2.25rem`
- `text-5xl` → `3rem`
- `text-6xl` → `3.75rem`

### Pesos
- `font-light` → `300`
- `font-normal` → `400`
- `font-medium` → `500`
- `font-semibold` → `600`
- `font-bold` → `700`
- `font-extrabold` → `800`

---

## 📐 Espaçamento

- `xs` → `0.25rem`
- `sm` → `0.5rem`
- `md` → `1rem`
- `lg` → `1.5rem`
- `xl` → `2rem`
- `2xl` → `3rem`
- `3xl` → `4rem`
- `4xl` → `6rem`

---

## 🌓 Sombras

### Elevação Padrão
- `shadow-xs` — Sutil
- `shadow-sm` — Leve
- `shadow-md` — Média
- `shadow-lg` — Grande
- `shadow-xl` — Muito grande
- `shadow-2xl` — Máxima

### Glows (Customizadas)
- `shadow-green-glow` — Brilho verde (20px, 30% opacity)
- `shadow-navy-glow` — Brilho azul marinho (20px, 30% opacity)
- `shadow-card` — Para cards (4px, 15% opacity)

---

## 🔲 Raios de Borda

- `rounded-none` → `0`
- `rounded-xs` → `0.25rem`
- `rounded-sm` → `0.375rem`
- `rounded-md` → `0.5rem`
- `rounded-lg` → `0.75rem`
- `rounded-xl` → `1rem`
- `rounded-2xl` → `1.5rem`
- `rounded-3xl` → `2rem`
- `rounded-full` → `9999px`

---

## ✨ Transições & Animações

### Durações
- `duration-75`, `duration-100`, `duration-150`, `duration-200`, `duration-300`, `duration-500`, `duration-700`, `duration-1000`

### Timing Functions
- `ease-in`, `ease-out`, `ease-in-out`

### Animações Disponíveis
- `animate-pulse` — Pulse contínuo
- `animate-bounce` — Bounce contínuo
- `animate-spin` — Rotação contínua
- `animate-fade-in` — Fade in suave
- `animate-slide-up` — Slide up suave

---

## 🎭 Gradientes

- `bg-gradient-primary` — Verde (135deg)
- `bg-gradient-secondary` — Azul marinho (135deg)
- `bg-gradient-dark` — Escuro (135deg)
- `bg-gradient-accent` — Verde + Azul marinho (135deg)
- `bg-gradient-subtle` — Verde + Azul transparente (180deg)

---

## 📱 Breakpoints

- `xs` → `320px`
- `sm` → `640px`
- `md` → `768px`
- `lg` → `1024px`
- `xl` → `1280px`
- `2xl` → `1536px`

---

## 💡 Exemplos de Uso

### Botão Primary
```vue
<button class="px-4 py-2 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition duration-200">
  Ação
</button>
```

### Card
```vue
<div class="p-6 bg-dark-card rounded-xl border border-neutral-700 shadow-card">
  <h3 class="text-lg font-semibold text-text-light">Título</h3>
  <p class="text-sm text-neutral-400 mt-2">Descrição</p>
</div>
```

### Hero com Gradiente
```vue
<section class="bg-gradient-primary py-12 rounded-2xl text-white">
  <h1 class="text-5xl font-extrabold">Título</h1>
  <p class="text-lg text-white/80">Subtítulo</p>
</section>
```

### Input Focus
```vue
<input class="px-3 py-2 bg-dark-bg border border-neutral-700 rounded-lg text-text-light focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 transition duration-200" />
```

---

## 📋 Checkpoints

- [ ] Testes de cores em diferentes dispositivos
- [ ] Verificar contraste (WCAG AA)
- [ ] Testar animações em conexões lentas
- [ ] Validar paleta em modo claro/escuro
