<script setup>
import { onMounted } from 'vue';
import usePlatformLogos from '@/composables/usePlatformLogos';
import useSourcesStore from '@/stores/sources';

const store = useSourcesStore();
const { logoUrl } = usePlatformLogos();

// Servono solo qui: si leggono entrando nella pagina, non in App.vue.
onMounted(() => {
    store.load().catch(() => {});
});

function toggle(source, enabled) {
    store.setEnabled(source, enabled).catch(() => {});
}
</script>

<template>
    <main class="page">
        <Card>
            <template #title>Sources</template>
            <template #subtitle>
                Le piattaforme da mostrare sul film estratto. Quelle spente non compaiono; l'estrazione non cambia.
            </template>
            <template #content>
                <ul class="source-rows">
                    <li v-for="source in store.sources" :key="source.provider_id" class="source-row">
                        <img v-if="logoUrl(source)" :src="logoUrl(source)" alt="" class="source-logo"
                             :class="{ 'is-off': !source.enabled }" />
                        <label :for="source.provider_id" class="source-name">{{ source.name }}</label>
                        <ToggleSwitch :input-id="source.provider_id" :model-value="source.enabled"
                                      @update:model-value="toggle(source, $event)" />
                    </li>
                </ul>
            </template>
        </Card>
    </main>
</template>
