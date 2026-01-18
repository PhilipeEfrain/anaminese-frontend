# Biblioteca de Componentes Reutilizáveis

Esta pasta contém componentes reutilizáveis que podem ser utilizados em todo o projeto.

## 📦 Componentes Disponíveis

### 1. DataTable

Componente de tabela responsiva com suporte para mobile e desktop.

**Características:**

- Renderização automática de tabela para desktop
- Cards customizáveis para mobile
- Estados de loading e empty state
- Tipagem TypeScript forte
- Suporte a renderização customizada por coluna

**Exemplo de uso:**

```tsx
import { DataTable, ColumnDef } from "@/libs/DataTable";

const columns: ColumnDef<Client>[] = [
  {
    key: "name",
    header: "Nome",
    render: (item) => <Text>{item.name}</Text>,
  },
  {
    key: "email",
    header: "Email",
    align: "center",
  },
];

<DataTable
  columns={columns}
  data={clients}
  isLoading={false}
  emptyState={{
    icon: "📋",
    title: "Nenhum registro",
    description: "Adicione seu primeiro item",
    action: {
      label: "+ Adicionar",
      onClick: handleAdd,
    },
  }}
  renderMobileCard={(item) => <CustomCard item={item} />}
  getRowKey={(item) => item.id}
/>;
```

### 2. ActionMenu

Componente de menu de ações com variantes de ícone e botão.

**Características:**

- Modo icon (três pontinhos) ou button (botão com label)
- Totalmente customizável
- Suporte a ícones nos itens
- Callbacks individuais por item

**Exemplo de uso:**

```tsx
import { ActionMenu, ActionMenuItem } from "@/libs/ActionMenu";

const menuItems: ActionMenuItem[] = [
  {
    value: "edit",
    label: "Editar",
    onClick: () => handleEdit(),
  },
  {
    value: "delete",
    label: "Excluir",
    onClick: () => handleDelete(),
    color: "red.500",
  },
];

<ActionMenu items={menuItems} variant="icon" />
// ou
<ActionMenu items={menuItems} variant="button" buttonLabel="Ações" />
```

### 3. BaseModal

Componente base de modal reutilizável com animações e opções configuráveis.

**Características:**

- Animações suaves de entrada/saída
- Backdrop configurável
- Suporte a ESC para fechar
- Footer customizável
- Botões pré-configurados com ModalFooterButtons

**Exemplo de uso:**

```tsx
import { BaseModal, ModalFooterButtons } from "@/libs/BaseModal";

<BaseModal
  isOpen={isOpen}
  onClose={onClose}
  title="Título do Modal"
  size="md"
  closeOnBackdropClick={true}
>
  <p>Conteúdo do modal</p>

  <ModalFooterButtons
    onCancel={onClose}
    onConfirm={handleConfirm}
    cancelLabel="Cancelar"
    confirmLabel="Confirmar"
    isLoading={isLoading}
  />
</BaseModal>;
```

## 🎯 Benefícios

1. **Reutilização de Código**: Componentes podem ser usados em múltiplas páginas
2. **Consistência Visual**: Design uniforme em toda aplicação
3. **Manutenção Facilitada**: Alterações em um único lugar
4. **Tipagem Forte**: TypeScript garante uso correto dos componentes
5. **Responsividade**: Todos os componentes são mobile-first
6. **Documentação Clara**: Interfaces bem definidas

## 📝 Convenções

- Todos os componentes exportam suas props como tipos TypeScript
- Use o arquivo `index.ts` para importações simplificadas
- Componentes são "client-side" por padrão (`"use client"`)
- Seguem padrões do Chakra UI v3

## 🚀 Importação

```tsx
// Importação individual
import { DataTable } from "@/libs/DataTable";

// Importação via index (recomendado)
import { DataTable, ActionMenu, BaseModal } from "@/libs";
```

## 🔄 Adicionando Novos Componentes

1. Crie o arquivo do componente em `src/libs/`
2. Exporte o componente e seus tipos
3. Adicione a exportação no `index.ts`
4. Atualize este README com a documentação
