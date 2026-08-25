<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  buttons: {
    type: Array,
    default: () => [],
    // cada elemento: { label: String, url: String }
  },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <Teleport to="body">
    <div v-if="modelValue" class="overlay" @click.self="$emit('update:modelValue', false)">
      <div class="modal" role="dialog" aria-modal="true">
        <button class="close-btn" type="button" aria-label="Cerrar" @click="$emit('update:modelValue', false)">
          &times;
        </button>

        <h2 v-if="title" class="modal-title">{{ title }}</h2>
        <p v-if="subtitle" class="modal-subtitle">{{ subtitle }}</p>

        <div class="options">
          <a
            v-for="btn in buttons"
            :key="btn.label"
            :href="btn.url"
            target="_blank"
            rel="noopener noreferrer"
            class="option-btn"
          >
            {{ btn.label }}
          </a>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 1000;
}

.modal {
  position: relative;
  background: #fff;
  border-radius: 12px;
  padding: 2rem 1.75rem 1.75rem;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
  text-align: center;
}

.close-btn {
  position: absolute;
  top: 0.6rem;
  right: 0.75rem;
  background: none;
  border: none;
  font-size: 1.6rem;
  line-height: 1;
  color: #888;
  cursor: pointer;
}
.close-btn:hover {
  color: #333;
}

.modal-title {
  margin: 0 0 0.4rem;
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a1a;
}

.modal-subtitle {
  margin: 0 0 1.5rem;
  font-size: 0.9rem;
  color: #666;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.option-btn {
  display: block;
  padding: 0.85rem 1rem;
  border-radius: 8px;
  background: #6d1a2a;
  color: #fff;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.15s, transform 0.1s;
}
.option-btn:hover {
  background: #8b2236;
  transform: translateY(-1px);
}
</style>
