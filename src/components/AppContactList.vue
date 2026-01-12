<template>
  <div class="contacts-page">
    <div class="header">
      <h1>Agenda de Contatos</h1>
      <div class="header-actions">
        <AppButton
          label="Novo Contato"
          color="#2563eb"
          @click="openAddModal"
        />
        <AppButton
          label="Logout"
          color="#ff4d4f"
          @click="handleLogout"
        />
      </div>
    </div>

    <div class="contact-list">
      <AppContactItem
        v-for="contact in contacts"
        :key="contact.id"
        :contact="contact"
        @edit="openEditModal"
        @delete="confirmDelete"
      />
      <p v-if="contacts.length === 0" class="empty-msg">Nenhum contato encontrado</p>
    </div>

    <div v-if="showModal" class="modal-overlay">
      <div class="modal">
        <h2>{{ editingContact ? "Editar Contato" : "Adicionar Contato" }}</h2>
        <input v-model="form.name" placeholder="Nome" />
        <input v-model="form.email" placeholder="Email" />
        <input
          v-model="form.phone"
          placeholder="(00) 00000-0000"
          maxlength="15"
          @input="formatPhone"
        />
        <div class="modal-actions">
          <AppButton
            :label="editingContact ? 'Salvar' : 'Adicionar'"
            color="#2563eb"
            :disabled="saving"
            @click="saveContact"
          />
          <AppButton
            label="Cancelar"
            color="#ccc"
            textColor="#000"
            :disabled="saving"
            @click="closeModal"
          />
        </div>
      </div>
    </div>

<div v-if="showConfirmModal" class="modal-overlay">
  <div class="modal">
    <p>Deseja realmente excluir este contato?</p>
    <div class="modal-actions">
      <AppButton
        label="Excluir"
        color="#ff4d4f"
        @click="deleteContact"
      />
      <AppButton
        label="Cancelar"
        color="#ccc"
        textColor="#000"
        @click="cancelDelete"
      />
    </div>
  </div>
</div>

    <div v-if="showMessageModal" class="modal-overlay">
      <div class="modal">
        <div class="modal-icon">
          <font-awesome-icon :icon="['fas', messageType === 'error' ? 'exclamation-circle' : 'check-circle']" size="2x" />
        </div>
        <p>{{ message }}</p>
        <AppButton label="Fechar" color="#0078d7" @click="showMessageModal = false" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import AppButton from "./AppButton.vue";
import AppContactItem from "./AppContactItem.vue";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { faExclamationCircle, faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { getContacts, addContact, updateContact, deleteContact as apiDeleteContact, logout } from "../services/api";

library.add(faExclamationCircle, faCheckCircle);

const contacts = ref([]);
const showModal = ref(false);
const editingContact = ref(null);
const form = ref({ name: "", email: "", phone: "" });
const saving = ref(false);

const showConfirmModal = ref(false);
const contactToDelete = ref(null);

const showMessageModal = ref(false);
const messageType = ref("error");
const message = ref("");

const fetchContacts = async () => {
  try {
    contacts.value = await getContacts();
  } catch {
    showApiMessage("error", "Erro ao buscar contatos");
  }
};

onMounted(fetchContacts);

const openAddModal = () => {
  editingContact.value = null;
  form.value = { name: "", email: "", phone: "" };
  showModal.value = true;
};

const openEditModal = (contact) => {
  editingContact.value = contact;
  form.value = {
    name: contact.name,
    email: contact.email,
    phone: formatPhoneValue(contact.phone)
  };
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

const formatPhoneValue = (value) => {
  if (!value) return "";
  let digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0,2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7)}`;
};

const formatPhone = () => {
  form.value.phone = formatPhoneValue(form.value.phone);
};

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const saveContact = async () => {
  if (saving.value) return;
  if (!form.value.name || !form.value.email) {
    showApiMessage("error", "Nome e Email são obrigatórios");
    return;
  }
  if (!isValidEmail(form.value.email)) {
    showApiMessage("error", "Insira um email válido");
    return;
  }

  saving.value = true;
  try {
    let result;
    if (editingContact.value) {
      result = await updateContact(editingContact.value.id, form.value);
      const index = contacts.value.findIndex(c => c.id === editingContact.value.id);
      if (index !== -1) contacts.value[index] = result;
      showApiMessage("success", "Contato atualizado com sucesso!");
    } else {
      result = await addContact(form.value);
      contacts.value.push(result);
      showApiMessage("success", "Contato adicionado com sucesso!");
    }
    closeModal();
  } catch {
    showApiMessage("error", "Erro ao salvar contato");
  } finally {
    saving.value = false;
  }
};

const confirmDelete = (contact) => {
  contactToDelete.value = contact;
  showConfirmModal.value = true;
};

const deleteContact = async () => {
  if (!contactToDelete.value) return;

  try {
    await apiDeleteContact(contactToDelete.value.id);
    contacts.value = contacts.value.filter(
      c => c.id !== contactToDelete.value.id
    );
    showApiMessage("success", "Contato excluído com sucesso!");
  } catch {
    showApiMessage("error", "Erro ao excluir contato");
  } finally {
    contactToDelete.value = null;
    showConfirmModal.value = false;
  }
};

const cancelDelete = () => {
  contactToDelete.value = null;
  showConfirmModal.value = false;
};

const handleLogout = () => {
  logout();
};

const showApiMessage = (type, msg) => {
  messageType.value = type;
  message.value = msg;
  showMessageModal.value = true;
};
</script>


<style scoped>
.contacts-page {
  min-height: 100vh;
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-image: url('../assets/background.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.header {
  width: 100%;
  max-width: 800px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.header h1 {
  font-size: 28px;
  color: #1f2937;
  font-weight: bold;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.contact-list {
  width: 100%;
  max-width: 800px;
  display: flex;
  flex-direction: column;
}

.empty-msg {
  color: #6b7280;
  text-align: center;
  font-style: italic;
}

.modal-overlay {
  position: fixed;
  top:0;
  left:0;
  width:100%;
  height:100%;
  background: rgba(0,0,0,0.5);
  display:flex;
  justify-content:center;
  align-items:center;
  z-index: 200;
}

.modal {
  background: white;
  padding: 30px;
  border-radius: 8px;
  width: 320px;
  text-align: center;
}

.modal input {
  width: 100%;
  margin-bottom: 10px;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.modal-icon {
  margin-bottom: 15px;
}
</style>
