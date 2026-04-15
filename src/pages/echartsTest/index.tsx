import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const SimpleBarChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = echarts.init(chartRef.current);
    chart.setOption({
      xAxis: { data: ['A', 'B', 'C', 'D'] },
      yAxis: {},
      series: [
        { type: 'bar', stack: 'test', data: [10, 20, 30, 40] },
        { type: 'bar', stack: 'test', data: [10, 20, 30, 40] },
        { type: 'line', data: [10, 20, 30, 40] },
      ]
    });
  }, []);

  return <div ref={chartRef} style={{ width: '500px', height: '400px' }} />;
};

export default SimpleBarChart;
