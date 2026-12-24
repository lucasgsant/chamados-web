<script setup lang="ts">
import { onMounted, ref } from 'vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { obterChamado } from '@/services/chamadosService'
import type { Chamado } from '@/types/chamado'

// O id vem da URL (/chamados/:id), porque a rota tem "props: true".
// Chega sempre como texto, por isso o Number() abaixo.
const props = defineProps<{ id: string }>()

const chamado = ref<Chamado>()
const carregando = ref(true)
const erro = ref('')

onMounted(async () => {
  try {
    chamado.value = await obterChamado(Number(props.id))
  } catch {
    erro.value = 'Não foi possível carregar o chamado.'
  } finally {
    carregando.value = false
  }
})
</script>

<template>
  <RouterLink to="/chamados">Voltar para chamados</RouterLink>

  <p v-if="carregando">Carregando...</p>
  <p v-else-if="erro" class="erro" role="alert">{{ erro }}</p>
  <p v-else-if="!chamado">Chamado não encontrado.</p>

  <article v-else class="cartao">
    <header class="topo">
      <h1>{{ chamado.titulo }}</h1>
      <StatusBadge :status="chamado.status" />
    </header>

    <dl>
      <dt>Solicitante</dt>
      <dd>{{ chamado.solicitante }}</dd>
      <dt>Categoria</dt>
      <dd>{{ chamado.categoria }}</dd>
      <dt>Criado em</dt>
      <dd>{{ new Date(chamado.criadoEm).toLocaleString('pt-BR') }}</dd>
      <dt>Descrição</dt>
      <dd class="texto">{{ chamado.descricao }}</dd>

      <!-- <template> agrupa elementos sem criar nada no HTML -->
      <template v-if="chamado.motivoRecusa">
        <dt>Motivo da recusa</dt>
        <dd class="texto">{{ chamado.motivoRecusa }}</dd>
      </template>
      <template v-if="chamado.documentoNome">
        <dt>Documento</dt>
        <dd>{{ chamado.documentoNome }}</dd>
      </template>
      <template v-if="chamado.assinadoPor">
        <dt>Assinado por</dt>
        <dd>{{ chamado.assinadoPor }}</dd>
      </template>
    </dl>
  </article>
</template>
