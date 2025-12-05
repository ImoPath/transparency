import React from 'react'
import CodeDialog from "@/app/components/shared/CodeDialog";

function StraightAnglePieCode() {
    return (
        <CodeDialog>
            {`
import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
  
const BCrumb = [
{
to: '/',
title: 'Home',
},
{
title: 'StraightAnglePieChart ',
},
]; 
    const data = [
        { label: 'Group A', value: 400, color: "#DE2910" },
        { label: 'Group B', value: 300, color: "#009639" },
        { label: 'Group C', value: 300, color: "#B81F0A" },
        { label: 'Group D', value: 200, color: "#CCDA4E" },
        { label: 'Group E', value: 278, color: "#FB9678" },
        { label: 'Group F', value: 189, color: "#47D7BC" },
    ];
    
    export default function StraightAnglePieChart() {
    
            return (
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
   
  )
}
  `}

        </CodeDialog>
    )
}
export default StraightAnglePieCode
