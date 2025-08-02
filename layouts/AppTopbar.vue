<script setup>
import AppConfigurator from './AppConfigurator.vue';

const { toggleMenu, toggleDarkMode, isDarkTheme } = useLayout();
</script>

<template>
    <div class="layout-topbar !h-16">
        <div class="w-full flex justify-center items-center">
            <h1 class="text-2xl text-primary font-bold mb-0">PLTS Monitoring System</h1>
        </div>

        <div class="layout-topbar-actions">
            <div class="layout-config-menu">
                <AppConfigurator />
            </div>
        </div>
    </div>
</template>
