<script setup lang="ts">
import type { Foo } from '~/types/types';

const props = defineProps<{index: Foo}>()

const bar = useComposable()
</script>

<template>
<div></div>
</template>

<style scoped>

</style>
