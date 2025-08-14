<script lang="ts" setup>
import type {Foo} from '../../shared/app/types/types';

const bar = useComposable()

const foo: Foo = {name: 'foo'}

const {data, error} = await usePets('/products/{id}',
    {
      path: {
        id: 1
      }
    }
)
</script>
<template>
  <div>
    <some :index="foo"/>
    <NuxtRouteAnnouncer/>
    <NuxtWelcome/>
  </div>
</template>
