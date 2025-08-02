<script setup>
import RevenueStreamWidget from '@/components/dashboard/RevenueStreamWidget.vue';

const { data, refresh } = await useFetch('https://antenaews.telkomambis.com/apiweb.php', {
    transform: (data) => data.data
});

onMounted(() => {
    setInterval(async () => {
        await refresh();
    }, 1000);
});
</script>

<template>
    <div class="grid grid-cols-12 gap-8">
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="pi-shopping-cart" label="Kelembapan Tanah" :value="data.kelembapan_tanah" unit="%" />
        </div>
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="pi-shopping-cart" label="Kecepatan Angin" :value="data.kecepatan_angin" unit="km/h" />
        </div>
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="pi-cloud" label="Curah Hujan" :value="data.curah_hujan" unit="mm" />
        </div>
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="pi-shopping-cart" label="Status Hujan" :value="data.status_hujan" />
        </div>
        <div class="col-span-12 lg:col-span-4">
            <MyCard icon="pi-shopping-cart" label="Ketinggian Air" :value="data.ketinggian_air" unit="cm" />
        </div>
        <div class="col-span-12 lg:col-span-4">
            <MyCard
                icon="pi-clock"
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
            <RevenueStreamWidget />
        </div>
    </div>
</template>
