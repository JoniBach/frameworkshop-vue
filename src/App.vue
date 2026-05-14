<script setup lang="ts">
// App acts as layout — pages are rendered in <router-view />
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <nav style="display:grid; gap:0.75rem; text-align:center; margin-bottom:1rem;">
      <div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap;">
        <a href="http://localhost:3001/">Angular</a>
        <a href="http://localhost:3002/">React</a>
        <a href="http://localhost:3003/">Vue</a>
        <a href="http://localhost:3004/">Svelte</a>
        <a href="http://localhost:3005/">Solid</a>
      </div>
      <div style="display:flex; gap:1rem; justify-content:center;">
        <a href="/">Home</a>
        <a href="/input-example">Example</a>
        <a href="/auth/register">Register</a>
      </div>
    </nav>

    <div class="wrapper">
      <HelloWorld msg="You did it!" />
    </div>
  </header>

  <main>
    <router-view />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
