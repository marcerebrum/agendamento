<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <ClientOnly>
      <Toaster position="top-right" theme="dark" richColors />
    </ClientOnly>
  </div>
</template>

<script setup>
import { Toaster } from 'vue-sonner'
</script>

<style>
@import 'vue-sonner/style.css';
</style>
