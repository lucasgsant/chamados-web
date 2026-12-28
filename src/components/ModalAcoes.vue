<script setup lang="ts">
import { nextTick, useTemplateRef } from 'vue'

defineProps<{
  titulo: string
  textoConfirmar: string
  erro: string
  enviando: boolean
  perigo?: boolean
}>()

defineEmits<{
  confirmar: []
  fechou: []
}>()

defineExpose({
  abrir,
  fechar
})

const modal = useTemplateRef<HTMLDialogElement>('modal')

async function abrir() {
  await nextTick() // espera o Vue desenhar a modal
  modal.value?.showModal()
}

function fechar() {
  modal.value?.close()
}
</script>

<template>
  <dialog
    ref="modal"
    aria-labelledby="titulo-modal"
    @cancel="enviando && $event.preventDefault()"
    @close="$emit('fechou')"
  >
    <form @submit.prevent="$emit('confirmar')">
      <h2 id="titulo-modal">{{ titulo }}</h2>
      <div><slot name="conteudo"></slot></div>
      <p v-if="erro" class="erro" role="alert">{{ erro }}</p>

      <div class="acoes margin-top-base">
        <button type="button" class="botao secundario" :disabled="enviando" @click="fechar">Cancelar</button>
        <button type="submit" class="botao" :class="{ perigo }" :disabled="enviando">{{ enviando ? 'Enviando...' : textoConfirmar }}</button>
      </div>
    </form>
  </dialog>
</template>
