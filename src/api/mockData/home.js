import { oppositeOrderMap } from "element-plus/es/components/table-v2/src/constants.mjs"

export default {
    getTableData: () => {
        return {
            code: 200,
            data: {
                tableData: [
                    {
                        name: "Java",
                        todayBuy: 100,
                        monthBuy: 200,
                        totalBuy: 800
                    },
                    {
                        name: "C++",
                        todayBuy: 1009,
                        monthBuy: 2900,
                        totalBuy: 3400
                    },
                    {
                        name: "Python",
                        todayBuy: 1050,
                        monthBuy: 2060,
                        totalBuy: 4800
                    },
                    {
                        name: "Go",
                        todayBuy: 2100,
                        monthBuy: 4200,
                        totalBuy: 2800
                    },
                    {
                        name: "Vue",
                        todayBuy: 1200,
                        monthBuy: 1200,
                        totalBuy: 8020
                    },
                    {
                        name: "Spring",
                        todayBuy: 100,
                        monthBuy: 2100,
                        totalBuy: 3800
                    },
                ]
            }
        }
    },
    getCountData: () => {
        return {
            code: 200,
            data: [
                {
                name: "今日支付账单",
                value: 1234,
                icon: "SuccessFilled",
                color: "#2ec7c9"
                },
                {
                name: "今日收藏订单",
                value: 210,
                icon: "StarFilled",
                color: "#ffb980"
                },
                {
                name: "今日未支付账单",
                value: 1234,
                icon: "GoodsFilled",
                color: "#5ab1ef"
                },
                {
                name: "本月支付账单",
                value: 1234,
                icon: "SuccessFilled",
                color: "#2ec7c9"
                },
                {
                name: "本月收藏订单",
                value: 210,
                icon: "StarFilled",
                color: "#ffb980"
                },
                {
                name: "本月未支付账单",
                value: 1234,
                icon: "GoodsFilled",
                color: "#5ab1ef"
                }
            ]
        }
    },
    getEchartsData: () => {
        return {
            code: 200,
            data: {
                orderData: {
                    date: [
                    "2019-10-01",
                    "2019-10-02",
                    "2019-10-03",
                    "2019-10-04",
                    "2019-10-05",
                    "2019-10-06",
                    "2019-10-07",
                    ],
                    data: [
                        {
                            苹果: 3830,
                            小米: 1420,
                            华为: 4965,
                            oppo: 3330,
                            vivo: 2820,
                            一加: 4750
                        },
                        {
                            苹果: 3560,
                            小米: 2100,
                            华为: 3200,
                            oppo: 4210,
                            vivo: 1280,
                            一加: 1620
                        },
                        {
                            苹果: 1830,
                            小米: 4620,
                            华为: 4265,
                            oppo: 4330,
                            vivo: 4120,
                            一加: 4750
                        },
                        {
                            苹果: 2634,
                            小米: 1458,
                            华为: 4155,
                            oppo: 2847,
                            vivo: 2551,
                            一加: 1733
                        },
                        {
                            苹果: 3622,
                            小米: 3990,
                            华为: 2860,
                            oppo: 3870,
                            vivo: 1852,
                            一加: 1712
                        },
                        {
                            苹果: 2004,
                            小米: 1864,
                            华为: 1395,
                            oppo: 1315,
                            vivo: 4051,
                            一加: 2293
                        },
                        {
                            苹果: 1004,
                            小米: 2864,
                            华为: 3395,
                            oppo: 4315,
                            vivo: 4051,
                            一加: 5293
                        },
                    ] 
                    },
                videoData: [
                    { name: "小米", value: 2999 },
                    { name: "苹果", value: 5999 },
                    { name: "vivo", value: 1500 },
                    { name: "oppo", value: 1999 },
                    { name: "魅族", value: 2200 },
                    { name: "三星", value: 4500 },
                ],
                userData: [
                    { date: "周一", new: 5, active: 200 },
                    { date: "周二", new: 10, active: 500 },
                    { date: "周三", new: 12, active: 550 },
                    { date: "周四", new: 60, active: 800 },
                    { date: "周五", new: 65, active: 550 },
                    { date: "周六", new: 53, active: 770 },
                    { date: "周日", new: 33, active: 170 },
                ]  
            }
        }
    }
}

// 这里的数据是纯静态模拟，用于在没有后端接口时展示页面效果