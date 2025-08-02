<script setup lang="ts">
import RevenueStreamWidget from '@/components/dashboard/RevenueStreamWidget.vue';

const config = useRuntimeConfig();

const { data, refresh } = await useFetch(config.public.apiUrl, {
    transform: (data: any) => data.data
});
const { data: data2, refresh: refresh2 } = await useFetch(`${config.public.chartApiUrl}?limit=20`);

onMounted(() => {
    setInterval(async () => {
        await refresh();
        await refresh2();
        dataLight.value = data.value.light || 0;
        dataWater.value = data.value.water || 0;
        dataVoltage.value = data.value.voltage || 0;
        dataCurrent.value = data.value.current || 0;
        dataPower.value = data.value.power || 0;
        dataEnergy.value = data.value.energy || 0;
        dataFrequency.value = data.value.frequency || 0;
        dataPowerFactor.value = data.value.pf || 0;
    }, config.public.refreshInterval);
});

const dataLight = ref(data.value.light || 0);
const dataWater = ref(data.value.water || 0);
const dataVoltage = ref(data.value.voltage || 0);
const dataCurrent = ref(data.value.current || 0);
const dataPower = ref(data.value.power || 0);
const dataEnergy = ref(data.value.energy || 0);
const dataFrequency = ref(data.value.frequency || 0);
const dataPowerFactor = ref(data.value.pf || 0);
</script>

<template>
    <div class="grid grid-cols-12 gap-8">
        <!-- Light Sensor -->
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:light-mode-outline" label="Light Intensity" :value="data.light" unit="lux">
                <Knob v-model="dataLight" :step="10" :min="0" :max="1000" :strokeWidth="8" readonly :size="110" />
            </MyCard>
        </div>

        <!-- Water Level -->
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:water-drop-outline" label="Water Level" :value="data.water" unit="cm">
                <Knob v-model="dataWater" :step="0.1" :min="0" :max="20" :strokeWidth="8" readonly :size="110" />
            </MyCard>
        </div>

        <!-- Voltage -->
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:flash-on-outline" label="Voltage" :value="data.voltage" unit="Volt">
                <Knob v-model="dataVoltage" :step="1" :min="0" :max="250" :strokeWidth="8" readonly :size="110" />
            </MyCard>
        </div>

        <!-- Current -->
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:flash-auto-outline" label="Current" :value="data.current" unit="Ampere">
                <Knob v-model="dataCurrent" :step="0.1" :min="0" :max="10" :strokeWidth="8" readonly :size="110" />
            </MyCard>
        </div>

        <!-- Power -->
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:lightbulb-2-outline" label="Power" :value="data.power" unit="Watt">
                <Knob v-model="dataPower" :step="10" :min="0" :max="2500" :strokeWidth="8" readonly :size="110" />
            </MyCard>
        </div>

        <!-- Energy -->
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:battery-android-bolt-outline" label="Energy" :value="data.energy" unit="kWh">
                <Knob v-model="dataEnergy" :step="0.1" :min="0" :max="100" :strokeWidth="8" readonly :size="110" />
            </MyCard>
        </div>

        <!-- Frequency -->
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:thread-unread-outline" label="Frequency" :value="data.frequency" unit="Hz">
                <Knob v-model="dataFrequency" :step="0.1" :min="0" :max="60" :strokeWidth="8" readonly :size="110" />
            </MyCard>
        </div>

        <!-- Power Factor -->
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:analytics-outline" label="Power Factor" :value="data.pf" unit="">
                <Knob v-model="dataPowerFactor" :step="0.01" :min="0" :max="1" :strokeWidth="8" readonly :size="110" />
            </MyCard>
        </div>

        <!-- Server Time -->
        <div class="col-span-12 lg:col-span-4">
            <MyCard
                icon="material-symbols-light:alarm-outline"
                label="Server Time"
                :value="
                    new Date(data.waktu_server).toLocaleString('en-GB', {
                        hour12: false,
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit'
                    })
                "
            />
        </div>
        <div class="col-span-12">
            <RevenueStreamWidget title="Voltage Graph" :labels="data2.labels" :values="data2.values" />
        </div>
    </div>
</template>
