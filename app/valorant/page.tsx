'use client'

import Navigation from "../components/layout/navigation.component";
import Header from "../components/ui/header.component";
import Image from "next/image";
import Play from "../components/ui/play.component"
import WeeklyActivity from "../components/layout/weekly_activity.component";
import YourStats from "../components/layout/your_stats.component";
import Charapter from "../components/ui/character.component";
import ShowMore from "../components/ui/show_more.component";
import RecentMatches from "../components/layout/recent_matches.component";
import RoleRate from "../components/layout/role_rate.component";
import SeasonRank from "../components/layout/season_rank.component";
import PerfomanceOvervie from "../components/layout/perfomance_overvie.component";
import TopPerfomance from "../components/layout/top_perfomance.component";

export default function Home() {
    const statsWeekly = [
        {name: "Mo", percentage: 50},
        {name: "Tu", percentage: 20},
        {name: "We", percentage: 60},
        {name: "Th", percentage: 0},
        {name: "Fr", percentage: 70},
        {name: "Sa", percentage: 90},
        {name: "Su", percentage: 50}
    ]

    const statsRecentMatches = [
        {gameIs: "win", percentage: 90, characterId: "cine-volosi"},
        {gameIs: "lose", percentage: 40, characterId: "chel-s-furackoi"},
        {gameIs: "win", percentage: 70, characterId: "chei-to-batya"},
        {gameIs: "win", percentage: 50, characterId: "yakudza"},
        {gameIs: "win", percentage: 90, characterId: "chel-s-ochkami"},
        {gameIs: "win", percentage: 100, characterId: "groznaiya-zhensina"},
        {gameIs: "lose", percentage: 40, characterId: "belya-devochka"},
        {gameIs: "lose", percentage: 20, characterId: "yakudza"},
        {gameIs: "win", percentage: 50, characterId: "chel-s-ochkami"},
        {gameIs: "lose", percentage: 80, characterId: "groznaiya-zhensina"},
        {gameIs: "lose", percentage: 40, characterId: "groznaiya-zhensina"},
        {gameIs: "win", percentage: 80, characterId: "groznaiya-zhensina"},
        {gameIs: "lose", percentage: 30, characterId: "chei-to-batya"},
        {gameIs: "lose", percentage: 35, characterId: "chel-s-ochkami"},
        {gameIs: "win", percentage: 50, characterId: "cine-volosi"}
    ]

    const statsRoleRate = [
        {
            role: "controller", 
            played: {
                percentage: 75
            },
            winRate: {
                percentage: 78.2
            }
        },
        {
            role: "sentinel", 
            played: {
                percentage: 9
            },
            winRate: {
                percentage: 92
            }
        },
        {
            role: "initiator", 
            played: {
                percentage: 50
            },
            winRate: {
                percentage: 53.9
            }
        },
        {
            role: "duealist", 
            played: {
                percentage: 67
            },
            winRate: {
                percentage: 35.7
            }
        }
    ]

    return (
        <div className="flex bg-[url('/valorant/bg-valorant.png')] bg-cover font-sans">
            <Navigation activeId="vl" isOpen={false}/>
            <div className="flex w-screen h-screen justify-center items-center overflow-auto box-content">
                <main className="flex flex-col justify-center items-start gap-16 max-w-7xl p-8 mt-200">
                    <Header hours={507}>
                        <Image 
                            src="/valorant/logo.png"
                            alt="valorant-logo"
                            width={500}
                            height={150}
                        />
                    </Header>
                    <Play color="#FB923C7A" />
                    <div className="grid grid-cols-3 w-full gap-8 min-h-min max-h-max">
                        <WeeklyActivity stats={statsWeekly} color="#FB923C">
                            <Image 
                                src="/valorant/avatar.png"
                                alt="avatar"
                                width={75}
                                height={75}
                            />
                        </WeeklyActivity>
                        <YourStats 
                            firstBlockData={{name: "Win rate", data: "54%"}}
                            secondBlockData={{name: "KDA", data: "3.24"}} 
                        />
                        <div className="flex flex-col gap-4 h-full">
                            <h1 className="font-semibold text-xl uppercase">Favorite agents</h1>
                            <div className="flex gap-0.5 items-center h-full">
                                <Charapter name="Reyna">
                                    <Image 
                                        src="/valorant/agents/reyna.png"
                                        alt="reyna"
                                        width={150}
                                        height={200}
                                    />
                                </Charapter>
                                <Charapter name="Jett">
                                    <Image 
                                        src="/valorant/agents/jett.png"
                                        alt="jett"
                                        width={150}
                                        height={200}
                                    />
                                </Charapter>
                                <Charapter name="Gekko">
                                    <Image 
                                        src="/valorant/agents/gekko.png"
                                        alt="gekko"
                                        width={150}
                                        height={200}
                                    />
                                </Charapter>
                            </div>
                        </div>
                    </div>
                    <div className="flex w-full justify-center items-center">
                        <ShowMore/>
                    </div>
                    <div className="flex w-full justify-between">
                        <RecentMatches gameId="valorant" stats={statsRecentMatches}/>
                        <RoleRate gameId="valorant" stats={statsRoleRate} />
                    </div>
                    <div className="flex w-full justify-between pb-24">
                        <SeasonRank
                            rankData={{
                                rank: "Silver III",
                                rankType: "Ranked Game"
                            }}
                        >
                            <Image 
                                src="/ranks/silver-three.png"
                                alt="silver-three"
                                width={140}
                                height={140}
                            />
                        </SeasonRank>
                        <PerfomanceOvervie 
                            firstBlockData={{name: "Dmg per match", data: "4.2"}}
                            secondBlockData={{name: "Hs percentage", data: "62%"}} 
                        />
                        <TopPerfomance kda={7.15}>
                            <Image 
                                src="/valorant/avatar.png"
                                alt="avatar"
                                width={120}
                                height={120}
                            />
                        </TopPerfomance>
                    </div>
                </main>
            </div>
        </div>
    );
}