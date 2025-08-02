<script setup lang="ts">
defineProps<{
    icon: string;
    label: string;
    value: string;
    unit?: string;
}>();
</script>

<template>
    <div class="card mb-0">
        <div class="flex justify-between">
            <div>
                <span class="block text-muted-color font-medium mb-4 text-lg">{{ label }}</span>
                <div class="flex items-end gap-2">
                    <slot>
                        <div class="text-primary font-bold text-4xl">{{ value }}</div>
                    </slot>
                    <div v-if="unit" class="text-surface-900 dark:text-surface-0 text-xl">{{ unit }}</div>
                </div>
            </div>
            <div class="flex items-center justify-center bg-purple-100 dark:bg-purple-400/10 rounded-border" style="width: 3rem; height: 3rem">
                <i :class="[icon, 'text-purple-500', 'pi', '!text-2xl']" />
            </div>
        </div>
    </div>
</template>

<style scoped></style>
