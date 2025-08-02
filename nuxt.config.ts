// https://nuxt.com/docs/api/configuration/nuxt-config
import Lara from '@primeuix/themes/lara';

export default defineNuxtConfig({
    compatibilityDate: '2024-11-01',
    devtools: {
        enabled: false
    },
    modules: ['@primevue/nuxt-module', '@nuxt/eslint', '@nuxtjs/tailwindcss'],
    ssr: false,
    runtimeConfig: {
        public: {
            apiUrl: 'https://antenaews.telkomambis.com/apiweb.php',
            chartApiUrl: 'https://antenaews.telkomambis.com/apiweb_chart.php',
            refreshInterval: 5000 // 5 seconds
        }
    },
    vite: {
        optimizeDeps: {
            include: [
                // Core PrimeVue components commonly used
                'primevue/menu',
                'primevue/datatable',
                'primevue/column',
                'primevue/chart',
                'primevue/toast',
                'primevue/fluid',
                'primevue/select',
                'primevue/textarea',
                'primevue/inputtext',
                'primevue/inputgroup',
                'primevue/inputgroupaddon',
                'primevue/togglebutton',
                'primevue/treeselect',
                'primevue/multiselect',
                'primevue/listbox',
                'primevue/toggleswitch',
                'primevue/checkbox',
                'primevue/radiobutton',
                'primevue/knob',
                'primevue/colorpicker',
                'primevue/rating',
                'primevue/slider',
                'primevue/inputnumber',
                'primevue/datepicker',
                'primevue/autocomplete',
                'primevue/floatlabel',
                'primevue/iconfield',
                'primevue/inputicon',
                'primevue/splitbutton',
                'primevue/buttongroup',
                'primevue/progressbar',
                'primevue/tag',
                'primevue/orderlist',
                'primevue/picklist',
                'primevue/dataview',
                'primevue/treetable',
                'primevue/tree',
                'primevue/splitter',
                'primevue/splitterpanel',
                'primevue/divider',
                'primevue/card',
                'primevue/fieldset',
                'primevue/panel',
                'primevue/tabs',
                'primevue/tabpanels',
                'primevue/tabpanel',
                'primevue/tablist',
                'primevue/tab',
                'primevue/accordion',
                'primevue/accordionpanel',
                'primevue/accordioncontent',
                'primevue/accordionheader',
                'primevue/toolbar',
                'primevue/tooltip',
                'primevue/confirmpopup',
                'primevue/drawer',
                'primevue/popover',
                'primevue/dialog',
                'primevue/useconfirm',
                'primevue/usetoast',
                'primevue/galleria',
                'primevue/image',
                'primevue/carousel',
                'primevue/panelmenu',
                'primevue/megamenu',
                'primevue/contextmenu',
                'primevue/tieredmenu',
                'primevue/stepper',
                'primevue/steplist',
                'primevue/step',
                'primevue/breadcrumb',
                'primevue/menubar',
                'primevue/message',
                'primevue/fileupload',
                'primevue/timeline',
                'primevue/skeleton',
                'primevue/chip',
                'primevue/scrollpanel',
                'primevue/scrolltop',
                'primevue/avatargroup',
                'primevue/avatar',
                'primevue/overlaybadge',
                'primevue/badge',
                'primevue/button'
            ]
        }
    },
    app: {
        head: {
            title: 'Antena EWS',
            link: [
                { rel: 'stylesheet', href: 'https://fonts.cdnfonts.com/css/lato' },
                { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
            ]
        }
    },
    css: ['primeicons/primeicons.css', '~/assets/css/styles.scss'],
    primevue: {
        options: {
            theme: {
                preset: Lara,
                options: {
                    darkModeSelector: '.app-dark'
                }
            }
        },
        autoImport: true,
        components: {
            include: '*',
            exclude: ['Editor']
        }
    }
});
