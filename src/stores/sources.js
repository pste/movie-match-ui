import { ref } from 'vue';
import { defineStore } from 'pinia';
import { api } from '@/plugins/api';

// Le fonti: le piattaforme streaming da mostrare sul film estratto, accese o
// spente. Quali sono lo decide l'API.
const useSourcesStore = defineStore('sources', () => {
    const sources = ref([]);

    async function load(quiet = false) {
        sources.value = await api.get('/sources', { quiet });
    }

    // L'interruttore si muove subito; se il salvataggio fallisce torna
    // com'era, e il motivo lo dice il toast di App.vue.
    async function setEnabled(source, enabled) {
        source.enabled = enabled;
        try {
            await api.put(`/sources/${source.provider_id}`, { enabled });
        }
        catch(err) {
            source.enabled = !enabled;
            throw err;
        }
    }

    return { sources, load, setEnabled };
});

export default useSourcesStore;
