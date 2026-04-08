<script setup>
defineProps({
  user: Object
})
</script>

<template>
    <div class="rounded-2xl bg-white p-5 shadow-sm">
        <div class="mb-5 flex items-start justify-between">
            <div>
                <h3 class="text-lg font-semibold text-slate-800">{{ user.name }}</h3>
                <p class="text-slate-600">{{ user.email }}</p>
            </div>

            <span class="inline-block rounded-full bg-blue-100 px-3 py-2 text-xs font-medium text-blue-800">
                {{ user.role }}
            </span>
        </div>
    </div>
</template>