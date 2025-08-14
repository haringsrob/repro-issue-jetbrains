export const useComposable = () => {
    const bar = ref<{foo: number}>({foo: 400})
    return {
        bar
    }
}