'use client'
import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
import ParentCard from "@/app/components/shared/ParentCard";
import StraightAnglePieCode from '../code/piechartcode/StraightAnglePieCode';


export default function StraightAnglePieChart() {

    const data = [
        { label: 'Group A', value: 400, color: "#DE2910" },
        { label: 'Group B', value: 300, color: "#009639" },
        { label: 'Group C', value: 300, color: "#B81F0A" },
        { label: 'Group D', value: 200, color: "#CCDA4E" },
        { label: 'Group E', value: 278, color: "#FB9678" },
        { label: 'Group F', value: 189, color: "#DE2910" },
    ];


    return (
        <ParentCard title="StraightAngle Chart" codeModel={<StraightAnglePieCode />}>
            <PieChart
                series={[
                    {
                        startAngle: -90,
                        endAngle: 90,
                        data,
                    },
                ]}
                height={300}
            />
        </ParentCard>
    );
}
