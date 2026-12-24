<script setup lang="ts">
// Componente = Block do OutSystems. As props são os Input Parameters.
import type { StatusChamado } from '@/types/chamado'

defineProps<{ status: StatusChamado }>()

const rotulos: Record<StatusChamado, string> = {
  EmRevisao: 'Em revisão',
  Recusado: 'Recusado',
  AguardandoAssinatura: 'Aguardando assinatura',
  Finalizado: 'Finalizado',
}
</script>

<template>
  <span class="badge" :class="status">{{ rotulos[status] }}</span>
</template>

<!-- "scoped": este CSS só vale para este componente -->
<style scoped>
.badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 0.8125rem;
  font-weight: 600;
  white-space: nowrap;
}
.EmRevisao { background: #fff1cc; color: #6b4700; }
.Recusado { background: #fde2e0; color: #8f1d15; }
.AguardandoAssinatura { background: #dfeafd; color: #1b4691; }
.Finalizado { background: #dcf3e3; color: #14592d; }
</style>
