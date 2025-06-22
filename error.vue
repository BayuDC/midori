<script setup>
defineProps({
    error: {
        type: Object,
        default: null
    }
});
</script>

<template>
    <Html class="app-dark">
        <Head>
            <Title>Midori</Title>
            <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
            <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
            <link rel="shortcut icon" href="/favicon.ico" />
            <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
            <meta name="apple-mobile-web-app-title" content="Midori" />
            <link rel="manifest" href="/site.webmanifest" />
        </Head>
        <Body>
            <div>
                <NotFound v-if="error.statusCode === 404" />
                <div v-else>
                    <h1>{{ error.statusCode }}</h1>
                    <p>Something went wrong</p>
                    <p>{{ error.message }}</p>
                    <NuxtLink to="/">Go back home</NuxtLink>
                </div>
            </div>
        </Body>
    </Html>
</template>
