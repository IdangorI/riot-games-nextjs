'use client'

import Navigation from "../components/layout/navigation.component";
import Play from "../components/ui/play.component";
import Header from "../components/ui/header.component";
import Image from "next/image";
import WeeklyActivity from "../components/layout/weekly_activity.component";
import YourStats from "../components/layout/your_stats.component";
import SeasonRank from "../components/layout/season_rank.component";

export default function Home() {
    const stats = [
        {name: "Mo", percentage: 90},
        {name: "Tu", percentage: 0},
        {name: "We", percentage: 30},
        {name: "Th", percentage: 0},
        {name: "Fr", percentage: 0},
        {name: "Sa", percentage: 50},
        {name: "Su", percentage: 80}
    ]

    return (
        <div className="flex bg-[url('/tft/bg-tft.png')] bg-cover bg-no-repeat font-sans bg-center">
            <Navigation activeId="tft" isOpen={false}/>
            <div className="flex h-screen w-screen justify-center items-center overflow-auto">
                <main className="flex flex-col justify-center items-start gap-16 w-screen h-screen max-w-7xl p-8">
                    <Header hours={112.5}>
                        <Image 
                            src="/tft/logo-tft.png"
                            alt="logo-tft"
                            width={450}
                            height={128}
                        />
                    </Header>
                    <Play color="#818CF87A"/>
                    <div className="grid grid-cols-3 w-full gap-8 min-h-min max-h-max">
                        <WeeklyActivity stats={stats}>
                            <Image 
                                src="/tft/avatar.png"
                                alt="avatar"
                                width={75}
                                height={75}
                            />
                        </WeeklyActivity>
                        <YourStats 
                            firstBlockData={{name: "Top 1", data: "9.7%"}}
                            secondBlockData={{name: "Top 4", data: "32.2%"}} 
                        />
                        <SeasonRank
                            rankData={{
                                rank: "Gold I",
                                points: "89 lp",
                                rankType: "Ranked Solo"
                            }}
                        >
                            <Image 
                                src="/ranks/gold-one.png"
                                alt="gold-one"
                                width={140}
                                height={140}
                            />
                        </SeasonRank>
                    </div>
                </main>
            </div>
        </div>
    );
}