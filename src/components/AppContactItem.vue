<template>
  <div class="app-contact-item">
    <AppAvatar :name="contact.name" />

    <div class="contact-info">
      <h4>{{ contact.name }}</h4>
      <p>{{ contact.email }}</p>
      <p>{{ contact.phone }}</p>
    </div>

    <div class="actions">
      <AppButton
        label="Editar"
        color="#fbbf24"
        textColor="#1f2937"
        @click="handleEdit"
      />
      <AppButton
        label="Excluir"
        color="#ff4d4f"
        @click="handleDelete"
      />
    </div>
  </div>
</template>

<script setup>
import AppAvatar from "./AppAvatar.vue";
import AppButton from "./AppButton.vue";

const props = defineProps({
  contact: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(["edit", "delete"]);

const handleEdit = () => {
  emit("edit", props.contact);
};

const handleDelete = () => {
  emit("delete", props.contact);
};
</script>


<style scoped>
.app-contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 0.9);
  transition: box-shadow 0.2s;
}

.app-contact-item:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.contact-info {
  flex: 1;
}

.contact-info h4 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.contact-info p {
  margin: 0;
  font-size: 14px;
  color: #6b7280;
}

.actions {
  display: flex;
  gap: 8px;
}
</style>
