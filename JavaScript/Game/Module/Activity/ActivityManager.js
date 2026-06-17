"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityManager = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    GolemHackingController_1 = require("../ActivityGamePlay/GolemHacking/GolemHackingController"),
    BossPilingController_1 = require("../BossPiling/BossPilingController"),
    DreamLinkController_1 = require("../DreamLink/DreamLinkController"),
    FloroRanchController_1 = require("../FloroBranch/FloroRanchController"),
    FragmentMemoryActivityController_1 = require("../FragmentMemory/FragmentMemoryActivityController"),
    HonamiStoryController_1 = require("../HonamiStory/HonamiStoryController"),
    InfrastructureController_1 = require("../Infrastructure/InfrastructureController"),
    KurotatoActivityController_1 = require("../Kurotato/KurotatoActivityController"),
    ActivityPermanentRogueController_1 = require("../PermanentRogue/ActivityPermanentRogueController"),
    PhantomArenaController_1 = require("../PhantomArena/PhantomArenaController"),
    PhantomArenaGuideController_1 = require("../PhantomArena/PhantomArenaGuideController"),
    RacingBetsController_1 = require("../RacingBets/RacingBetsController"),
    SheriffController_1 = require("../Sheriff/SheriffController"),
    SurvivorsActivityController_1 = require("../SurvivorsRogue/Activity/SurvivorsActivityController"),
    TowerDefenceController_1 = require("../TowerDefence/TowerDefenceController"),
    VillageInfrController_1 = require("../VillageInfr/VillageInfrController"),
    WeeklyRogueController_1 = require("../WeeklyRogue/WeeklyRogueController"),
    ActivityLinkageController_1 = require("./ActivityContent/ActivityLinkPage/ActivityLinkageController"),
    AdvanceNoticeController_1 = require("./ActivityContent/AdvanceNotice/AdvanceNoticeController"),
    AnniversaryActivityController_1 = require("./ActivityContent/Anniversary/AnniversaryActivityController"),
    ArtemisActivityController_1 = require("./ActivityContent/Artemis/ArtemisActivityController"),
    AvignonController_1 = require("./ActivityContent/Avignon/Controller/AvignonController"),
    BabelTowerController_1 = require("./ActivityContent/BabelTower/BabelTowerController"),
    ActivityBeginnerBookController_1 = require("./ActivityContent/BeginnerBook/ActivityBeginnerBookController"),
    BeginnerCarnivalController_1 = require("./ActivityContent/BeginnerCarnival/BeginnerCarnivalController"),
    ActivityBlackCoastController_1 = require("./ActivityContent/BlackCoast/ActivityBlackCoastController"),
    BossRushController_1 = require("./ActivityContent/BossRush/BossRushController"),
    CiacconaActivityController_1 = require("./ActivityContent/Ciaccona/CiacconaActivityController"),
    ActivityCollectionController_1 = require("./ActivityContent/Collection/ActivityCollectionController"),
    CommonH5Controller_1 = require("./ActivityContent/CommonH5/CommonH5Controller"),
    CoopActivityController_1 = require("./ActivityContent/Coop/CoopActivityController"),
    ActivityCorniceMeetingController_1 = require("./ActivityContent/CorniceMeeting/ActivityCorniceMeetingController"),
    CumulativeShopController_1 = require("./ActivityContent/CumulativeShop/CumulativeShopController"),
    CyberPunkController_1 = require("./ActivityContent/CyberPunk/CyberPunkController"),
    ActivityDailyAdventureController_1 = require("./ActivityContent/DailyAdventure/ActivityDailyAdventureController"),
    DangoAbyssActivityController_1 = require("./ActivityContent/DangoAbyss/DangoAbyssActivityController"),
    ActivityDangoMonopolyController_1 = require("./ActivityContent/DangoMonopoly/ActivityDangoMonopolyController"),
    ActivityDirectTrainController_1 = require("./ActivityContent/DirectTrain/ActivityDirectTrainController"),
    DirectTrainActivityController_1 = require(
        "./ActivityContent/DirectTrain/MainActivity/DirectTrainActivityController"),
    ActivityDoubleRewardController_1 = require("./ActivityContent/DoubleReward/ActivityDoubleRewardController"),
    DropCatchActivityController_1 = require("./ActivityContent/DropCatch/DropCatchActivityController"),
    ActivityEncircleController_1 = require("./ActivityContent/Encircle/ActivityEncircleController"),
    FarmGoldController_1 = require("./ActivityContent/FarmGold/FarmGoldController"),
    ActivityFeiXuePreheatController_1 = require("./ActivityContent/FeiXue/ActivityFeiXuePreheatController"),
    FightPhotoController_1 = require("./ActivityContent/FightPhoto/FightPhotoController"),
    ActivityFishingController_1 = require("./ActivityContent/Fishing/Activity/ActivityFishingController"),
    ActivityFlagChallengeController_1 = require("./ActivityContent/FlagChallenge/ActivityFlagChallengeController"),
    ActivityFunPlayController_1 = require("./ActivityContent/FunPlay/ActivityFunPlayController"),
    ActivityInviteNewbieController_1 = require(
        "./ActivityContent/InviteNewbie/Controller/ActivityInviteNewbieController"),
    LifePointDrawActivityController_1 = require("./ActivityContent/LifePoint/LifePointDrawActivityController"),
    LineCrossActivityController_1 = require("./ActivityContent/LineCross/LineCrossActivityController"),
    LinkageRewardActivityController_1 = require("./ActivityContent/LinkageReward/LinkageRewardActivityController"),
    ActivityLongShanController_1 = require("./ActivityContent/LongShan/ActivityLongShanController"),
    ActivityLoopTowerController_1 = require("./ActivityContent/LoopTower/ActivityLoopTowerController"),
    ActivityLordGymController_1 = require("./ActivityContent/LordGym/ActivityLordGymController"),
    ActivityMapExploreController_1 = require("./ActivityContent/MapExplore/ActivityMapExploreController"),
    ActivityMapTravelController_1 = require("./ActivityContent/MapTravel/ActivityMapTravelController"),
    ActivityMoonChasingController_1 = require("./ActivityContent/MoonChasing/Activity/ActivityMoonChasingController"),
    MoonSignInController_1 = require("./ActivityContent/MoonSignIn/MoonSignInController"),
    ActivityMoraleController_1 = require("./ActivityContent/Morale/ActivityMoraleController"),
    ActivityMotoDevelopController_1 = require("./ActivityContent/MotoDevelop/ActivityMotoDevelopController"),
    ActivityMotorLinkageController_1 = require("./ActivityContent/MotoLinkage/ActivityMotorLinkageController"),
    MotorDecalLinkController_1 = require("./ActivityContent/MotorDecalLink/MotorDecalLinkController"),
    MotorFightController_1 = require("./ActivityContent/MotorFight/MotorFightController"),
    MotorParkourController_1 = require("./ActivityContent/MotorParkour/MotorParkourController"),
    ActivityMowingController_1 = require("./ActivityContent/Mowing/ActivityMowingController"),
    ActivityMowingRiskController_1 = require("./ActivityContent/MowingRisk/Controller/ActivityMowingRiskController"),
    MowingTowerController_1 = require("./ActivityContent/MowingTower/MowingTowerController"),
    MultiMotorController_1 = require("./ActivityContent/MultiMotor/MultiMotorController"),
    ActivityNewbieCourseV2Controller_1 = require("./ActivityContent/NewbieCourseV2/ActivityNewbieCourseV2Controller"),
    NewbieMainController_1 = require("./ActivityContent/NewbieMain/NewbieMainController"),
    ActivityNewcomerJourneyController_1 = require(
    "./ActivityContent/NewcomerJourney/ActivityNewcomerJourneyController"),
    ActivityNewPlayerSupportController_1 = require(
        "./ActivityContent/NewPlayerSupport/ActivityNewPlayerSupportController"),
    ActivityNewPlayerSupportActivityV2Controller_1 = require(
        "./ActivityContent/NewPlayerSupportActivityV2/ActivityNewPlayerSupportActivityV2Controller"),
    ActivityNoviceJourneyController_1 = require("./ActivityContent/NoviceJourney/ActivityNoviceJourneyController"),
    ActivityPhantomCollectController_1 = require("./ActivityContent/PhantomCollect/ActivityPhantomCollectController"),
    PinballController_1 = require("./ActivityContent/Pinball/PinballController"),
    ActivityPreWarmController_1 = require("./ActivityContent/PreWarm/ActivityPreWarmController"),
    ActivityPrizeDrawingController_1 = require("./ActivityContent/PrizeDrawing/ActivityPrizeDrawingController"),
    ActivityRealmBetweenController_1 = require("./ActivityContent/RealmBetween/ActivityRealmBetweenController"),
    ActivityRegressController_1 = require("./ActivityContent/Regress/ActivityRegressController"),
    RhythmShipController_1 = require("./ActivityContent/RhythmShip/RhythmShipController"),
    ActivityRoadBookController_1 = require("./ActivityContent/RoadBook/ActivityRoadBookController"),
    RoleGiftController_1 = require("./ActivityContent/RoleGift/RoleGiftController"),
    ActivityRoleGiveController_1 = require("./ActivityContent/RoleGive/ActivityRoleGiveController"),
    ActivityRoleGuideController_1 = require("./ActivityContent/RoleGuide/ActivityRoleGuideController"),
    ActivityRoleSkinRewardController_1 = require("./ActivityContent/RoleSkinReward/ActivityRoleSkinRewardController"),
    RoleSkinTrialController_1 = require("./ActivityContent/RoleSkinTrail/RoleSkinTrialController"),
    ActivityRoleTrialController_1 = require("./ActivityContent/RoleTrial/ActivityRoleTrialController"),
    ActivityRogueController_1 = require("./ActivityContent/RougeActivity/ActivityRogueController"),
    ActivityRunController_1 = require("./ActivityContent/Run/ActivityRunController"),
    ActivityScratchTicketController_1 = require("./ActivityContent/ScratchTicket/ActivityScratchTicketController"),
    ActivitySevenDaySignController_1 = require("./ActivityContent/SevenDaySign/ActivitySevenDaySignController"),
    ActivityShipTowerController_1 = require("./ActivityContent/ShipTower/ActivityShipTowerController"),
    ActivitySoarController_1 = require("./ActivityContent/Soar/ActivitySoarController"),
    ActivitySolarSpeedController_1 = require("./ActivityContent/SolarisSpeed/Controller/ActivitySolarSpeedController"),
    ActivitySpring25Controller_1 = require("./ActivityContent/Spring25/Controller/ActivitySpring25Controller"),
    SpringManorController_1 = require("./ActivityContent/SpringManor/SpringManorController"),
    ActivityTetrisController_1 = require("./ActivityContent/Tetris/Activity/ActivityTetrisController"),
    ActivityTimePointRewardController_1 = require(
    "./ActivityContent/TimePointReward/ActivityTimePointRewardController"),
    TotalTopUpController_1 = require("./ActivityContent/TotalTopUp/TotalTopUpController"),
    ActivityTowerGuideController_1 = require("./ActivityContent/TowerGuide/ActivityTowerGuideController"),
    ActivityTrapDefenseController_1 = require("./ActivityContent/TrapDefense/ActivityTrapDefenseController"),
    ActivityTurntableController_1 = require("./ActivityContent/Turntable/ActivityTurntableController"),
    ActivityUniversalController_1 = require("./ActivityContent/UniversalActivity/ActivityUniversalController"),
    ActivityVersionPreheatController_1 = require(
        "./ActivityContent/VersionPreheat/Controller/ActivityVersionPreheatController"),
    WheelTowerController_1 = require("./ActivityContent/WheelTower/WheelTowerController"),
    WuWuLogisticsActivityController_1 = require("./ActivityContent/WuWuLogistics/WuWuLogisticsActivityController"),
    ActivityControllerHolder_1 = require("./ActivityControllerHolder");
class ActivityManager {
    constructor() {}
    static Init() {
        this.G4e();
        for (const o in Protocol_1.Aki.Protocol.uks) {
            var t = Number(o);
            isNaN(t) || (t = this.N4e.get(t)) || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Activity", 27, "没有注册活动类型",
                ["type", t])
        }
        this.O4e()
    }
    static G4e() {
        this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_Parkour, new ActivityRunController_1.ActivityRunController),
            this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_GatherActivity, new ActivityCollectionController_1
                .ActivityCollectionController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_Sign,
                new ActivitySevenDaySignController_1.ActivitySevenDaySignController), this.N4e.set(Protocol_1.Aki
                .Protocol.uks.Proto_NewBieCourse, new ActivityNoviceJourneyController_1
                .ActivityNoviceJourneyController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_NewbieCourseV2,
                new ActivityNewbieCourseV2Controller_1.ActivityNewbieCourseV2Controller), this.N4e.set(Protocol_1
                .Aki.Protocol.uks.Proto_PureUIActivity, new ActivityUniversalController_1
                .ActivityUniversalController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_TowerGuide,
                new ActivityTowerGuideController_1.ActivityTowerGuideController), this.N4e.set(Protocol_1.Aki
                .Protocol.uks.Proto_WorldNewJourney, new ActivityBeginnerBookController_1
                .ActivityBeginnerBookController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_RougeActivity,
                new ActivityRogueController_1.ActivityRogueController), this.N4e.set(Protocol_1.Aki.Protocol.uks
                .Proto_RoleTrialActivity, new ActivityRoleTrialController_1.ActivityRoleTrialController), this.N4e
            .set(Protocol_1.Aki.Protocol.uks.Proto_Harvest, new ActivityMowingController_1
            .ActivityMowingController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_DoubleInstanceRewardActivity,
                new ActivityDoubleRewardController_1.ActivityDoubleRewardController), this.N4e.set(Protocol_1.Aki
                .Protocol.uks.Proto_NewRoleGuideActivity, new ActivityRoleGuideController_1
                .ActivityRoleGuideController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_PhantomCollect,
                new ActivityPhantomCollectController_1.ActivityPhantomCollectController), this.N4e.set(Protocol_1
                .Aki.Protocol.uks.Proto_DailyAdventureActivity, new ActivityDailyAdventureController_1
                .ActivityDailyAdventureController), this.N4e.set(Protocol_1.Aki.Protocol.uks
                .Proto_LongShanMainActivity, new ActivityLongShanController_1.ActivityLongShanController), this.N4e
            .set(Protocol_1.Aki.Protocol.uks.Proto_BossRushActivity, new BossRushController_1.BossRushController),
            this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_TurnTableActivity, new ActivityTurntableController_1
                .ActivityTurntableController), this.N4e.set(Protocol_1.Aki.Protocol.uks
                .Proto_TimePointRewardActivity, new ActivityTimePointRewardController_1
                .ActivityTimePointRewardController), this.N4e.set(Protocol_1.Aki.Protocol.uks
                .Proto_PhotoMemoryActivity, new FragmentMemoryActivityController_1.FragmentMemoryActivityController
                ), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_TowerDefenceActivity, new TowerDefenceController_1
                .TowerDefenseController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_TrackMoonActivity,
                new ActivityMoonChasingController_1.ActivityMoonChasingController), this.N4e.set(Protocol_1.Aki
                .Protocol.uks.Proto_TowerGuideNew, new ActivityLoopTowerController_1.ActivityLoopTowerController);
        var t = new ActivityShipTowerController_1.ActivityShipTowerController,
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_SlashAndTowerLevelPlay, t),
                ActivityControllerHolder_1.ActivityControllerHolder.ActivityShipTowerController = t, this.N4e.set(
                    Protocol_1.Aki.Protocol.uks.Proto_DangoMonopoly, new ActivityDangoMonopolyController_1
                    .ActivityDangoMonopolyController), this.N4e.set(Protocol_1.Aki.Protocol.uks
                    .Proto_MoraleActivity, new ActivityMoraleController_1.ActivityMoraleController), this.N4e.set(
                    Protocol_1.Aki.Protocol.uks.Proto_Explore, new ActivityMapExploreController_1
                    .ActivityMapExploreController), new ActivityRegressController_1.ActivityRegressController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_RegressActivity, t), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivityRegressController = t, this.N4e.set(Protocol_1.Aki.Protocol.uks
                    .Proto_TrackMoonPhase, new ActivityRoleGiveController_1.ActivityRoleGiveController), this.N4e
                .set(Protocol_1.Aki.Protocol.uks.Proto_CorniceMeeting, new ActivityCorniceMeetingController_1
                    .ActivityCorniceMeetingController), new ActivityMowingRiskController_1
                .ActivityMowingRiskController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_RiskHarvest, t), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivityMowingRiskController = t, this.N4e.set(Protocol_1.Aki.Protocol.uks
                    .Proto_BlackCoastTheme, new ActivityBlackCoastController_1.ActivityBlackCoastController), this
                .N4e.set(Protocol_1.Aki.Protocol.uks.Proto_RogueWhiteCat, new DreamLinkController_1
                    .DreamLinkController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_ArtemisActivity,
                    new ArtemisActivityController_1.ArtemisActivityController), this.N4e.set(Protocol_1.Aki.Protocol
                    .uks.Proto_DropCatchActivity, new DropCatchActivityController_1.DropCatchActivityController),
                this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_ScratchCard, new ActivityScratchTicketController_1
                    .ActivityScratchTicketController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_PreheatSign,
                    new ActivityVersionPreheatController_1.ActivityVersionPreheatController), this.N4e.set(
                    Protocol_1.Aki.Protocol.uks.Proto_MowTower, new MowingTowerController_1.MowingTowerController),
                this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_ThroughTrain, new ActivityDirectTrainController_1
                    .ActivityDirectTrainController), this.N4e.set(Protocol_1.Aki.Protocol.uks
                    .Proto_MapTravelActivity, new ActivityMapTravelController_1.ActivityMapTravelController), this
                .N4e.set(Protocol_1.Aki.Protocol.uks.Proto_FarmGold, new FarmGoldController_1.FarmGoldController),
                this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_SprintSign, new ActivitySpring25Controller_1
                    .ActivitySpring25Controller), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_NewLordGym,
                    new ActivityLordGymController_1.ActivityLordGymController), this.N4e.set(Protocol_1.Aki.Protocol
                    .uks.Proto_RoleSkinTrialActivity, new RoleSkinTrialController_1.RoleSkinTrialController), this
                .N4e.set(Protocol_1.Aki.Protocol.uks.Proto_RogueWeekly, new WeeklyRogueController_1
                    .WeeklyRogueController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_FishingActivity,
                    new ActivityFishingController_1.ActivityFishingController), new ActivitySolarSpeedController_1
                .ActivitySolarSpeedController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_TeamParkOurActivity, t), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivitySolarSpeedController = t, this.N4e.set(Protocol_1.Aki.Protocol.uks
                    .Proto_BabelTower, new BabelTowerController_1.BabelTowerController), this.N4e.set(Protocol_1.Aki
                    .Protocol.uks.Proto_BetHorses, new RacingBetsController_1.RacingBetsController), this.N4e.set(
                    Protocol_1.Aki.Protocol.uks.Proto_FloroRanchActivity, new FloroRanchController_1
                    .FloroRanchController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_RogueRes,
                    new ActivityPermanentRogueController_1.ActivityPermanentRogueController), this.N4e.set(
                    Protocol_1.Aki.Protocol.uks.Proto_NewbieCarnival, new BeginnerCarnivalController_1
                    .BeginnerCarnivalController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_SkinRewardActivity,
                    new ActivityRoleSkinRewardController_1.ActivityRoleSkinRewardController),
                new AnniversaryActivityController_1.AnniversaryActivityController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_AnniversaryTheme,
                    new AnniversaryActivityController_1.AnniversaryActivityController), ActivityControllerHolder_1
                .ActivityControllerHolder.AnniversaryActivityController = t, new DangoAbyssActivityController_1
                .DangoAbyssActivityController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_Abyss, t), ActivityControllerHolder_1
                .ActivityControllerHolder.DangoAbyssActivityController = t, this.N4e.set(Protocol_1.Aki.Protocol.uks
                    .Proto_Avignon, new AvignonController_1.AvignonController), this.N4e.set(Protocol_1.Aki.Protocol
                    .uks.Proto_CiacconaActivity, new CiacconaActivityController_1.CiacconaActivityController),
                new ActivityInviteNewbieController_1.ActivityInviteNewbieController),
            o = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_H5CircumFluence, t), this.N4e.set(Protocol_1.Aki
                    .Protocol.uks.Proto_ActivityLinkage, new ActivityLinkageController_1.ActivityLinkageController),
                this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_LinkageCheckIn, new LinkageRewardActivityController_1
                    .LinkageRewardActivityController), this.N4e.set(Protocol_1.Aki.Protocol.uks
                    .Proto_ConsumptiveActivity, new CumulativeShopController_1.CumulativeShopController),
                new PhantomArenaController_1.PhantomArenaController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_PhantomBattle, o), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivityInviteNewbieController = t, new HonamiStoryController_1
                .HonamiStoryController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_HonamiStory, t), ActivityControllerHolder_1
                .ActivityControllerHolder.HonamiStoryController = t, new LifePointDrawActivityController_1
                .LifePointDrawActivityController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.iAu, t), ActivityControllerHolder_1
                .ActivityControllerHolder.LifePointDrawActivityController = t, new ActivityTrapDefenseController_1
                .ActivityTrapDefenseController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_TrapDefense, t), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivityTrapDefenseController = t, new ActivityFunPlayController_1
                .ActivityFunPlayController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_FunPlay, t), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivityFunPlayController = t, new ActivitySoarController_1
                .ActivitySoarController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_JinzhouFlyActivity, t),
                new LineCrossActivityController_1.LineCrossActivityController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_LineCross, t), ActivityControllerHolder_1
                .ActivityControllerHolder.LineCrossActivityController = t, new SurvivorsActivityController_1
                .SurvivorsActivityController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_Survivors, t), new MoonSignInController_1
                .MoonSignInController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_MoonPhase, t), new FightPhotoController_1
                .FightPhotoController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_PhotoFight, t), ActivityControllerHolder_1
                .ActivityControllerHolder.FightPhotoController = t, new ActivityEncircleController_1
                .ActivityEncircleController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_Encircle, t), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivityEncircleController = t, new ActivityPrizeDrawingController_1
                .ActivityPrizeDrawingController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_WuWuKuji, t), ActivityControllerHolder_1
                .ActivityControllerHolder.PrizeDrawingController = t, new InfrastructureController_1
                .InfrastructureController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_InfrTheme, t), ActivityControllerHolder_1
                .ActivityControllerHolder.InfrastructureController = t, new VillageInfrController_1
                .VillageInfrController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_InfrThemeV2, t), ActivityControllerHolder_1
                .ActivityControllerHolder.VillageInfrController = t, new ActivityPreWarmController_1
                .ActivityPreWarmController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_PreHeatTaskActivity, t), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivityPreWarmController = t, new CoopActivityController_1
                .CoopActivityController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_CoopActivity, t), ActivityControllerHolder_1
                .ActivityControllerHolder.CoopActivityController = t, new AdvanceNoticeController_1
                .AdvanceNoticeController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_AdvanceNoticeActivity, t),
                ActivityControllerHolder_1.ActivityControllerHolder.AdvanceNoticeController = t,
                new ActivityMotorLinkageController_1.ActivityMotorLinkageController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_MotorcycleIpLink, t), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivityMotorLinkageController = t, this.N4e.set(Protocol_1.Aki.Protocol
                    .uks.Proto_PhantomBattleRecord, o), this.N4e.set(Protocol_1.Aki.Protocol.uks
                    .Proto_DropCatchActivity, new DropCatchActivityController_1.DropCatchActivityController), this
                .N4e.set(Protocol_1.Aki.Protocol.uks.Proto_RoadBookActivity, new ActivityRoadBookController_1
                    .ActivityRoadBookController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_RealmBetween,
                    new ActivityRealmBetweenController_1.ActivityRealmBetweenController), this.N4e.set(Protocol_1
                    .Aki.Protocol.uks.Proto_PhantomBattleRecordGuide, new PhantomArenaGuideController_1
                    .PhantomArenaGuideController), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_TetrisActivity,
                    new ActivityTetrisController_1.ActivityTetrisController), new CyberPunkController_1
                .CyberPunkController),
            o = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_EdgeRunnerActivity, t), ActivityControllerHolder_1
                .ActivityControllerHolder.CyberPunkController = t, ActivityControllerHolder_1
                .ActivityControllerHolder.WheelTowerController = new WheelTowerController_1.WheelTowerController,
                this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_NewTowerClimbing, ActivityControllerHolder_1
                    .ActivityControllerHolder.WheelTowerController), new MotorParkourController_1
                .MotorParkourController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_MotorParkourActivity, o), ActivityControllerHolder_1
                .ActivityControllerHolder.MotorParkourController = o, new CommonH5Controller_1.CommonH5Controller),
            o = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_H5View, t), ActivityControllerHolder_1
                .ActivityControllerHolder.CommonH5Controller = t, new SpringManorController_1.SpringManorController
                ),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_SpringFestivalActivity, o),
                ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController = o,
                new ActivityNewPlayerSupportController_1.ActivityNewPlayerSupportController),
            o = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_NewPlayerSupportActivity, t),
                ActivityControllerHolder_1.ActivityControllerHolder.ActivityNewPlayerSupportController = t, this.N4e
                .set(Protocol_1.Aki.Protocol.uks.Proto_NewPlayerSupportActivityV2,
                    new ActivityNewPlayerSupportActivityV2Controller_1.ActivityNewPlayerSupportActivityV2Controller
                    ), new MotorFightController_1.MotorFightController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_MotorFight, o), ActivityControllerHolder_1
                .ActivityControllerHolder.MotorFightController = o, new TotalTopUpController_1.TotalTopUpController
                ),
            o = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_TotalTopUp, t), ActivityControllerHolder_1
                .ActivityControllerHolder.TotalTopUpController = t, new MotorDecalLinkController_1
                .MotorDecalLinkController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_MotorDecalActivity, o), ActivityControllerHolder_1
                .ActivityControllerHolder.MotorDecalLinkController = o, new ActivityFlagChallengeController_1
                .ActivityFlagChallengeController),
            o = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_FlagChallenge, t),
                new ActivityMotoDevelopController_1.ActivityMotorDevelopController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_MotorDevelop, o), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivityMotorDevelopController = o, new ActivityFeiXuePreheatController_1
                .ActivityFeiXuePreheatController),
            o = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_FeiXue, t), ActivityControllerHolder_1
                .ActivityControllerHolder.ActivityFeiXuePreheatController = t, new RhythmShipController_1
                .RhythmShipController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_Rhythm, o), ActivityControllerHolder_1
                .ActivityControllerHolder.RhythmShipController = o, new BossPilingController_1.BossPilingController
                ),
            o = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_BossPiling, t), ActivityControllerHolder_1
                .ActivityControllerHolder.BossPilingController = t, new GolemHackingController_1
                .GolemHackingController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_GolemCrackActivity, o), ActivityControllerHolder_1
                .ActivityControllerHolder.GolemHackingController = o, new WuWuLogisticsActivityController_1
                .WuWuLogisticsActivityController),
            o = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_WuWuWeekSign, t), ActivityControllerHolder_1
                .ActivityControllerHolder.WuWuLogisticsActivityController = t, this.N4e.set(Protocol_1.Aki.Protocol
                    .uks.Proto_ThroughTrainSummary, new DirectTrainActivityController_1
                    .DirectTrainActivityController), new RoleGiftController_1.RoleGiftController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_RoleGiftActivity, o), ActivityControllerHolder_1
                .ActivityControllerHolder.RoleGiftController = o, new PinballController_1.PinballController),
            o = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_PinballActivity, t), ActivityControllerHolder_1
                .ActivityControllerHolder.PinballController = t, new MultiMotorController_1.MultiMotorController),
            t = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_MotorParkour, o), ActivityControllerHolder_1
                .ActivityControllerHolder.MultiMotorController = o, new KurotatoActivityController_1
                .KurotatoActivityController),
            o = (this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_Kurotato, t), ActivityControllerHolder_1
                .ActivityControllerHolder.KurotatoActivityController = t, new SheriffController_1.SheriffController
                );
        this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_SheriffActivity, o), ActivityControllerHolder_1
            .ActivityControllerHolder.SheriffController = o, this.N4e.set(Protocol_1.Aki.Protocol.uks
                .Proto_NewbieAdventureV2, new ActivityNewcomerJourneyController_1.ActivityNewcomerJourneyController
                ), this.N4e.set(Protocol_1.Aki.Protocol.uks.Proto_NewbieMain, new NewbieMainController_1
                .NewbieMainController)
    }
    static O4e() {
        this.N4e.forEach((t, o) => {
            t.Init()
        })
    }
    static GetActivityController(t) {
        return this.N4e.get(t)
    }
    static Clear() {
        this.N4e.forEach((t, o) => {
            t.Clear()
        }), this.N4e.clear(), ActivityControllerHolder_1.ActivityControllerHolder.Clear()
    }
}(exports.ActivityManager = ActivityManager)
.N4e = new Map;
//# sourceMappingURL=ActivityManager.js.map
