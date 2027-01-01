<script lang="ts">
  import { onMount } from "svelte";
  import * as echarts from "echarts";
  import { currentCategories, currentUserPlacemarks, subTitle } from "#lib/runes.svelte.js";

  type CategoryCount = {
    name: string;
    value: number;
  };

  let barChartElement: HTMLDivElement;
  let pieChartElement: HTMLDivElement;
  let barChart: echarts.ECharts | undefined;
  let pieChart: echarts.ECharts | undefined;

  subTitle.text = "Charts";

  const categoryCounts = $derived(
    currentCategories.categories.map((category) => ({
      name: category.title,
      value: currentUserPlacemarks.placemarks.filter(
        (placemark) => placemark.categoryid === category._id
      ).length
    }))
  );

  function getBarChartOptions(counts: CategoryCount[]): echarts.EChartsOption {
    return {
      title: { text: "Placemarks by category" },
      tooltip: {},
      xAxis: {
        type: "category",
        data: counts.map(({ name }) => name)
      },
      yAxis: {
        type: "value",
        minInterval: 1
      },
      series: [
        {
          name: "Placemarks",
          type: "bar",
          data: counts.map(({ value }) => value)
        }
      ]
    };
  }

  function getPieChartOptions(counts: CategoryCount[]): echarts.EChartsOption {
    return {
      title: { text: "Placemarks by category" },
      tooltip: { trigger: "item" },
      legend: { bottom: 0 },
      series: [
        {
          name: "Placemarks",
          type: "pie",
          radius: "60%",
          data: counts.filter(({ value }) => value > 0).map(({ name, value }) => ({ name, value }))
        }
      ]
    };
  }

  function updateCharts(counts: CategoryCount[]) {
    barChart?.setOption(getBarChartOptions(counts));
    pieChart?.setOption(getPieChartOptions(counts));
  }

  onMount(() => {
    barChart = echarts.init(barChartElement);
    pieChart = echarts.init(pieChartElement);
    updateCharts(categoryCounts);

    return () => {
      barChart?.dispose();
      pieChart?.dispose();
      barChart = undefined;
      pieChart = undefined;
    };
  });

  $effect(() => {
    const counts = categoryCounts;
    updateCharts(counts);
  });
</script>

<div class="columns">
  <div class="column">
    <div class="box">
      <div bind:this={barChartElement} class="chart"></div>
    </div>
  </div>
  <div class="column">
    <div class="box">
      <div bind:this={pieChartElement} class="chart"></div>
    </div>
  </div>
</div>

<style>
  .chart {
    width: 100%;
    height: 400px;
  }
</style>
