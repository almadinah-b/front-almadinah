<template>
  <div
    v-if="toasts.length"
    class="fixed inset-x-0 top-4 z-[90] flex justify-center pointer-events-none px-4"
  >
    <div class="w-full max-w-md space-y-2">
      <TransitionGroup
        name="toast-fade"
        tag="div"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="pointer-events-auto flex items-start gap-3 rounded-lg px-4 py-3 shadow-lg border bg-white"
          :class="toast.type === 'success'
            ? 'border-emerald-200'
            : toast.type === 'error'
              ? 'border-red-200'
              : 'border-gray-200'"
        >
          <div class="mt-0.5">
            <span
              class="inline-flex h-6 w-6 items-center justify-center rounded-full text-xs"
              :class="toast.type === 'success'
                ? 'bg-emerald-100 text-emerald-700'
                : toast.type === 'error'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-gray-100 text-gray-700'"
            >
              <span v-if="toast.type === 'success'">✓</span>
              <span v-else-if="toast.type === 'error'">!</span>
              <span v-else>i</span>
            </span>
          </div>
          <p class="flex-1 text-sm text-gray-800">
            {{ toast.message }}
          </p>
          <button
            type="button"
            class="mt-0.5 text-gray-400 hover:text-gray-600 transition"
            @click="removeToast(toast.id)"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>

<script setup lang="ts">
const { toasts, removeToast } = useToast()
</script>

<style scoped>
.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.2s ease;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>

