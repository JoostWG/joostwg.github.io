<template>
  <a-layout>
    <a-layout-header>
      <a-menu
        mode="horizontal"
        theme="dark"
      >
        <a-menu-item key="home">
          <router-link to="/">Home</router-link>
        </a-menu-item>
        <a-menu-item key="drivers">
          <router-link to="/drivers">Drivers</router-link>
        </a-menu-item>
      </a-menu>
    </a-layout-header>

    <a-layout-content>
      <router-view />
    </a-layout-content>
  </a-layout>
</template>
