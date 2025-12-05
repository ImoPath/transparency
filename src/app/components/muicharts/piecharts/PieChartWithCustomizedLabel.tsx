'use client'
import * as React from 'react';
import { PieChart, pieArcLabelClasses } from '@mui/x-charts/PieChart';
import PieChartWithCustomizedLabelCode from '@/app/components/muicharts/code/piechartcode/PieChartWithCustomizedLabelCode'
import ParentCard from '../../shared/ParentCard';

const data = [
    { label: 'Group A', value: 400, color: '#DE2910' },
    { label: 'Group B', value: 300, color: '#009639' },
    { label: 'Group C', value: 300, color: '#B81F0A' },
    { label: 'Group D', value: 200, color: '#CCDA4E' },
];

const sizing = {
    margin: { right: 5 },
    width: 200,
    height: 200,
    legend: { hidden: true },
};
const TOTAL = data.map((item) => item.value).reduce((a, b) => a + b, 0);

const getArcLabel = (params: { value: number; }) => {
    const percent = params.value / TOTAL;
    return `${(percent * 100).toFixed(0)}%`;
};

export default function PieChartWithCustomizedLabel() {
    return (
        <ParentCard title="CustomizedLabel Chart" codeModel={<PieChartWithCustomizedLabelCode />}>
            <PieChart
                series={[
                    {
                        outerRadius: 80,
                        data,
                        arcLabel: getArcLabel,
                    },
                ]}
                sx={{
                    [`& .${pieArcLabelClasses.root}`]: {
                        fill: 'white',
                        fontSize: 14,
                    },
                }}
                {...sizing}
            />
        </ParentCard>
    );
}