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
        {name: "Mo", percentage: 30},
        {name: "Tu", percentage: 50},
        {name: "We", percentage: 10},
        {name: "Th", percentage: 0},
        {name: "Fr", percentage: 80},
        {name: "Sa", percentage: 100},
        {name: "Su", percentage: 70}
    ]

    const statsRecentMatches = [
        {gameIs: "win", percentage: 70, characterId: "robot"},
        {gameIs: "lose", percentage: 20, characterId: "elf"},
        {gameIs: "lose", percentage: 50, characterId: "groznyi"},
        {gameIs: "win", percentage: 70, characterId: "altyshka"},
        {gameIs: "win", percentage: 60, characterId: "peakme"},
        {gameIs: "lose", percentage: 30, characterId: "vi"},
        {gameIs: "win", percentage: 90, characterId: "altyshka"},
        {gameIs: "win", percentage: 80, characterId: "ne-znaiy"},
        {gameIs: "win", percentage: 50, characterId: "ne-znaiy"},
        {gameIs: "lose", percentage: 20, characterId: "groznyi"},
        {gameIs: "lose", percentage: 50, characterId: "ne-znaiy"},
        {gameIs: "win", percentage: 80, characterId: "dvorf"},
        {gameIs: "win", percentage: 60, characterId: "dvorf"},
        {gameIs: "lose", percentage: 50, characterId: "dvorf"},
        {gameIs: "win", percentage: 70, characterId: "robot"}
    ]

    const statsRoleRate = [
        {
            role: "top", 
            played: {
                percentage: 84
            },
            winRate: {
                percentage: 63.6
            }
        },
        {
            role: "jungle", 
            played: {
                percentage: 27
            },
            winRate: {
                percentage: 41.4
            }
        },
        {
            role: "mid", 
            played: {
                percentage: 44
            },
            winRate: {
                percentage: 53.9
            }
        },
        {
            role: "bot", 
            played: {
                percentage: 35
            },
            winRate: {
                percentage: 45.7
            }
        },
        {
            role: "support", 
            played: {
                percentage: 62
            },
            winRate: {
                percentage: 56.5
            }
        }
    ]

    return (
        <div className="flex bg-[url('/lol/bg-lol.png')] bg-cover bg-no-repeat font-sans">
            <Navigation activeId="lol" isOpen={false}/>
            <div className="flex w-screen h-screen justify-center items-center overflow-auto box-content">
                <main className="flex flex-col justify-center items-start gap-16 max-w-7xl p-8 mt-200">
                    <Header hours={507} isMostPlayed>
                        <Image 
                            src="/lol/logo.png"
                            alt="lol-logo"
                            width={450}
                            height={170}
                        />
                    </Header>
                    <Play color="#F871717A" />
                    <div className="grid grid-cols-3 w-full gap-8 min-h-min max-h-max">
                        <WeeklyActivity stats={statsWeekly} color="#FB923C">
                            <Image 
                                src="/lol/avatar.png"
                                alt="avatar"
                                width={75}
                                height={75}
                            />
                        </WeeklyActivity>
                        <YourStats 
                            firstBlockData={{name: "Win rate", data: "57%"}}
                            secondBlockData={{name: "KDA", data: "2.44"}} 
                        />
                        <div className="flex flex-col gap-4 h-full">
                            <h1 className="font-semibold text-xl uppercase">Favorite champions</h1>
                            <div className="flex gap-0.5 items-center h-full">
                                <Charapter name="Zed">
                                    <Image 
                                        src="/lol/champions/zed.png"
                                        alt="zed"
                                        width={150}
                                        height={200}
                                    />
                                </Charapter>
                                <Charapter name="Akali">
                                    <Image 
                                        src="/lol/champions/akali.png"
                                        alt="akali"
                                        width={150}
                                        height={200}
                                    />
                                </Charapter>
                                <Charapter name="Vi">
                                    <Image 
                                        src="/lol/champions/vi.png"
                                        alt="vi"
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
                        <RecentMatches gameId="lol" stats={statsRecentMatches}/>
                        <RoleRate gameId="lol" stats={statsRoleRate} />
                    </div>
                    <div className="flex w-full justify-between pb-24">
                        <SeasonRank
                            rankData={{
                                rank: "Gold II",
                                points: "54 lp",
                                rankType: "Ranked Game"
                            }}
                        >
                            <Image 
                                src="/ranks/gold-one.png"
                                alt="gold"
                                width={140}
                                height={140}
                            />
                        </SeasonRank>
                        <PerfomanceOvervie 
                            firstBlockData={{name: "Cs avg.", data: "~ 192"}}
                            secondBlockData={{name: "Cs accuracy", data: "89%"}} 
                        />
                        <TopPerfomance kda={5.26}>
                            <Image 
                                src="/lol/avatar.png"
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