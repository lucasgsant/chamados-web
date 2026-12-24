<!-- Equivale ao Layout: o menu é fixo e o RouterView mostra a tela da URL atual. -->
<template>
  <nav class="menu" aria-label="Principal">
    <RouterLink to="/chamados">Chamados</RouterLink>
    <RouterLink to="/revisao">Revisão</RouterLink>
    <RouterLink to="/assinatura">Assinatura</RouterLink>
  </nav>
  <main>
    <RouterView />
  </main>
</template>
