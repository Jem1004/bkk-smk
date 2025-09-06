<template>
  <component
    :is="as"
    :class="cn('whitespace-pre-wrap', className)"
    :aria-label="accessible ? children : undefined"
  >
    <span v-if="accessible" class="sr-only">{{ children }}</span>
    <span
      v-for="(segment, i) in segments"
      :key="`${by}-${segment}-${i}`"
      :class="cn(
        by === 'line' ? 'block' : 'inline-block whitespace-pre',
        by === 'character' && '',
        segmentClassName,
        'animate-text-reveal'
      )"
      :style="{
        animationDelay: `${i * staggerDelay}ms`,
        animationDuration: `${duration}ms`
      }"
      :aria-hidden="accessible ? true : undefined"
    >
      {{ segment }}
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

type AnimationType = 'text' | 'word' | 'character' | 'line'
type AnimationVariant = 'fadeIn' | 'blurIn' | 'blurInUp' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'scaleUp'

interface Props {
  children: string
  className?: string
  segmentClassName?: string
  delay?: number
  duration?: number
  as?: string
  by?: AnimationType
  animation?: AnimationVariant
  accessible?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  className: '',
  segmentClassName: '',
  delay: 0,
  duration: 300,
  as: 'p',
  by: 'word',
  animation: 'fadeIn',
  accessible: true
})

const staggerTimings: Record<AnimationType, number> = {
  text: 60,
  word: 50,
  character: 30,
  line: 60,
}

const segments = computed(() => {
  switch (props.by) {
    case 'word':
      return props.children.split(/(\s+)/)
    case 'character':
      return props.children.split('')
    case 'line':
      return props.children.split('\n')
    case 'text':
    default:
      return [props.children]
  }
})

const staggerDelay = computed(() => {
  return staggerTimings[props.by] + props.delay
})
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes blurIn {
  from {
    opacity: 0;
    filter: blur(10px);
  }
  to {
    opacity: 1;
    filter: blur(0px);
  }
}

@keyframes blurInUp {
  from {
    opacity: 0;
    filter: blur(10px);
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    filter: blur(0px);
    transform: translateY(0);
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideLeft {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideRight {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes scaleUp {
  from {
    opacity: 0;
    transform: scale(0.5);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.animate-text-reveal {
  opacity: 0;
  animation: fadeIn 0.3s ease-out forwards;
}

/* Animation variants */
.animate-text-reveal.blur-in {
  animation: blurIn 0.3s ease-out forwards;
}

.animate-text-reveal.blur-in-up {
  animation: blurInUp 0.3s ease-out forwards;
}

.animate-text-reveal.slide-up {
  animation: slideUp 0.3s ease-out forwards;
}

.animate-text-reveal.slide-down {
  animation: slideDown 0.3s ease-out forwards;
}

.animate-text-reveal.slide-left {
  animation: slideLeft 0.3s ease-out forwards;
}

.animate-text-reveal.slide-right {
  animation: slideRight 0.3s ease-out forwards;
}

.animate-text-reveal.scale-up {
  animation: scaleUp 0.3s ease-out forwards;
}
</style>