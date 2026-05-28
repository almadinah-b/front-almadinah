<template>
  <Transition name="fade">
    <div
      v-if="show"
      class="fixed inset-0 z-50 flex items-center justify-center"
      :class="overlay ? 'bg-white bg-opacity-90' : 'bg-transparent'"
    >
      <div class="flex flex-col items-center justify-center text-center px-4 w-full max-w-xs mx-auto">
        <!-- Spinner -->
        <div class="flex items-center justify-center">
          <svg
            class="animate-spin h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12"
            :class="colorClass"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            ></circle>
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        </div>
        <!-- Message -->
        <p v-if="message" class="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg font-medium px-2 w-full" :class="textColorClass">
          {{ message }}
        </p>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
interface Props {
  show: boolean
  message?: string
  overlay?: boolean
  color?: 'primary' | 'red' | 'white'
}

const props = withDefaults(defineProps<Props>(), {
  show: false,
  message: '',
  overlay: true,
  color: 'primary',
})

const colorClass = computed(() => {
  switch (props.color) {
    case 'red':
      return 'text-[#E7180D]'
    case 'white':
      return 'text-white'
    default:
      return 'text-[#6B4833]'
  }
})

const textColorClass = computed(() => {
  switch (props.color) {
    case 'red':
      return 'text-[#E7180D]'
    case 'white':
      return 'text-white'
    default:
      return 'text-[#6B4833]'
  }
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

