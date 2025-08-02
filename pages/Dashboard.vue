<script setup lang="ts">
import RevenueStreamWidget from '@/components/dashboard/RevenueStreamWidget.vue';

const { data, refresh } = await useFetch('https://antenaews.telkomambis.com/apiweb.php', {
    transform: (data) => data.data
});
const { data: data2, refresh: refresh2 } = await useFetch('https://antenaews.telkomambis.com/apiweb_chart.php?limit=20');
onMounted(() => {
    setInterval(async () => {
        await refresh();
        await refresh2();
    }, 5000);
});
</script>

<template>
    <div class="grid grid-cols-12 gap-8">
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:humidity-percentage-outline" label="Kelembapan Tanah" :value="data.kelembapan_tanah" unit="%" />
        </div>

        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:mode-fan-outline" label="Kecepatan Angin" :value="data.kecepatan_angin" unit="km/h" />
        </div>
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="material-symbols-light:rainy-outline" label="Curah Hujan" :value="data.curah_hujan" unit="mm" />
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
