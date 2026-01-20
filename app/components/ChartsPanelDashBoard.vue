<template>
  <!-- Charts -->
  <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
    <div class="rounded-lg bg-white p-4 shadow">
      <h3 class="mb-4 font-semibold">Dépenses par catégorie</h3>
      <div class="chart-container">
        <canvas id="categoryChart"></canvas>
      </div>
    </div>
    <div class="rounded-lg bg-white p-4 shadow">
      <h3 class="mb-4 font-semibold">Évolution mensuelle</h3>
      <div class="chart-container">
        <canvas id="monthlyChart"></canvas>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>
