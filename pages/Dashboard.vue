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
        dataKelembapanTanah.value = data.value.kelembapan_tanah || 0;
        dataKecepatanAngin.value = data.value.kecepatan_angin || 0;
        dataCurahHujan.value = data.value.curah_hujan || 0;
    }, config.public.refreshInterval);
});

const dataKelembapanTanah = ref(data.value.kelembapan_tanah || 0);
const dataKecepatanAngin = ref(data.value.kecepatan_angin || 0);
const dataCurahHujan = ref(data.value.curah_hujan || 0);
</script>

<template>
    <div class="grid grid-cols-12 gap-8">
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:humidity-percentage-outline" label="Kelembapan Tanah" :value="data.kelembapan_tanah" unit="%">
                <Knob v-model="dataKelembapanTanah" :step="10" :min="0" :max="100" :strokeWidth="8" readonly :size="110" />
            </MyCard>
        </div>

        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:mode-fan-outline" label="Kecepatan Angin" :value="data.kecepatan_angin" unit="km/h">
                <Knob v-model="dataKecepatanAngin" :step="1" :min="0" :max="200" :strokeWidth="8" readonly :size="110" />
            </MyCard>
        </div>
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:rainy-outline" label="Curah Hujan" :value="data.curah_hujan" unit="mm">
                <Knob v-model="dataCurahHujan" :step="1" :min="0" :max="300" :strokeWidth="8" readonly :size="110" />
            </MyCard>
        </div>
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:partly-cloudy-day-outline" label="Status Hujan" :value="data.status_hujan" />
        </div>
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:flood-outline" label="Ketinggian Air" :value="data.ketinggian_air" unit="cm" />
        </div>
        <div class="col-span-12 lg:col-span-4">
            <MyCard
                icon="material-symbols-light:alarm-outline"
                label="Waktu Server"
                :value="
                    new Date(data.waktu).toLocaleString('en-GB', {
                        hour12: false,
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit'
                    })
                "
            />
        </div>
        <div class="col-span-12">
            <RevenueStreamWidget title="Grafik Ketinggian Air" :labels="data2.labels" :values="data2.values" />
        </div>
    </div>
</template>
