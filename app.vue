<template>
    <Html class="app-dark">
        <Head>
            <link rel="icon" type="image/png" :href="`${$config.app.baseURL}favicon-96x96.png`" sizes="96x96" />
            <link rel="icon" type="image/svg+xml" :href="`${$config.app.baseURL}favicon.svg`" />
            <link rel="shortcut icon" :href="`${$config.app.baseURL}favicon.ico`" />
            <link rel="apple-touch-icon" sizes="180x180" :href="`${$config.app.baseURL}apple-touch-icon.png`" />
            <meta name="apple-mobile-web-app-title" content="Midori" />
            <link rel="manifest" :href="`${$config.app.baseURL}site.webmanifest`" />
        </Head>
        <Body>
            <NuxtLayout>
                <NuxtPage />
            </NuxtLayout>
        </Body>
    </Html>
</template>
