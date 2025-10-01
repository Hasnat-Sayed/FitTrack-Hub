import React from 'react';
import { Line, LineChart, Tooltip, XAxis, YAxis, PieChart, Pie, Cell, Legend, ResponsiveContainer, BarChart, Bar, CartesianGrid, FunnelChart, Funnel, LabelList } from 'recharts';

const memberGrowth = [
    { "month": "Jan", "members": 250 },
    { "month": "Feb", "members": 280 },
    { "month": "Mar", "members": 310 },
    { "month": "Apr", "members": 350 },
    { "month": "May", "members": 380 },
    { "month": "Jun", "members": 400 }
]
const subs = [
    { "plan": "Basic Plan", "members": 120 },
    { "plan": "Premium Plan", "members": 200 },
    { "plan": "Family Plan", "members": 80 }
]
const revenue = [
    { "plan": "Basic Plan", "revenue": 3598.8 },
    { "plan": "Premium Plan", "revenue": 9998 },
    { "plan": "Family Plan", "revenue": 7999.2 }
]
const feat = [
    { "feature": "Cardio Equipment", "usage": 350 },
    { "feature": "Fitness Classes", "usage": 220 },
    { "feature": "Personal Training", "usage": 150 },
    { "feature": "Sauna & Steam Room", "usage": 90 },
    { "feature": "Childcare", "usage": 40 }
]
const COLORS = [
    "#1f2939",
    "#9ca3af",
    "#6b7280",
    "#4b5563",
    "#374151",
    "#1f2937"
];


const ResultsChart = () => {
    return (
        <>
            <h2 className='text-5xl font-medium  mb-12 mt-24 text-center'>About us</h2>
            <div className=' grid md:grid-cols-2 gap-10 gap-y-24 px-4'>


                <div className="flex flex-col justify-center">
                    <h2 className="text-xl text-center underline underline-offset-4 font-semibold mb-4">Membership Growth Over Time</h2>
                    <ResponsiveContainer width="100%" height={400}>
                        <LineChart data={memberGrowth}>
                            <CartesianGrid strokeDasharray="6" />
                            <XAxis dataKey="month"></XAxis>
                            <YAxis></YAxis>
                            <Tooltip></Tooltip>
                            <Line dataKey="members" type="monotone" stroke="#4b5563" />
                            <Legend></Legend>
                        </LineChart>

                    </ResponsiveContainer>
                </div>



                <div className="flex flex-col justify-center">
                    <h2 className="text-xl text-center underline underline-offset-4 font-semibold mb-4">Subscription Distribution by Plan</h2>

                    <ResponsiveContainer width="100%" height={400}>
                        <PieChart >
                            <Pie data={subs} dataKey="members" nameKey="plan" cx="50%" cy="50%" label>
                                {subs.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="flex flex-col justify-center">
                    <h2 className="text-xl text-center underline underline-offset-4 font-semibold mb-4">Monthly Revenue by Plan</h2>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={revenue}>
                            <CartesianGrid strokeDasharray="6" />
                            <XAxis dataKey="plan" />
                            <YAxis unit='$' />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="revenue" fill="#6b7280" ac />
                            <Legend></Legend>
                        </BarChart>
                    </ResponsiveContainer>
                </div>


                <div className="flex flex-col justify-center">
                    <h2 className="text-xl text-center underline underline-offset-4 font-semibold mb-4">Most Used Gym Features</h2>
                    <ResponsiveContainer width="100%" height={400}>
                        <FunnelChart>
                            <Tooltip />
                            <Funnel dataKey="usage" fill="#374151" data={feat} isAnimationActive>
                                <LabelList position="right" fill="#374151" stroke="none" dataKey="feature" />
                            </Funnel>

                        </FunnelChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </>

    );
};

export default ResultsChart;