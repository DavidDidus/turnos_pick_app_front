import { ref } from "vue";
import ParametrosForm from "./components/ParametrosForm.vue";
import ResultadosTabla from "./components/ResultadosTabla.vue";
import ResumenKPIs from "./components/ResumenKPIs.vue";
import ResumenEscenario from "./components/ResumenEscenario.vue";
import ResumenFinal from "./components/ResumenFinal.vue";
const resumen = ref(null);
const detalle = ref(null);
const loading = ref(false);
const paramsGuardados = ref(null);
async function optimizar(params) {
    loading.value = true;
    paramsGuardados.value = params;
    console.log("Enviando parámetros al backend:", params);
    try {
        const res = await fetch("/optimizar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(params),
        });
        const data = await res.json();
        resumen.value = data.resumen;
        detalle.value = data.detalle;
    }
    catch (err) {
        console.error("Error:", err);
        alert("Error conectando con backend");
    }
    loading.value = false;
}
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "container" },
});
/** @type {__VLS_StyleScopedClasses['container']} */ ;
const __VLS_0 = ParametrosForm;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
    ...{ 'onOptimizar': {} },
}));
const __VLS_2 = __VLS_1({
    ...{ 'onOptimizar': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_5;
const __VLS_6 = ({ optimizar: {} },
    { onOptimizar: (__VLS_ctx.optimizar) });
var __VLS_3;
var __VLS_4;
if (__VLS_ctx.loading) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "card" },
    });
    /** @type {__VLS_StyleScopedClasses['card']} */ ;
}
if (__VLS_ctx.resumen && __VLS_ctx.detalle) {
    const __VLS_7 = ResumenEscenario;
    // @ts-ignore
    const __VLS_8 = __VLS_asFunctionalComponent1(__VLS_7, new __VLS_7({
        resumen: (__VLS_ctx.resumen),
        params: (__VLS_ctx.paramsGuardados),
    }));
    const __VLS_9 = __VLS_8({
        resumen: (__VLS_ctx.resumen),
        params: (__VLS_ctx.paramsGuardados),
    }, ...__VLS_functionalComponentArgsRest(__VLS_8));
    const __VLS_12 = ResumenKPIs;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent1(__VLS_12, new __VLS_12({
        resumen: (__VLS_ctx.resumen),
    }));
    const __VLS_14 = __VLS_13({
        resumen: (__VLS_ctx.resumen),
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    const __VLS_17 = ResultadosTabla;
    // @ts-ignore
    const __VLS_18 = __VLS_asFunctionalComponent1(__VLS_17, new __VLS_17({
        detalle: (__VLS_ctx.detalle),
    }));
    const __VLS_19 = __VLS_18({
        detalle: (__VLS_ctx.detalle),
    }, ...__VLS_functionalComponentArgsRest(__VLS_18));
    const __VLS_22 = ResumenFinal;
    // @ts-ignore
    const __VLS_23 = __VLS_asFunctionalComponent1(__VLS_22, new __VLS_22({
        resumen: (__VLS_ctx.resumen),
    }));
    const __VLS_24 = __VLS_23({
        resumen: (__VLS_ctx.resumen),
    }, ...__VLS_functionalComponentArgsRest(__VLS_23));
}
// @ts-ignore
[optimizar, loading, resumen, resumen, resumen, resumen, detalle, detalle, paramsGuardados,];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
