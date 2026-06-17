"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiViewManager = void 0;
const CommonTouchUiEditView_1 = require("../InputSettings/TouchUiEdit/Common/CommonTouchUiEditView"),
    AnchorGameplayView_1 = require("../LevelGamePlay/AnchorGameplay/AnchorGameplayView"),
    BigStuffedDollView_1 = require("../LevelGamePlay/BigStuffedDoll/BigStuffedDollView"),
    CipherView_1 = require("../LevelGamePlay/Cipher/CipherView"),
    LevelGamePlayMotorPrepareCountDownView_1 = require(
        "../LevelGamePlay/CountDown/LevelGamePlayMotorPrepareCountDownView"),
    LevelGamePlayPrepareCountDownView_1 = require("../LevelGamePlay/CountDown/LevelGamePlayPrepareCountDownView"),
    DigitalScreenaView_1 = require("../LevelGamePlay/DigitalScreen/DigitalScreenaView"),
    DigitalScreenbView_1 = require("../LevelGamePlay/DigitalScreen/DigitalScreenbView"),
    DollGrabMachineView_1 = require("../LevelGamePlay/DollGrabMachine/DollGrabMachineView"),
    DollGrabShowcaseView_1 = require("../LevelGamePlay/DollGrabMachine/DollGrabShowcaseView"),
    DollGrabFloatCountDownView_1 = require("../LevelGamePlay/DollGrabMachine/View/DollGrabFloatCountDownView"),
    DollGrabMachineCountDownView_1 = require("../LevelGamePlay/DollGrabMachine/View/DollGrabMachineCountDownView"),
    DollGrabMachineEndView_1 = require("../LevelGamePlay/DollGrabMachine/View/DollGrabMachineEndView"),
    DollGrabMachineHelpInfoView_1 = require("../LevelGamePlay/DollGrabMachine/View/DollGrabMachineHelpInfoView"),
    DollGrabMachinePauseView_1 = require("../LevelGamePlay/DollGrabMachine/View/DollGrabMachinePauseView"),
    DollGrabMachineSeltView_1 = require("../LevelGamePlay/DollGrabMachine/View/DollGrabMachineSeltView"),
    FindSunSpiritView_1 = require("../LevelGamePlay/FindSunSprite/FindSunSpiritView"),
    FishingQtePauseView_1 = require("../LevelGamePlay/FishingQte/View/FishingQtePauseView"),
    FishingQteSuccessView_1 = require("../LevelGamePlay/FishingQte/View/FishingQteSuccessView"),
    FishingQteView_1 = require("../LevelGamePlay/FishingQte/View/FishingQteView"),
    GravityFlipView_1 = require("../LevelGamePlay/GravityFlip/GravityFlipView"),
    QteHourglassView_1 = require("../LevelGamePlay/Hourglass/QteHourglassView"),
    AstrologyItemInspectView_1 = require("../LevelGamePlay/ItemInspect/View/Astrology/AstrologyItemInspectView"),
    MazeTipsLoseView_1 = require("../LevelGamePlay/LevelPickControl/MazeTipsLoseView"),
    MazeTipsWinView_1 = require("../LevelGamePlay/LevelPickControl/MazeTipsWinView"),
    PickInteractionView_1 = require("../LevelGamePlay/LevelPickControl/PickInteractionView"),
    LifePointView_1 = require("../LevelGamePlay/LifePoint/LifePointView"),
    ProjectionPhotoView_1 = require("../LevelGamePlay/ProjectionPhotoGameplay/ProjectionPhotoView"),
    ProjectorPuzzleView_1 = require("../LevelGamePlay/ProjectorPuzzle/ProjectorPuzzleView"),
    RollBlockView_1 = require("../LevelGamePlay/RollBlock/View/RollBlockView"),
    CheckInteractionView_1 = require("../LevelGamePlay/SceneInspection/CheckInteractionView"),
    SeekTraceStartView_1 = require("../LevelGamePlay/SeekTrace/View/SeekTraceStartView"),
    SeekTraceView_1 = require("../LevelGamePlay/SeekTrace/View/SeekTraceView"),
    SignalDeviceChasingMoonView_1 = require("../LevelGamePlay/SignalDeviceControl/SignalDeviceChasingMoonView"),
    SignalDeviceGuideView_1 = require("../LevelGamePlay/SignalDeviceControl/SignalDeviceGuideView"),
    SignalDeviceView_1 = require("../LevelGamePlay/SignalDeviceControl/SignalDeviceView"),
    SplineConstrainedDragView_1 = require("../LevelGamePlay/SplineConstrainedDrag/View/SplineConstrainedDragView"),
    SundialControlView_1 = require("../LevelGamePlay/SundialControl/SundialControlView"),
    SunSpiritHintView_1 = require("../LevelGamePlay/SunSpirit/View/SunSpiritHintView"),
    SunSpiritLauncherHintView_1 = require("../LevelGamePlay/SunSpirit/View/SunSpiritLauncherHintView"),
    TimeTrackControlView_1 = require("../LevelGamePlay/TimeTrackControl/TimeTrackControlView"),
    TuningStandView_1 = require("../LevelGamePlay/TuningStand/TuningStandView"),
    TurntableControlView_1 = require("../LevelGamePlay/TurntableControl/TurntableControlView"),
    AchievementCompleteTipsView_1 = require("../Module/Achievement/Views/AchievementCompleteTipsView"),
    AchievementDetailView_1 = require("../Module/Achievement/Views/AchievementDetailView"),
    AchievementFinishView_1 = require("../Module/Achievement/Views/AchievementFinishView"),
    AchievementMainView_1 = require("../Module/Achievement/Views/AchievementMainView"),
    AchievementRewardItemView_1 = require("../Module/Achievement/Views/AchievementRewardItemView"),
    AcquireView_1 = require("../Module/Acquire/AcquireView"),
    AdvanceNoticeRootView_1 = require("../Module/Activity/ActivityContent/AdvanceNotice/AdvanceNoticeRootView"),
    ArtemisActivityCertificationView_1 = require(
        "../Module/Activity/ActivityContent/Artemis/ArtemisActivityCertificationView"),
    ArtemisActivityRoleChatView_1 = require("../Module/Activity/ActivityContent/Artemis/ArtemisActivityRoleChatView"),
    ArtemisQteView_1 = require("../Module/Activity/ActivityContent/Artemis/Qte/ArtemisQteView"),
    AvignonMainView_1 = require("../Module/Activity/ActivityContent/Avignon/View/AvignonMainView"),
    AvignonStageTaskView_1 = require("../Module/Activity/ActivityContent/Avignon/View/AvignonStageTaskView"),
    AvignonUnlockTipView_1 = require("../Module/Activity/ActivityContent/Avignon/View/AvignonUnlockTipView"),
    BabelTowerBuffSelectView_1 = require("../Module/Activity/ActivityContent/BabelTower/BabelTowerBuffSelectView"),
    BabelTowerBuffView_1 = require(
        "../Module/Activity/ActivityContent/BabelTower/BabelTowerBuffView/BabelTowerBuffView"),
    BabelTowerDeTermSelectViewNew_1 = require(
        "../Module/Activity/ActivityContent/BabelTower/BabelTowerDeTermSelect/BabelTowerDeTermSelectViewNew"),
    BabelTowerDeTermSelectView_1 = require("../Module/Activity/ActivityContent/BabelTower/BabelTowerDeTermSelectView"),
    BabelTowerHardLevelChoseView_1 = require(
        "../Module/Activity/ActivityContent/BabelTower/BabelTowerHardLevelChoseView"),
    BabelTowerHardLevelInfoViewNew_1 = require(
        "../Module/Activity/ActivityContent/BabelTower/BabelTowerHardLevelInfo/BabelTowerHardLevelInfoViewNew"),
    BabelTowerHardLevelInfoView_1 = require(
    "../Module/Activity/ActivityContent/BabelTower/BabelTowerHardLevelInfoView"),
    BabelTowerItemInfoView_1 = require("../Module/Activity/ActivityContent/BabelTower/BabelTowerItemInfoView"),
    BabelTowerLevelInfoView_1 = require("../Module/Activity/ActivityContent/BabelTower/BabelTowerLevelInfoView"),
    BabelTowerMainView_1 = require("../Module/Activity/ActivityContent/BabelTower/BabelTowerMainView"),
    BabelTowerNewLevelTipsView_1 = require("../Module/Activity/ActivityContent/BabelTower/BabelTowerNewLevelTipsView"),
    BabelTowerNormalLevelChoseView_1 = require(
        "../Module/Activity/ActivityContent/BabelTower/BabelTowerNormalLevelChoseView"),
    BabelTowerQuestView_1 = require("../Module/Activity/ActivityContent/BabelTower/BabelTowerQuestView"),
    BabelTowerRankView_1 = require("../Module/Activity/ActivityContent/BabelTower/BabelTowerRank/BabelTowerRankView"),
    BabelTowerResetView_1 = require("../Module/Activity/ActivityContent/BabelTower/BabelTowerResetView"),
    BabelTowerReviveView_1 = require(
        "../Module/Activity/ActivityContent/BabelTower/BabelTowerRevive/BabelTowerReviveView"),
    BabelTowerSettlementView_1 = require(
        "../Module/Activity/ActivityContent/BabelTower/BabelTowerSettlement/BabelTowerSettlementView"),
    BeginnerCarnivalChoseRoleView_1 = require(
        "../Module/Activity/ActivityContent/BeginnerCarnival/BeginnerCarnivalChoseRoleView"),
    BeginnerCarnivalMainView_1 = require(
    "../Module/Activity/ActivityContent/BeginnerCarnival/BeginnerCarnivalMainView"),
    BeginnerCarnivalRoleTaskView_1 = require(
        "../Module/Activity/ActivityContent/BeginnerCarnival/BeginnerCarnivalRoleTaskView"),
    BeginnerCarnivalTaskView_1 = require(
    "../Module/Activity/ActivityContent/BeginnerCarnival/BeginnerCarnivalTaskView"),
    BlackCoastActivityMainView_1 = require("../Module/Activity/ActivityContent/BlackCoast/BlackCoastActivityMainView"),
    BlackCoastActivityTaskView_1 = require("../Module/Activity/ActivityContent/BlackCoast/BlackCoastActivityTaskView"),
    BlackCoastUnlockTipView_1 = require("../Module/Activity/ActivityContent/BlackCoast/BlackCoastUnlockTipView"),
    BossRushBuffSelectInGameView_1 = require(
    "../Module/Activity/ActivityContent/BossRush/BossRushBuffSelectInGameView"),
    BossRushMainView_1 = require("../Module/Activity/ActivityContent/BossRush/BossRushMainView"),
    CoopEntranceView_1 = require("../Module/Activity/ActivityContent/Coop/CoopEntranceView"),
    CoopPhotoPreviewView_1 = require("../Module/Activity/ActivityContent/Coop/CoopPhotoPreviewView"),
    CoopRoleSelectView_1 = require("../Module/Activity/ActivityContent/Coop/CoopRoleSelectView"),
    CoopSpRewardView_1 = require("../Module/Activity/ActivityContent/Coop/CoopSpRewardView"),
    CoopUpGrateView_1 = require("../Module/Activity/ActivityContent/Coop/CoopUpGrateView"),
    ActivityCorniceMeetingMainView_1 = require(
        "../Module/Activity/ActivityContent/CorniceMeeting/ActivityCorniceMeetingMainView"),
    ActivityCorniceMeetingSettleView_1 = require(
        "../Module/Activity/ActivityContent/CorniceMeeting/ActivityCorniceMeetingSettleView"),
    CumulativeShopTaskView_1 = require("../Module/Activity/ActivityContent/CumulativeShop/CumulativeShopTaskView"),
    AdamSmasherChallengeFailView_1 = require(
        "../Module/Activity/ActivityContent/CyberPunk/AdamSmasher/AdamSmasherChallengeFailView"),
    AdamSmasherFormationView_1 = require(
        "../Module/Activity/ActivityContent/CyberPunk/AdamSmasher/AdamSmasherFormationView"),
    AdamSmasherSelectView_1 = require("../Module/Activity/ActivityContent/CyberPunk/AdamSmasher/AdamSmasherSelectView"),
    CyberPunkTaskView_1 = require("../Module/Activity/ActivityContent/CyberPunk/CyberPunkTask/CyberPunkTaskView"),
    CyberPunkTrialRoleView_1 = require("../Module/Activity/ActivityContent/CyberPunk/CyberPunkTrialRoleView"),
    DangoMonopolyBuffActiveView_1 = require(
        "../Module/Activity/ActivityContent/DangoMonopoly/DangoMonopolyBuffActiveView"),
    DangoMonopolyMainView_1 = require("../Module/Activity/ActivityContent/DangoMonopoly/DangoMonopolyMainView"),
    DangoMonopolyResultView_1 = require("../Module/Activity/ActivityContent/DangoMonopoly/DangoMonopolyResultView"),
    DangoMonopolyRollDiceView_1 = require("../Module/Activity/ActivityContent/DangoMonopoly/DangoMonopolyRollDiceView"),
    DangoMonopolyRoundBuffShowView_1 = require(
        "../Module/Activity/ActivityContent/DangoMonopoly/DangoMonopolyRoundBuffShowView"),
    DangoMonopolyRoundShowView_1 = require(
        "../Module/Activity/ActivityContent/DangoMonopoly/DangoMonopolyRoundShowView"),
    DangoMonopolyTaskView_1 = require("../Module/Activity/ActivityContent/DangoMonopoly/DangoMonopolyTaskView"),
    DangoMonopolyTipsView_1 = require("../Module/Activity/ActivityContent/DangoMonopoly/DangoMonopolyTipsView"),
    DangoMonopolyTransitionView_1 = require(
        "../Module/Activity/ActivityContent/DangoMonopoly/DangoMonopolyTransitionView"),
    ActivityDirectTrainProView_1 = require("../Module/Activity/ActivityContent/DirectTrain/ActivityDirectTrainProView"),
    DirectTrainDetailView_1 = require(
        "../Module/Activity/ActivityContent/DirectTrain/MainActivity/DirectTrainDetailView"),
    SkipMainQuestWindowView_1 = require(
        "../Module/Activity/ActivityContent/DirectTrain/SubView/SkipMainQuestWindowView"),
    DropCatchDropItemDetailView_1 = require("../Module/Activity/ActivityContent/DropCatch/DropCatchDropItemDetailView"),
    DropCatchLevelSelectView_1 = require("../Module/Activity/ActivityContent/DropCatch/DropCatchLevelSelectView"),
    DropCatchRoleDetailView_1 = require("../Module/Activity/ActivityContent/DropCatch/DropCatchRoleDetailView"),
    DropCatchStartGameView_1 = require("../Module/Activity/ActivityContent/DropCatch/DropCatchStartGameView"),
    DropCatchGameplayPauseView_1 = require(
        "../Module/Activity/ActivityContent/DropCatch/Gameplay/Views/DropCatchGameplayPauseView"),
    DropCatchGameplayResultView_1 = require(
        "../Module/Activity/ActivityContent/DropCatch/Gameplay/Views/DropCatchGameplayResultView"),
    DropCatchGameplayView_1 = require(
        "../Module/Activity/ActivityContent/DropCatch/Gameplay/Views/DropCatchGameplayView"),
    EncircleLevelDetailView_1 = require("../Module/Activity/ActivityContent/Encircle/View/EncircleLevelDetailView"),
    EncirclePlayView_1 = require("../Module/Activity/ActivityContent/Encircle/View/EncirclePlayView"),
    EncircleResultView_1 = require("../Module/Activity/ActivityContent/Encircle/View/EncircleResultView"),
    EncircleSelectLevelView_1 = require("../Module/Activity/ActivityContent/Encircle/View/EncircleSelectLevelView"),
    FeiXuePreheatMainView_1 = require("../Module/Activity/ActivityContent/FeiXue/FeiXuePreheatMainView"),
    FeiXuePreheatRewardView_1 = require("../Module/Activity/ActivityContent/FeiXue/FeiXuePreheatRewardView"),
    FightPhotoEventTipView_1 = require("../Module/Activity/ActivityContent/FightPhoto/View/FightPhotoEventTipView"),
    FightPhotoFocusView_1 = require("../Module/Activity/ActivityContent/FightPhoto/View/FightPhotoFocusView"),
    FightPhotoLoadingView_1 = require("../Module/Activity/ActivityContent/FightPhoto/View/FightPhotoLoadingView"),
    FightPhotoMainView_1 = require("../Module/Activity/ActivityContent/FightPhoto/View/FightPhotoMainView"),
    FightPhotoRewardView_1 = require("../Module/Activity/ActivityContent/FightPhoto/View/FightPhotoRewardView"),
    FightPhotoUnlockTipView_1 = require("../Module/Activity/ActivityContent/FightPhoto/View/FightPhotoUnlockTipView"),
    FishingTimeLimitView_1 = require("../Module/Activity/ActivityContent/Fishing/Activity/View/FishingTimeLimitView"),
    DockyardInteractView_1 = require(
        "../Module/Activity/ActivityContent/Fishing/Dockyard/Interact/DockyardInteractView"),
    DockyardView_1 = require("../Module/Activity/ActivityContent/Fishing/Dockyard/Main/DockyardView"),
    DockyardShopMainView_1 = require("../Module/Activity/ActivityContent/Fishing/Dockyard/Shop/DockyardShopMainView"),
    DockyardInteractFinishTipsView_1 = require(
        "../Module/Activity/ActivityContent/Fishing/Dockyard/Tips/DockyardInteractFinishTipsView"),
    FishingLevelUpView_1 = require("../Module/Activity/ActivityContent/Fishing/Dockyard/Tips/FishingLevelUpView"),
    DockyardWareHouseView_1 = require(
        "../Module/Activity/ActivityContent/Fishing/Dockyard/WareHouse/DockyardWareHouseView"),
    FishingDockView_1 = require("../Module/Activity/ActivityContent/Fishing/FishingDock/FishingDockView"),
    FishingLoadingView_1 = require("../Module/Activity/ActivityContent/Fishing/FishingDock/FishingLoadingView"),
    SailingView_1 = require("../Module/Activity/ActivityContent/Fishing/FishingDock/SailingView"),
    ShipSkinView_1 = require("../Module/Activity/ActivityContent/Fishing/FishingDock/ShipSkinView"),
    FishingHandBookRewardView_1 = require(
        "../Module/Activity/ActivityContent/Fishing/FishingHandBook/FishingHandBookRewardView"),
    FishingHandBookView_1 = require("../Module/Activity/ActivityContent/Fishing/FishingHandBook/FishingHandBookView"),
    FishingQuestView_1 = require("../Module/Activity/ActivityContent/Fishing/FishingQuest/View/FishingQuestView"),
    FishingTechLevelUpSuccessEffectView_1 = require(
        "../Module/Activity/ActivityContent/Fishing/FishingTech/FishingTechLevelUpSuccessEffectView"),
    FishingTechRootView_1 = require("../Module/Activity/ActivityContent/Fishing/FishingTech/FishingTechRootView"),
    FishingLevelUpTips_1 = require("../Module/Activity/ActivityContent/Fishing/FishingTips/FishingLevelUpTips"),
    FishingWarningTips_1 = require("../Module/Activity/ActivityContent/Fishing/FishingTips/FishingWarningTips"),
    ActivityFunPlayView_1 = require("../Module/Activity/ActivityContent/FunPlay/ActivityFunPlayView"),
    LifePointDrawDetailView_1 = require("../Module/Activity/ActivityContent/LifePoint/LifePointDrawDetailView"),
    LifePointDrawEntranceView_1 = require("../Module/Activity/ActivityContent/LifePoint/LifePointDrawEntranceView"),
    LineCrossDetailView_1 = require("../Module/Activity/ActivityContent/LineCross/LineCrossDetailView"),
    LineCrossEntranceView_1 = require("../Module/Activity/ActivityContent/LineCross/LineCrossEntranceView"),
    LongShanUnlockView_1 = require("../Module/Activity/ActivityContent/LongShan/LongShanUnlockView"),
    LongShanView_1 = require("../Module/Activity/ActivityContent/LongShan/LongShanView"),
    RoleGrowingMainView_1 = require("../Module/Activity/ActivityContent/LongShan/RoleGrowing/RoleGrowingMainView"),
    RoleGrowingTaskView_1 = require("../Module/Activity/ActivityContent/LongShan/RoleGrowing/RoleGrowingTaskView"),
    SevenHillsMainView_1 = require("../Module/Activity/ActivityContent/LongShan/SevenHills/View/SevenHillsMainView"),
    SevenHillsStageTaskView_1 = require(
        "../Module/Activity/ActivityContent/LongShan/SevenHills/View/SevenHillsStageTaskView"),
    SevenHillsUnlockTipView_1 = require(
        "../Module/Activity/ActivityContent/LongShan/SevenHills/View/SevenHillsUnlockTipView"),
    Theme26MainView_1 = require("../Module/Activity/ActivityContent/LongShan/Theme26/Theme26MainView"),
    Theme26StageTaskView_1 = require("../Module/Activity/ActivityContent/LongShan/Theme26/Theme26StageTaskView"),
    Theme26UnlockTipView_1 = require("../Module/Activity/ActivityContent/LongShan/Theme26/Theme26UnlockTipView"),
    MapTravelMainView_1 = require("../Module/Activity/ActivityContent/MapTravel/View/MapTravelMainView"),
    TravelLevelTipsView_1 = require("../Module/Activity/ActivityContent/MapTravel/View/TravelLevelTipsView"),
    ActivityUnlockTipMoonChasingView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Activity/ActivityUnlockTipMoonChasingView"),
    BuildingLevelUpView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Build/LevelUp/BuildingLevelUpView"),
    BuildingTipsInfoView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Build/Tips/BuildingTipsInfoView"),
    BusinessMainView_1 = require("../Module/Activity/ActivityContent/MoonChasing/Main/Business/BusinessMainView"),
    BusinessHelperView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Business/Helper/BusinessHelperView"),
    BusinessTipsBurstView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Business/Tips/BusinessTipsBurstView"),
    BusinessTipsFinishView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Business/Tips/BusinessTipsFinishView"),
    BusinessTipsPopularityUpView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Business/Tips/BusinessTipsPopularityUpView"),
    BusinessTipsResultView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Business/Tips/BusinessTipsResultView"),
    BusinessTipsShopView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Business/Tips/BusinessTipsShopView"),
    BusinessTipsTravelView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Business/Tips/BusinessTipsTravelView"),
    MoonChasingHandbookView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Handbook/MoonChasingHandbookView"),
    MoonChasingMemoryDetailView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Memory/MoonChasingMemoryDetailView"),
    MoonChasingMemoryView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Memory/MoonChasingMemoryView"),
    MoonChasingMainView_1 = require("../Module/Activity/ActivityContent/MoonChasing/Main/MoonChasingMainView"),
    RewardMainView_1 = require("../Module/Activity/ActivityContent/MoonChasing/Main/Reward/RewardMainView"),
    MoonChasingTaskView_1 = require("../Module/Activity/ActivityContent/MoonChasing/Main/Task/MoonChasingTaskView"),
    MoonChasingUnlockRoleView_1 = require("../Module/Activity/ActivityContent/MoonChasing/MoonChasingUnlockRoleView"),
    MoonSignInDetailView_1 = require("../Module/Activity/ActivityContent/MoonSignIn/MoonSignInDetailView"),
    MoonSignInMainView_1 = require("../Module/Activity/ActivityContent/MoonSignIn/MoonSignInMainView"),
    MoonSignInRewardView_1 = require("../Module/Activity/ActivityContent/MoonSignIn/MoonSignInRewardView"),
    ActivityMotorLinkageRewardView_1 = require(
        "../Module/Activity/ActivityContent/MotoLinkage/ActivityMotorLinkageRewardView"),
    MotorDecalLinkRewardView_1 = require(
        "../Module/Activity/ActivityContent/MotorDecalLink/View/MotorDecalLinkRewardView"),
    MotorFightRankDetailView_1 = require("../Module/Activity/ActivityContent/MotorFight/MotorFightRankDetailView"),
    MotorFightArchiveTip_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightArchiveTip"),
    MotorFightAttrDetailView_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightAttrDetailView"),
    MotorFightFailView_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightFailView"),
    MotorFightHandBookView_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightHandBookView"),
    MotorFightItemTips_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightItemTips"),
    MotorFightLevelDetailView_1 = require(
        "../Module/Activity/ActivityContent/MotorFight/View/MotorFightLevelDetailView"),
    MotorFightMainView_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightMainView"),
    MotorFightPauseView_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightPauseView"),
    MotorFightRankView_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightRankView"),
    MotorFightRewardView_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightRewardView"),
    MotorFightRoleSelectView_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightRoleSelectView"),
    MotorFightSuccessView_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightSuccessView"),
    MotorFightTalentTreeView_1 = require("../Module/Activity/ActivityContent/MotorFight/View/MotorFightTalentTreeView"),
    MotorParkourBattleView_1 = require("../Module/Activity/ActivityContent/MotorParkour/View/MotorParkourBattleView"),
    MotorParkourMainView_1 = require("../Module/Activity/ActivityContent/MotorParkour/View/MotorParkourMainView"),
    MotorParkourRewardView_1 = require("../Module/Activity/ActivityContent/MotorParkour/View/MotorParkourRewardView"),
    MotorParkourSettleView_1 = require("../Module/Activity/ActivityContent/MotorParkour/View/MotorParkourSettleView"),
    MotorParkourTimerView_1 = require("../Module/Activity/ActivityContent/MotorParkour/View/MotorParkourTimerView"),
    MowingBuffNewBuffTipsView_1 = require(
        "../Module/Activity/ActivityContent/MowingRisk/View/MowingBuffNewBuffTipsView"),
    MowingBuffView_1 = require("../Module/Activity/ActivityContent/MowingRisk/View/MowingBuffView"),
    MowingRiskBuffTipView_1 = require("../Module/Activity/ActivityContent/MowingRisk/View/MowingRiskBuffTipView"),
    MowingTowerBuffView_1 = require("../Module/Activity/ActivityContent/MowingTower/MowingTowerBuffView"),
    MowingTowerMainView_1 = require("../Module/Activity/ActivityContent/MowingTower/MowingTowerMainView"),
    MowingTowerRewardView_1 = require("../Module/Activity/ActivityContent/MowingTower/MowingTowerRewardView"),
    MultiMotorChoseLevelView_1 = require("../Module/Activity/ActivityContent/MultiMotor/MultiMotorChoseLevelView"),
    MultiMotorMainView_1 = require("../Module/Activity/ActivityContent/MultiMotor/MultiMotorMainView"),
    MultiMotorParkourRewardView_1 = require(
    "../Module/Activity/ActivityContent/MultiMotor/MultiMotorParkourRewardView"),
    MultiMotorSettlementView_1 = require("../Module/Activity/ActivityContent/MultiMotor/MultiMotorSettlementView"),
    NewcomerJourneyChoseRoleView_1 = require(
        "../Module/Activity/ActivityContent/NewcomerJourney/NewcomerJourneyChoseRoleView"),
    NewcomerSplashView_1 = require("../Module/Activity/ActivityContent/NewcomerJourney/NewcomerSplashView"),
    ActivityNewPlayerSupportRewardView_1 = require(
        "../Module/Activity/ActivityContent/NewPlayerSupport/View/ActivityNewPlayerSupportRewardView"),
    ActivityNewPlayerSupportStartupView_1 = require(
        "../Module/Activity/ActivityContent/NewPlayerSupport/View/ActivityNewPlayerSupportStartupView"),
    ActivityNewPlayerSupportTrialRoleView_1 = require(
        "../Module/Activity/ActivityContent/NewPlayerSupport/View/ActivityNewPlayerSupportTrialRoleView"),
    NewPlayerAdventureV2View_1 = require(
        "../Module/Activity/ActivityContent/NewPlayerTemp/View/NewPlayerAdventureV2View"),
    PinballBattlePauseView_1 = require("../Module/Activity/ActivityContent/Pinball/View/Battle/PinballBattlePauseView"),
    PinballFormationSelectRoleView_1 = require(
        "../Module/Activity/ActivityContent/Pinball/View/Formation/PinballFormationSelectRoleView"),
    PinballFormationView_1 = require("../Module/Activity/ActivityContent/Pinball/View/Formation/PinballFormationView"),
    PinballMainRootView_1 = require("../Module/Activity/ActivityContent/Pinball/View/Main/PinballMainRootView"),
    PinballMonsterDetailView_1 = require(
        "../Module/Activity/ActivityContent/Pinball/View/Monster/PinballMonsterDetailView"),
    PinballBubbleView_1 = require("../Module/Activity/ActivityContent/Pinball/View/PinballBubbleView"),
    PinballLimitedRewardView_1 = require("../Module/Activity/ActivityContent/Pinball/View/PinballLimitedRewardView"),
    PinballLoadingView_1 = require("../Module/Activity/ActivityContent/Pinball/View/PinballLoadingView"),
    PinballPermanentRewardView_1 = require(
    "../Module/Activity/ActivityContent/Pinball/View/PinballPermanentRewardView"),
    PinballRankView_1 = require("../Module/Activity/ActivityContent/Pinball/View/PinballRankView"),
    PinballPlotView_1 = require("../Module/Activity/ActivityContent/Pinball/View/Plot/PinballPlotView"),
    PinballAttributeDetailView_1 = require(
        "../Module/Activity/ActivityContent/Pinball/View/Role/PinballAttributeDetailView"),
    PinballRoleSelectView_1 = require("../Module/Activity/ActivityContent/Pinball/View/Role/PinballRoleSelectView"),
    PinballRoleView_1 = require("../Module/Activity/ActivityContent/Pinball/View/Role/PinballRoleView"),
    PinballRoleGainView_1 = require("../Module/Activity/ActivityContent/Pinball/View/Settlement/PinballRoleGainView"),
    PinballSettleResultView_1 = require(
        "../Module/Activity/ActivityContent/Pinball/View/Settlement/PinballSettleResultView"),
    PinballShopView_1 = require("../Module/Activity/ActivityContent/Pinball/View/Shop/PinballShopView"),
    PinballWeaponEquipView_1 = require("../Module/Activity/ActivityContent/Pinball/View/Weapon/PinballWeaponEquipView"),
    PinballWeaponDecomposeResultView_1 = require(
        "../Module/Activity/ActivityContent/Pinball/View/WeaponDecompose/PinballWeaponDecomposeResultView"),
    PinballWeaponDecomposeView_1 = require(
        "../Module/Activity/ActivityContent/Pinball/View/WeaponDecompose/PinballWeaponDecomposeView"),
    ActivityPreWarmMainView_1 = require("../Module/Activity/ActivityContent/PreWarm/ActivityPreWarmMainView"),
    ActivityPrizeDrawingMainView_1 = require(
        "../Module/Activity/ActivityContent/PrizeDrawing/ActivityPrizeDrawingMainView"),
    ActivityPrizeDrawingTearView_1 = require(
        "../Module/Activity/ActivityContent/PrizeDrawing/ActivityPrizeDrawingTearView"),
    RealmBetweenLevelTipsView_1 = require(
        "../Module/Activity/ActivityContent/RealmBetween/View/RealmBetweenLevelTipsView"),
    RealmBetweenMainView_1 = require("../Module/Activity/ActivityContent/RealmBetween/View/RealmBetweenMainView"),
    RealmBetweenPhantomTaskView_1 = require(
        "../Module/Activity/ActivityContent/RealmBetween/View/RealmBetweenPhantomTaskView"),
    RealmBetweenTravelTaskView_1 = require(
        "../Module/Activity/ActivityContent/RealmBetween/View/RealmBetweenTravelTaskView"),
    RealmBetweenVehicleTaskView_1 = require(
        "../Module/Activity/ActivityContent/RealmBetween/View/RealmBetweenVehicleTaskView"),
    ActivityRegressNewVersionMainView_1 = require(
        "../Module/Activity/ActivityContent/Regress/30RegressNewVersion/ActivityRegressNewVersionMainView"),
    ActivityRegressMainView_1 = require("../Module/Activity/ActivityContent/Regress/ActivityRegressMainView"),
    RegressBpBuyLevelView_1 = require("../Module/Activity/ActivityContent/Regress/BPView/RegressBpBuyLevelView"),
    RegressBpLevelUpTipsView_1 = require("../Module/Activity/ActivityContent/Regress/BPView/RegressBpLevelUpTipsView"),
    RegressBpPayView_1 = require("../Module/Activity/ActivityContent/Regress/BPView/RegressBpPayView"),
    ActivityRegressQuestionnaireView_1 = require(
        "../Module/Activity/ActivityContent/Regress/Questionnaire/ActivityRegressQuestionnaireView"),
    ActivityRegressStartupView_1 = require(
        "../Module/Activity/ActivityContent/Regress/Startup/ActivityRegressStartupView"),
    ActivityRegressTaskMainView_1 = require(
        "../Module/Activity/ActivityContent/Regress/Task/ActivityRegressTaskMainView"),
    RhythmShipCalibrationView_1 = require(
        "../Module/Activity/ActivityContent/RhythmShip/View/RhythmShipCalibrationView"),
    RhythmShipChoseLevelView_1 = require("../Module/Activity/ActivityContent/RhythmShip/View/RhythmShipChoseLevelView"),
    RhythmShipChoseRoleView_1 = require("../Module/Activity/ActivityContent/RhythmShip/View/RhythmShipChoseRoleView"),
    RhythmShipLimitTaskView_1 = require("../Module/Activity/ActivityContent/RhythmShip/View/RhythmShipLimitTaskView"),
    RhythmShipPauseView_1 = require("../Module/Activity/ActivityContent/RhythmShip/View/RhythmShipPauseView"),
    RhythmShipQuickSelectLevelView_1 = require(
        "../Module/Activity/ActivityContent/RhythmShip/View/RhythmShipQuickSelectLevelView"),
    RhythmShipRatingView_1 = require("../Module/Activity/ActivityContent/RhythmShip/View/RhythmShipRatingView"),
    RhythmShipSetTipsView_1 = require("../Module/Activity/ActivityContent/RhythmShip/View/RhythmShipSetTipsView"),
    RhythmShipSettlementView_1 = require("../Module/Activity/ActivityContent/RhythmShip/View/RhythmShipSettlementView"),
    RhythmShipSetView_1 = require("../Module/Activity/ActivityContent/RhythmShip/View/RhythmShipSetView"),
    RhythmShipTaskView_1 = require("../Module/Activity/ActivityContent/RhythmShip/View/RhythmShipTaskView"),
    RoadBookLevelTipsView_1 = require("../Module/Activity/ActivityContent/RoadBook/View/RoadBookLevelTipsView"),
    RoadBookMainView_1 = require("../Module/Activity/ActivityContent/RoadBook/View/RoadBookMainView"),
    RoadBookPhantomTaskView_1 = require("../Module/Activity/ActivityContent/RoadBook/View/RoadBookPhantomTaskView"),
    RoadBookTravelTaskView_1 = require("../Module/Activity/ActivityContent/RoadBook/View/RoadBookTravelTaskView"),
    RoadBookVehicleTaskView_1 = require("../Module/Activity/ActivityContent/RoadBook/View/RoadBookVehicleTaskView"),
    RoleGiftSplashView_1 = require("../Module/Activity/ActivityContent/RoleGift/View/RoleGiftSplashView"),
    RoleIntroductionView_1 = require("../Module/Activity/ActivityContent/RoleTrial/RoleIntroductionView"),
    ActivityRunFailView_1 = require("../Module/Activity/ActivityContent/Run/ActivityRunFailView"),
    ActivityRunSuccessView_1 = require("../Module/Activity/ActivityContent/Run/ActivityRunSuccessView"),
    ActivityRunView_1 = require("../Module/Activity/ActivityContent/Run/ActivityRunView"),
    ScratchTicketMainView_1 = require("../Module/Activity/ActivityContent/ScratchTicket/View/ScratchTicketMainView"),
    SolarSpeedResultView_1 = require("../Module/Activity/ActivityContent/SolarisSpeed/View/SolarSpeedResultView"),
    SolarSpeedRewardView_1 = require("../Module/Activity/ActivityContent/SolarisSpeed/View/SolarSpeedRewardView"),
    Spring25DialogueView_1 = require("../Module/Activity/ActivityContent/Spring25/View/Spring25DialogueView"),
    Spring25EnvelopeView_1 = require("../Module/Activity/ActivityContent/Spring25/View/Spring25EnvelopeView"),
    Spring25InfoView_1 = require("../Module/Activity/ActivityContent/Spring25/View/Spring25InfoView"),
    Spring25LetterListView_1 = require("../Module/Activity/ActivityContent/Spring25/View/Spring25LetterListView"),
    Spring25MainView_1 = require("../Module/Activity/ActivityContent/Spring25/View/Spring25MainView"),
    SpringManorPhantomExhibitView_1 = require(
        "../Module/Activity/ActivityContent/SpringManor/View/Exhibit/SpringManorPhantomExhibitView"),
    SpringManorWeaponExhibitView_1 = require(
        "../Module/Activity/ActivityContent/SpringManor/View/Exhibit/SpringManorWeaponExhibitView"),
    SpringManorQuestView_1 = require("../Module/Activity/ActivityContent/SpringManor/View/Quest/SpringManorQuestView"),
    SpringMonorRewardView_1 = require(
        "../Module/Activity/ActivityContent/SpringManor/View/Reward/SpringMonorRewardView"),
    SpringManorRoleSwitchView_1 = require(
        "../Module/Activity/ActivityContent/SpringManor/View/RoleSelect/SpringManorRoleSwitchView"),
    SpringManorAlbumPropView_1 = require(
    "../Module/Activity/ActivityContent/SpringManor/View/SpringManorAlbumPropView"),
    SpringManorAlbumView_1 = require("../Module/Activity/ActivityContent/SpringManor/View/SpringManorAlbumView"),
    SpringManorAtmosphereView_1 = require(
        "../Module/Activity/ActivityContent/SpringManor/View/SpringManorAtmosphereView"),
    SpringManorBrochureCompletedView_1 = require(
        "../Module/Activity/ActivityContent/SpringManor/View/SpringManorBrochureCompletedView"),
    SpringManorBrochureDetailView_1 = require(
        "../Module/Activity/ActivityContent/SpringManor/View/SpringManorBrochureDetailView"),
    SpringManorBrochureView_1 = require("../Module/Activity/ActivityContent/SpringManor/View/SpringManorBrochureView"),
    SpringManorGameplayEntryView_1 = require(
        "../Module/Activity/ActivityContent/SpringManor/View/SpringManorGameplayEntryView"),
    SpringManorLoadingView_1 = require("../Module/Activity/ActivityContent/SpringManor/View/SpringManorLoadingView"),
    SpringManorActivityOpenView_1 = require(
        "../Module/Activity/ActivityContent/SpringManor/View/Tips/SpringManorActivityOpenView"),
    SpringManorAtmosphereLevelUpView_1 = require(
        "../Module/Activity/ActivityContent/SpringManor/View/Tips/SpringManorAtmosphereLevelUpView"),
    SpringManorUnlockView_1 = require("../Module/Activity/ActivityContent/SpringManor/View/Tips/SpringManorUnlockView"),
    TetrisLevelDetailView_1 = require("../Module/Activity/ActivityContent/Tetris/View/TetrisLevelDetailView"),
    TetrisLoadingView_1 = require("../Module/Activity/ActivityContent/Tetris/View/TetrisLoadingView"),
    TetrisPlayView_1 = require("../Module/Activity/ActivityContent/Tetris/View/TetrisPlayView"),
    TetrisSelectLevelView_1 = require("../Module/Activity/ActivityContent/Tetris/View/TetrisSelectLevelView"),
    TetrisTipsView_1 = require("../Module/Activity/ActivityContent/Tetris/View/TetrisTipsView"),
    TotalTopUpPickRoleRewardView_1 = require(
        "../Module/Activity/ActivityContent/TotalTopUp/View/TotalTopUpPickRoleRewardView"),
    TotalTopUpPreviewView_1 = require("../Module/Activity/ActivityContent/TotalTopUp/View/TotalTopUpPreviewView"),
    ActivityTurntableRewardView_1 = require("../Module/Activity/ActivityContent/Turntable/ActivityTurntableRewardView"),
    ActivityConditionView_1 = require("../Module/Activity/ActivityContent/UniversalComponents/ActivityConditionView"),
    CommonConditionView_1 = require("../Module/Activity/ActivityContent/UniversalComponents/CommonConditionView"),
    ActivityRewardPopUpView_1 = require(
        "../Module/Activity/ActivityContent/UniversalComponents/PopUp/ActivityRewardPopUpView"),
    VersionPreheatQuestDetailView_1 = require(
        "../Module/Activity/ActivityContent/VersionPreheat/View/VersionPreheatQuestDetailView"),
    VersionPreheatVoteView_1 = require("../Module/Activity/ActivityContent/VersionPreheat/View/VersionPreheatVoteView"),
    WheelTowerMedalDetailView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/Season/WheelTowerMedalDetailView"),
    WheelTowerMedalRuleView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/Season/WheelTowerMedalRuleView"),
    WheelTowerSeasonMedalView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/Season/WheelTowerSeasonMedalView"),
    WheelTowerSeasonOverviewView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/Season/WheelTowerSeasonOverviewView"),
    WheelTowerSeasonReviewView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/Season/WheelTowerSeasonReviewView"),
    WheelTowerBossBuffTip_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerBossBuffTip"),
    WheelTowerBossHandBookView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/WheelTowerBossHandBookView"),
    WheelTowerBuffSelectView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerBuffSelectView"),
    WheelTowerCoverRecordPopupView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/WheelTowerCoverRecordPopupView"),
    WheelTowerEnhanceRoleView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/WheelTowerEnhanceRoleView"),
    WheelTowerLimitRewardView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/WheelTowerLimitRewardView"),
    WheelTowerLoadingView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerLoadingView"),
    WheelTowerMainView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerMainView"),
    WheelTowerModeDetailView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerModeDetailView"),
    WheelTowerModeSelectView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerModeSelectView"),
    WheelTowerPrepareView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerPrepareView"),
    WheelTowerRecommendView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerRecommendView"),
    WheelTowerRecordPopupView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/WheelTowerRecordPopupView"),
    WheelTowerRecordView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerRecordView"),
    WheelTowerResultView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerResultView"),
    WheelTowerReviewView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerReviewView"),
    WheelTowerRewardView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerRewardView"),
    WheelTowerRoundSelectView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/WheelTowerRoundSelectView"),
    WheelTowerRoundTipsView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerRoundTipsView"),
    WheelTowerScoreLevelRuleView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/WheelTowerScoreLevelRuleView"),
    WheelTowerSeasonRewardView_1 = require(
        "../Module/Activity/ActivityContent/WheelTower/View/WheelTowerSeasonRewardView"),
    WheelTowerSettlementView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerSettlementView"),
    WheelTowerTeamSelectView_1 = require("../Module/Activity/ActivityContent/WheelTower/View/WheelTowerTeamSelectView"),
    WuWuLogisticsMissionView_1 = require("../Module/Activity/ActivityContent/WuWuLogistics/WuWuLogisticsMissionView"),
    ActivityGeneralTipView_1 = require("../Module/Activity/View/ActivityGeneralTipView"),
    ActivityUnlockTipView_1 = require("../Module/Activity/View/ActivityUnlockTipView"),
    CommonActivityView_1 = require("../Module/Activity/View/CommonActivityView"),
    ActivityInstanceEntranceView_1 = require("../Module/Activity/View/InstanceEntrance/ActivityInstanceEntranceView"),
    ActivityGamePlayPlotView_1 = require("../Module/ActivityGamePlay/ActivityGamePlayPlotView"),
    DrinksGamePlayMainView_1 = require("../Module/ActivityGamePlay/Drinks/View/DrinksGamePlayMainView"),
    DrinksSelectRoleView_1 = require("../Module/ActivityGamePlay/Drinks/View/DrinksSelectRoleView"),
    DrinksShowView_1 = require("../Module/ActivityGamePlay/Drinks/View/DrinksShowView"),
    FurnitureAreaSelectView_1 = require("../Module/ActivityGamePlay/Furniture/View/FurnitureAreaSelectView"),
    FurnitureDesignView_1 = require("../Module/ActivityGamePlay/Furniture/View/FurnitureDesignView"),
    FurnitureGetWayView_1 = require("../Module/ActivityGamePlay/Furniture/View/FurnitureGetWayView"),
    FurnitureHandBookView_1 = require("../Module/ActivityGamePlay/Furniture/View/FurnitureHandBookView"),
    FurniturePresetView_1 = require("../Module/ActivityGamePlay/Furniture/View/FurniturePresetView"),
    FurnitureShopView_1 = require("../Module/ActivityGamePlay/Furniture/View/FurnitureShopView"),
    GolemHackingGameTipsPopView_1 = require("../Module/ActivityGamePlay/GolemHacking/View/GolemHackingGameTipsPopView"),
    GolemHackingGameView_1 = require("../Module/ActivityGamePlay/GolemHacking/View/GolemHackingGameView"),
    GolemHackingLevelDetailView_1 = require("../Module/ActivityGamePlay/GolemHacking/View/GolemHackingLevelDetailView"),
    GolemHackingLevelMainView_1 = require("../Module/ActivityGamePlay/GolemHacking/View/GolemHackingLevelMainView"),
    GolemHackingResultPop_1 = require("../Module/ActivityGamePlay/GolemHacking/View/GolemHackingResultPop"),
    GuessJokerFloatTipsView_1 = require("../Module/ActivityGamePlay/GuessJokerCard/View/GuessJokerFloatTipsView"),
    GuessJokerGamePlayView_1 = require("../Module/ActivityGamePlay/GuessJokerCard/View/GuessJokerGamePlayView"),
    GuessJokerSelectRoleView_1 = require("../Module/ActivityGamePlay/GuessJokerCard/View/GuessJokerSelectRoleView"),
    GuessJokerSettleFailView_1 = require("../Module/ActivityGamePlay/GuessJokerCard/View/GuessJokerSettleFailView"),
    GuessJokerSettleWinView_1 = require("../Module/ActivityGamePlay/GuessJokerCard/View/GuessJokerSettleWinView"),
    RhythmShipGameEndTipView_1 = require("../Module/ActivityGamePlay/RhythmGame/RhythmShipGameEndTipView"),
    RhythmShipGameView_1 = require("../Module/ActivityGamePlay/RhythmGame/RhythmShipGameView"),
    ActivityRecommendView_1 = require("../Module/ActivityRecommend/View/ActivityRecommendView"),
    GuideView_1 = require("../Module/AdventureGuide/Views/GuideView"),
    AdviceAllView_1 = require("../Module/Advice/Views/AdviceAllView"),
    AdviceExpressionView_1 = require("../Module/Advice/Views/AdviceExpressionView"),
    AdviceInfoView_1 = require("../Module/Advice/Views/AdviceInfoView"),
    AdviceMutiSentenceSelectView_1 = require("../Module/Advice/Views/AdviceMutiSentenceSelectView"),
    AdviceSortWordSelectView_1 = require("../Module/Advice/Views/AdviceSortWordSelectView"),
    AdviceView_1 = require("../Module/Advice/Views/AdviceView"),
    AdviceWordSelectView_1 = require("../Module/Advice/Views/AdviceWordSelectView"),
    AreaView_1 = require("../Module/Area/AreaView"),
    AttributeView_1 = require("../Module/Attribute/AttributeView"),
    FlagChallengeOccupiedSuccessView_1 = require(
    "../Module/Battle/FlagChallenge/View/FlagChallengeOccupiedSuccessView"),
    FlagChallengePauseView_1 = require("../Module/Battle/FlagChallenge/View/FlagChallengePauseView"),
    FlagChallengePrompt_1 = require("../Module/Battle/FlagChallenge/View/FlagChallengePrompt"),
    FlagChallengeReviveView_1 = require("../Module/Battle/FlagChallenge/View/FlagChallengeReviveView"),
    FlagChallengeSettleView_1 = require("../Module/Battle/FlagChallenge/View/FlagChallengeSettleView"),
    BattleLinkView_1 = require("../Module/Battle/Link/BattleLinkView"),
    MoraleIndomitableLevelView_1 = require("../Module/Battle/Morale/View/MoraleIndomitableLevelView"),
    MoraleLevelDecreaseView_1 = require("../Module/Battle/Morale/View/MoraleLevelDecreaseView"),
    MoraleOccupiedSuccessView_1 = require("../Module/Battle/Morale/View/MoraleOccupiedSuccessView"),
    BattleSequenceQteView_1 = require("../Module/BattleUi/Views/BattleSequenceQteView"),
    BattleView_1 = require("../Module/BattleUi/Views/BattleView"),
    BcView_1 = require("../Module/BattleUi/Views/BcView"),
    MotorcycleRailMoveView_1 = require("../Module/BattleUi/Views/MotorcycleRailMove/MotorcycleRailMoveView"),
    MView_1 = require("../Module/BattleUi/Views/MView"),
    RailSlideView_1 = require("../Module/BattleUi/Views/RailSlide/RailSlideView"),
    XiaKongQteView_1 = require("../Module/BattleUi/Views/SpecialSkill/XiaKongQteView"),
    BattleFloatTipsView_1 = require("../Module/BattleUi/Views/Tips/BattleFloatTipsView"),
    BattleUiSetView_1 = require("../Module/BattleUiSet/View/BattleUiSetView"),
    BirthdayLetterView_1 = require("../Module/Birthday/View/BirthdayLetterView"),
    BirthdayRoleSelectView_1 = require("../Module/Birthday/View/BirthdayRoleSelectView"),
    BirthdaySelectConfirmView_1 = require("../Module/Birthday/View/BirthdaySelectConfirmView"),
    BossPilingBuffView_1 = require("../Module/BossPiling/View/BossPilingBuffView"),
    BossPilingKeyBuffFloatView_1 = require("../Module/BossPiling/View/BossPilingKeyBuffFloatView"),
    BossPilingLevelDescView_1 = require("../Module/BossPiling/View/BossPilingLevelDescView"),
    BossPilingLevelView_1 = require("../Module/BossPiling/View/BossPilingLevelView"),
    BossPilingMainView_1 = require("../Module/BossPiling/View/BossPilingMainView"),
    BossPilingNewBuffTipsView_1 = require("../Module/BossPiling/View/BossPilingNewBuffTipsView"),
    BossPilingSettleView_1 = require("../Module/BossPiling/View/BossPilingSettleView"),
    BossPilingTaskView_1 = require("../Module/BossPiling/View/BossPilingTaskView"),
    UseBuffItemView_1 = require("../Module/BuffItem/View/UseBuffItemView"),
    CalabashRootView_1 = require("../Module/Calabash/New/CalabashRootView"),
    VisionDirectionalFusionSelectTargetView_1 = require(
        "../Module/Calabash/New/VisionRecovery/VisionDirectionalFusionSelectTargetView"),
    VisionRecoveryBatchResultView_1 = require("../Module/Calabash/New/VisionRecovery/VisionRecoveryBatchResultView"),
    VisionRecoveryResultView_1 = require("../Module/Calabash/New/VisionRecovery/VisionRecoveryResultView"),
    VisionRefineAttributeSelectView_1 = require("../Module/Calabash/New/VisionRefine/VisionRefineAttributeSelectView"),
    VisionRefineResultView_1 = require("../Module/Calabash/New/VisionRefine/VisionRefineResultView"),
    VisionRefineSubResultView_1 = require("../Module/Calabash/New/VisionRefine/VisionRefineSubResultView"),
    CalabashUnlockItemView_1 = require("../Module/Calabash/View/CalabashUnlockItemView"),
    CalabashUpgradeSuccessView_1 = require("../Module/Calabash/View/CalabashUpgradeSuccessView"),
    CdKeyInputView_1 = require("../Module/CdKey/CdKeyInputView"),
    ChatExpressionView_1 = require("../Module/Chat/View/ChatExpressionView"),
    ChatOption_1 = require("../Module/Chat/View/ChatOption"),
    ChatView_1 = require("../Module/Chat/View/ChatView"),
    QuickChatView_1 = require("../Module/Chat/View/QuickChatView"),
    SelectedFriendChatView_1 = require("../Module/Chat/View/SelectedFriendChatView"),
    CiacconaGalView_1 = require("../Module/CiacconaGal/View/AvgMain/CiacconaGalView"),
    CiacconaGalChapterEntryView_1 = require("../Module/CiacconaGal/View/ChapterEntry/CiacconaGalChapterEntryView"),
    CiacconaGalChapterView_1 = require("../Module/CiacconaGal/View/CiacconaGalChapterView"),
    CiacconaGalEndingDetailView_1 = require("../Module/CiacconaGal/View/CiacconaGalEndingDetailView"),
    CiacconaGalEndingView_1 = require("../Module/CiacconaGal/View/CiacconaGalEndingView"),
    CiacconaActivityRewardView_1 = require("../Module/CiacconaGal/View/Reward/CiacconaActivityRewardView"),
    ComboTeachingView_1 = require("../Module/ComboTeach/View/ComboTeachingView"),
    ComicView_1 = require("../Module/Comic/View/ComicView"),
    FilterView_1 = require("../Module/Common/FilterSort/Filter/View/FilterView"),
    PhantomBatchConfirmPopupView_1 = require("../Module/Common/FilterSort/Filter/View/PhantomBatchConfirmPopupView"),
    PhantomFilterPopupView_1 = require("../Module/Common/FilterSort/Filter/View/PhantomFilterPopupView"),
    PhantomMainPropertyPopupView_1 = require("../Module/Common/FilterSort/Filter/View/PhantomMainPropertyPopupView"),
    PinballFilterView_1 = require("../Module/Common/FilterSort/Filter/View/PinballFilterView"),
    VisionFilterView_1 = require("../Module/Common/FilterSort/Filter/View/VisionFilterView"),
    SortView_1 = require("../Module/Common/FilterSort/Sort/View/SortView"),
    CommonModifyNameInputView_1 = require("../Module/Common/InputView/View/CommonModifyNameInputView"),
    CommonMultiInputView_1 = require("../Module/Common/InputView/View/CommonMultiInputView"),
    CommonSingleInputView_1 = require("../Module/Common/InputView/View/CommonSingleInputView"),
    DeckRenameInputView_1 = require("../Module/Common/InputView/View/DeckRenameInputView"),
    PhantomManageConfigRenameInputView_1 = require(
    "../Module/Common/InputView/View/PhantomManageConfigRenameInputView"),
    VisionAssembleInputView_1 = require("../Module/Common/InputView/View/VisionAssembleInputView"),
    ItemSelectView_1 = require("../Module/Common/ItemSelectView"),
    PlayerTitleItem_1 = require("../Module/Common/PlayerTitleItem"),
    RoleAttributeDetailView_1 = require("../Module/Common/RoleAttributeDetailView"),
    CommonSuccessView_1 = require("../Module/Common/SuccessView/CommonSuccessView"),
    CommunicateView_1 = require("../Module/Communicate/View/CommunicateView"),
    ConfirmBoxView_1 = require("../Module/ConfirmBox/New/ConfirmBoxView"),
    CyberpunkConfirmBoxView_1 = require("../Module/ConfirmBox/New/CyberpunkConfirmBoxView"),
    FloroRanchConfirmBoxView_1 = require("../Module/ConfirmBox/New/FloroRanch/FloroRanchConfirmBoxView"),
    RacingBetsConfirmBoxView_1 = require("../Module/ConfirmBox/New/RacingBetsConfirmBoxView"),
    CookLevelView_1 = require("../Module/Cook/View/CookLevelView"),
    CookPopView_1 = require("../Module/Cook/View/CookPopView"),
    CookRoleView_1 = require("../Module/Cook/View/CookRoleView"),
    CookRootView_1 = require("../Module/Cook/View/CookRootView"),
    CookSuccessView_1 = require("../Module/Cook/View/CookSuccessView"),
    CreateCharacterView_1 = require("../Module/CreateCharacter/Views/CreateCharacterView"),
    DangoAbyssActivityOpen_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssActivityOpen"),
    DangoAbyssCommonRewardView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssCommonRewardView"),
    DangoAbyssEntranceView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssEntranceView"),
    DangoAbyssGetDangoView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssGetDangoView"),
    DangoAbyssInfoView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssInfoView"),
    DangoAbyssInsSelectView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssInsSelectView"),
    DangoAbyssLevelUpView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssLevelUpView"),
    DangoAbyssNpcTips_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssNpcTips"),
    DangoAbyssPluginEquipView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssPluginEquipView"),
    DangoAbyssPluginRecoveryResultView_1 = require(
    "../Module/Dango/DangoAbyss/View/DangoAbyssPluginRecoveryResultView"),
    DangoAbyssPluginRecoveryView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssPluginRecoveryView"),
    DangoAbyssRankView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssRankView"),
    DangoAbyssRootView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssRootView"),
    DangoAbyssSelectDangoView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssSelectDangoView"),
    DangoAbyssShopView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssShopView"),
    DangoAbyssTimeLimitRewardView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssTimeLimitRewardView"),
    DangoAbyssWorldView_1 = require("../Module/Dango/DangoAbyss/View/DangoAbyssWorldView"),
    DeadEyeFloaterShooterView_1 = require("../Module/DeadEyeMode/View/DeadEyeFloaterShooterView"),
    DeadEyeModeView_1 = require("../Module/DeadEyeMode/View/DeadEyeModeView"),
    MultiReviveView_1 = require("../Module/DeadRevive/views/MultiReviveView"),
    ReviveItemView_1 = require("../Module/DeadRevive/views/ReviveItemView"),
    ReviveView_1 = require("../Module/DeadRevive/views/ReviveView"),
    ShareTimesReviveView_1 = require("../Module/DeadRevive/views/ShareTimesReviveView"),
    TowerDefenceReviveView_1 = require("../Module/DeadRevive/views/TowerDefenceReviveView"),
    LoginDebugView_1 = require("../Module/Debug/View/LoginDebugView"),
    DreamLinkDungeonView_1 = require("../Module/DreamLink/View/DreamLinkDungeonView"),
    DreamLinkMainView_1 = require("../Module/DreamLink/View/DreamLinkMainView"),
    DreamLinkRewardViewEnergy_1 = require("../Module/DreamLink/View/DreamLinkRewardViewEnergy"),
    DreamLinkRewardViewLimit_1 = require("../Module/DreamLink/View/DreamLinkRewardViewLimit"),
    DreamLinkWhiteCatSettleView_1 = require("../Module/DreamLink/View/DreamLinkWhiteCatSettleView"),
    DreamLinkWhiteCatView_1 = require("../Module/DreamLink/View/DreamLinkWhiteCatView"),
    DreamLinkWorldRunView_1 = require("../Module/DreamLink/View/DreamLinkWorldRunView"),
    EditBattleTeamView_1 = require("../Module/EditBattleTeam/View/EditBattleTeamView"),
    EditFormationView_1 = require("../Module/EditFormation/View/EditFormationView"),
    EditSceneFormationView_1 = require("../Module/EditFormation/View/EditSceneFormationView"),
    ExitSkillView_1 = require("../Module/EditFormation/View/ExitSkill/ExitSkillView"),
    ExploreLevelPreviewView_1 = require("../Module/ExploreLevel/View/ExploreLevelPreviewView"),
    ExploreLevelRewardView_1 = require("../Module/ExploreLevel/View/ExploreLevelRewardView"),
    ExploreLevelView_1 = require("../Module/ExploreLevel/View/ExploreLevelView"),
    ExploreDetailView_1 = require("../Module/ExploreProgress/View/ExploreDetailView"),
    ExploreMissionView_1 = require("../Module/ExploreProgress/View/ExploreMissionView"),
    MapAreaShowView_1 = require("../Module/ExploreProgress/View/MapAreaShowView"),
    MapExploreDetailView_1 = require("../Module/ExploreProgress/View/MapExploreDetailView"),
    MapExploreStoryView_1 = require("../Module/ExploreProgress/View/MapExploreStoryView"),
    MapPlayPointDetailView_1 = require("../Module/ExploreProgress/View/MapPlayPointDetailView"),
    FeedbackRewardMainView_1 = require("../Module/FeedbackReward/FeedbackRewardMainView"),
    FeedbackRewardStartView_1 = require("../Module/FeedbackReward/FeedbackRewardStartView"),
    FirstPersonTurretCrosshairView_1 = require("../Module/FirstPersonTurret/View/FirstPersonTurretCrosshairView"),
    FirstPersonTurretView_1 = require("../Module/FirstPersonTurret/View/FirstPersonTurretView"),
    FlagChallengeAreaDetailView_1 = require("../Module/FlagChallenge/View/FlagChallengeAreaDetailView"),
    FlagChallengeBuffActiveTips_1 = require("../Module/FlagChallenge/View/FlagChallengeBuffActiveTips"),
    FlagChallengeBuffView_1 = require("../Module/FlagChallenge/View/FlagChallengeBuffView"),
    FlagChallengeMainView_1 = require("../Module/FlagChallenge/View/FlagChallengeMainView"),
    FlagChallengeRewardView_1 = require("../Module/FlagChallenge/View/FlagChallengeRewardView"),
    FlagChallengeSelectRoleView_1 = require("../Module/FlagChallenge/View/FlagChallengeSelectRoleView"),
    FloroRanchCardGroupSelectView_1 = require("../Module/FloroBranch/View/FloroRanchCardGroupSelectView"),
    FloroRanchCardSelectView_1 = require("../Module/FloroBranch/View/FloroRanchCardSelectView"),
    FloroRanchComicView_1 = require("../Module/FloroBranch/View/FloroRanchComicView"),
    FloroRanchCommonTipsView_1 = require("../Module/FloroBranch/View/FloroRanchCommonTipsView"),
    FloroRanchDungeonEndlessSettleView_1 = require("../Module/FloroBranch/View/FloroRanchDungeonEndlessSettleView"),
    FloroRanchDungeonFailSettleView_1 = require("../Module/FloroBranch/View/FloroRanchDungeonFailSettleView"),
    FloroRanchDungeonSelectView_1 = require("../Module/FloroBranch/View/FloroRanchDungeonSelectView"),
    FloroRanchDungeonSuccessSettleView_1 = require("../Module/FloroBranch/View/FloroRanchDungeonSuccessSettleView"),
    FloroRanchGamePlayExplainView_1 = require("../Module/FloroBranch/View/FloroRanchGamePlayExplainView"),
    FloroRanchGamePlayView_1 = require("../Module/FloroBranch/View/FloroRanchGamePlayView"),
    FloroRanchHandBookView_1 = require("../Module/FloroBranch/View/FloroRanchHandBookView"),
    FloroRanchIncomeDetailView_1 = require("../Module/FloroBranch/View/FloroRanchIncomeDetailView"),
    FloroRanchLimitRewardView_1 = require("../Module/FloroBranch/View/FloroRanchLimitRewardView"),
    FloroRanchMainView_1 = require("../Module/FloroBranch/View/FloroRanchMainView"),
    FloroRanchPauseView_1 = require("../Module/FloroBranch/View/FloroRanchPauseView"),
    FloroRanchPermanentRewardView_1 = require("../Module/FloroBranch/View/FloroRanchPermanentRewardView"),
    FloroRanchPhaseSettleView_1 = require("../Module/FloroBranch/View/FloroRanchPhaseSettleView"),
    FloroRanchPhaseTargetView_1 = require("../Module/FloroBranch/View/FloroRanchPhaseTargetView"),
    FloroRanchRaceSelectView_1 = require("../Module/FloroBranch/View/FloroRanchRaceSelectView"),
    FloroRanchRandomEventView_1 = require("../Module/FloroBranch/View/FloroRanchRandomEventView"),
    FloroRanchRecommendTipView_1 = require("../Module/FloroBranch/View/FloroRanchRecommendTipView"),
    FloroRanchShopTipView_1 = require("../Module/FloroBranch/View/FloroRanchShopTipView"),
    FloroRanchShopView_1 = require("../Module/FloroBranch/View/FloroRanchShopView"),
    FloroRanchSkillTipView_1 = require("../Module/FloroBranch/View/FloroRanchSkillTipView"),
    FloroRanchSkillView_1 = require("../Module/FloroBranch/View/FloroRanchSkillView"),
    FloroRanchTechnologyView_1 = require("../Module/FloroBranch/View/FloroRanchTechnologyView"),
    FloroRanchUnlockTipView_1 = require("../Module/FloroBranch/View/FloroRanchUnlockTipView"),
    FloroRanchWeeklyMainView_1 = require("../Module/FloroBranch/View/FloroRanchWeeklyMainView"),
    FragmentedCluesView_1 = require("../Module/FragmentMemory/FragmentedCluesView"),
    MemoryDetailView_1 = require("../Module/FragmentMemory/MemoryDetailView"),
    MemoryFragmentMainView_1 = require("../Module/FragmentMemory/MemoryFragmentMainView"),
    ObtainFragmentView_1 = require("../Module/FragmentMemory/ObtainFragmentView"),
    FriendApplyView_1 = require("../Module/Friend/View/FriendApplyView"),
    FriendBlackListView_1 = require("../Module/Friend/View/FriendBlackListView"),
    FriendMultipleApplyView_1 = require("../Module/Friend/View/FriendMultipleApplyView"),
    FriendProcessView_1 = require("../Module/Friend/View/FriendProcessView"),
    FriendSearchView_1 = require("../Module/Friend/View/FriendSearchView"),
    FriendView_1 = require("../Module/Friend/View/FriendView"),
    FunctionView_1 = require("../Module/Functional/View/FunctionView"),
    FunctionOpenView_1 = require("../Module/FunctionOpen/FunctionOpenView"),
    DrawMainViewNew_1 = require("../Module/Gacha/DrawView/DrawMainViewNew"),
    GachaMainView_1 = require("../Module/Gacha/GachaMainView/GachaMainView"),
    GachaPoolDetailView_1 = require("../Module/Gacha/GachaMainView/GachaPoolDetailView"),
    GachaSelectionView_1 = require("../Module/Gacha/GachaMainView/GachaSelectionView"),
    GachaResultView_1 = require("../Module/Gacha/GachaResultView/GachaResultView"),
    GachaScanView_1 = require("../Module/Gacha/GachaResultView/GachaScanView"),
    GachaAccumulateBonusView_1 = require("../Module/GachaAccumulate/Views/GachaAccumulateBonusView"),
    CommonGameMainView_1 = require("../Module/GameMainView/CommonGameMainView"),
    MotorcycleArrowCollectionTipsView_1 = require(
        "../Module/GameMainView/MotorArrow/ChildItem/MotorcycleArrowCollectionTipsView"),
    MotorcycleArrowCollectionSelectView_1 = require(
        "../Module/GameMainView/MotorArrow/MotorcycleArrowCollectionSelectView"),
    PinballBattleBossComingTips_1 = require(
        "../Module/GameMainView/PinballBattle/ChildPanel/Tips/PinballBattleBossComingTips"),
    PinballBattleBossSkillTips_1 = require(
        "../Module/GameMainView/PinballBattle/ChildPanel/Tips/PinballBattleBossSkillTips"),
    PinballBattleLevelStartTips_1 = require(
        "../Module/GameMainView/PinballBattle/ChildPanel/Tips/PinballBattleLevelStartTips"),
    PinballBattleRoleSkillMaxTips_1 = require(
        "../Module/GameMainView/PinballBattle/ChildPanel/Tips/PinballBattleRoleSkillMaxTips"),
    PinballBattleRoleSkillReleaseTips_1 = require(
        "../Module/GameMainView/PinballBattle/ChildPanel/Tips/PinballBattleRoleSkillReleaseTips"),
    PinballBattleTipsBase_1 = require("../Module/GameMainView/PinballBattle/ChildPanel/Tips/PinballBattleTipsBase"),
    PinballBattleRevivePopupView_1 = require("../Module/GameMainView/PinballBattle/Popup/PinballBattleRevivePopupView"),
    TrapDefenseCountDownTips_1 = require("../Module/GameMainView/TrapDefense/TrapDefenseCountDownTips"),
    TrapDefenseEventBossComingTips_1 = require("../Module/GameMainView/TrapDefense/TrapDefenseEventBossComingTips"),
    TrapDefenseEventShopOpenTips_1 = require("../Module/GameMainView/TrapDefense/TrapDefenseEventShopOpenTips"),
    TrapDefenseEventTerrainChangeTips_1 = require(
        "../Module/GameMainView/TrapDefense/TrapDefenseEventTerrainChangeTips"),
    TrapDefenseRoundTips_1 = require("../Module/GameMainView/TrapDefense/TrapDefenseRoundTips"),
    PingView_1 = require("../Module/GamePing/PingView"),
    CountDownChallengeView_1 = require("../Module/GeneralLogicTree/View/CountDown/CountDownChallengeView"),
    SimpleLogicTreeCountDownView_1 = require("../Module/GeneralLogicTree/View/CountDown/SimpleLogicTreeCountDownView"),
    FlySettlementView_1 = require("../Module/GeneralLogicTree/View/FlySettlementView"),
    PunishReportSettlementView_1 = require("../Module/GeneralLogicTree/View/PunishReport/PunishReportSettlementView"),
    PunishReportView_1 = require("../Module/GeneralLogicTree/View/PunishReport/PunishReportView"),
    QuestFailRangeTipsView_1 = require("../Module/GeneralLogicTree/View/QuestFailRangeTipsView"),
    QuestRewardView_1 = require("../Module/GeneralLogicTree/View/QuestRewardView"),
    GenericPromptView_1 = require("../Module/GenericPrompt/GenericPromptView"),
    AdditionalTasksFloatTips_1 = require("../Module/GenericPrompt/View/AdditionalTasksFloatTips"),
    BlackCatWarningFloatTips_1 = require("../Module/GenericPrompt/View/BlackCatWarningFloatTips"),
    ChallengeAchieveFloatTips_1 = require("../Module/GenericPrompt/View/ChallengeAchieveFloatTips"),
    ChallengeFailedFloatTips_1 = require("../Module/GenericPrompt/View/ChallengeFailedFloatTips"),
    ChallengeSuccessFloatTips_1 = require("../Module/GenericPrompt/View/ChallengeSuccessFloatTips"),
    ChapterBattleDeclarationTips_1 = require("../Module/GenericPrompt/View/ChapterBattleDeclarationTips"),
    ChapterDivideFloatTips_1 = require("../Module/GenericPrompt/View/ChapterDivideFloatTips"),
    ComboTeachingFloatTips_1 = require("../Module/GenericPrompt/View/ComboTeachingFloatTips"),
    CountDownFloatTips_1 = require("../Module/GenericPrompt/View/CountDownFloatTips"),
    DailyTaskEndFloatTips_1 = require("../Module/GenericPrompt/View/DailyTaskEndFloatTips"),
    DelegateCompletionFloatTips_1 = require("../Module/GenericPrompt/View/DelegateCompletionFloatTips"),
    DungeonAutoExitFloatTips_1 = require("../Module/GenericPrompt/View/DungeonAutoExitFloatTips"),
    DungeonClearanceFloatTips_1 = require("../Module/GenericPrompt/View/DungeonClearanceFloatTips"),
    EventConditionFloatTips_1 = require("../Module/GenericPrompt/View/EventConditionFloatTips"),
    GenericPromptFloatTipsBase_1 = require("../Module/GenericPrompt/View/GenericPromptFloatTipsBase"),
    PrepareCountdownFloatTips_1 = require("../Module/GenericPrompt/View/PrepareCountdownFloatTips"),
    RemainStarWarningFloatTips_1 = require("../Module/GenericPrompt/View/RemainStarWarningFloatTips"),
    RogueSilentAreaFloatTips_1 = require("../Module/GenericPrompt/View/RogueSilentAreaFloatTips"),
    RogulikeRoomFloatTips_1 = require("../Module/GenericPrompt/View/RogulikeRoomFloatTips"),
    TaskEndTipsView_1 = require("../Module/GenericPrompt/View/TaskEndTipsView"),
    TeamTeleportFloatTips_1 = require("../Module/GenericPrompt/View/TeamTeleportFloatTips"),
    VisionSettlementTips_1 = require("../Module/GenericPrompt/View/VisionSettlementTips"),
    WhiteCatWarningFloatTips_1 = require("../Module/GenericPrompt/View/WhiteCatWarningFloatTips"),
    GreatSwordCountDownView_1 = require("../Module/GreatSword/View/GreatSwordCountDownView"),
    GreatSwordLevelSelectView_1 = require("../Module/GreatSword/View/GreatSwordLevelSelectView"),
    GreatSwordOpenTipsView_1 = require("../Module/GreatSword/View/GreatSwordOpenTipsView"),
    GuideFocusView_1 = require("../Module/Guide/Views/GuideFocusView"),
    GuideTipsView_1 = require("../Module/Guide/Views/GuideTipsView"),
    GuideTutorialTipsView_1 = require("../Module/Guide/Views/GuideTutorialTipsView"),
    GuideTutorialView_1 = require("../Module/Guide/Views/GuideTutorialView"),
    AnimalHandBookView_1 = require("../Module/HandBook/AnimalHandBookView"),
    ChipHandBookView_1 = require("../Module/HandBook/ChipHandBookView"),
    GeographyHandBookView_1 = require("../Module/HandBook/GeographyHandBookView"),
    HandBookEntranceView_1 = require("../Module/HandBook/HandBookEntranceView"),
    HandBookPhotoView_1 = require("../Module/HandBook/HandBookPhotoView"),
    HandBookQuestPlotView_1 = require("../Module/HandBook/HandBookQuestPlotView"),
    HandBookQuestView_1 = require("../Module/HandBook/HandBookQuestView"),
    HandBookRoleView_1 = require("../Module/HandBook/HandBookRoleView"),
    ItemHandBookView_1 = require("../Module/HandBook/ItemHandBookView"),
    MonsterHandBookView_1 = require("../Module/HandBook/MonsterHandBookView"),
    NounHandBookView_1 = require("../Module/HandBook/NounHandBookView"),
    PhantomHandBookView_1 = require("../Module/HandBook/PhantomHandBookView"),
    WeaponHandBookView_1 = require("../Module/HandBook/WeaponHandBookView"),
    ActivityTagInfoHelpView_1 = require("../Module/Help/ActivityTagInfoHelpView"),
    HelpView_1 = require("../Module/Help/HelpView"),
    FloroRanchHelpView_1 = require("../Module/Help/Stylize/FloroRanchHelpView"),
    HelpGuideView_1 = require("../Module/Help/View/HelpGuideView"),
    HiddenBossWindow_1 = require("../Module/HiddenBoss/HiddenBossWindow"),
    HonamiStoryBackpackView_1 = require("../Module/HonamiStory/View/HonamiStoryBackpackView"),
    HonamiStoryInventoryView_1 = require("../Module/HonamiStory/View/HonamiStoryInventoryView"),
    HonamiStoryItemCollectView_1 = require("../Module/HonamiStory/View/HonamiStoryItemCollectView"),
    HonamiStoryLeaveTip_1 = require("../Module/HonamiStory/View/HonamiStoryLeaveTip"),
    HonamiStoryLevelInfoView_1 = require("../Module/HonamiStory/View/HonamiStoryLevelInfoView"),
    HonamiStoryLimitTaskView_1 = require("../Module/HonamiStory/View/HonamiStoryLimitTaskView"),
    HonamiStoryLoadingView_1 = require("../Module/HonamiStory/View/HonamiStoryLoadingView"),
    HonamiStoryMainLoadingView_1 = require("../Module/HonamiStory/View/HonamiStoryMainLoadingView"),
    HonamiStoryMainView_1 = require("../Module/HonamiStory/View/HonamiStoryMainView"),
    HonamiStoryMascotCollectBookView_1 = require("../Module/HonamiStory/View/HonamiStoryMascotCollectBookView"),
    HonamiStoryNewTipsView_1 = require("../Module/HonamiStory/View/HonamiStoryNewTipsView"),
    HonamiStoryPermanentTaskView_1 = require("../Module/HonamiStory/View/HonamiStoryPermanentTaskView"),
    HonamiStoryPickUpBackpackView_1 = require("../Module/HonamiStory/View/HonamiStoryPickUpBackpackView"),
    HonamiStoryPickUpMobileView_1 = require("../Module/HonamiStory/View/HonamiStoryPickUpMobileView"),
    HonamiStoryPollutionLevelUpdateView_1 = require("../Module/HonamiStory/View/HonamiStoryPollutionLevelUpdateView"),
    HonamiStoryQuestFinishView_1 = require("../Module/HonamiStory/View/HonamiStoryQuestFinishView"),
    HonamiStoryQuestView_1 = require("../Module/HonamiStory/View/HonamiStoryQuestView"),
    HonamiStorySafeLeaveUpdateView_1 = require("../Module/HonamiStory/View/HonamiStorySafeLeaveUpdateView"),
    HonamiStorySellConfirmBoxView_1 = require("../Module/HonamiStory/View/HonamiStorySellConfirmBoxView"),
    HonamiStoryShopView_1 = require("../Module/HonamiStory/View/HonamiStoryShopView"),
    HonamiStorySmallLoadingView_1 = require("../Module/HonamiStory/View/HonamiStorySmallLoadingView"),
    HonamiStoryTechnologyView_1 = require("../Module/HonamiStory/View/HonamiStoryTechnologyView"),
    HonamiStoryTechSuccessEffectView_1 = require("../Module/HonamiStory/View/HonamiStoryTechSuccessEffectView"),
    HonamiStoryUnlockTipsView_1 = require("../Module/HonamiStory/View/HonamiStoryUnlockTipsView"),
    HonamiStoryWeaponSelectView_1 = require("../Module/HonamiStory/View/HonamiStoryWeaponSelectView"),
    HonamiWeaponRewardView_1 = require("../Module/HonamiStory/View/HonamiWeaponRewardView"),
    HonamiStorySettleFailView_1 = require("../Module/HonamiStory/View/Settle/HonamiStorySettleFailView"),
    HonamiStorySettleSuccessView_1 = require("../Module/HonamiStory/View/Settle/HonamiStorySettleSuccessView"),
    InfoDisplayAttachmentBigImgView_1 = require("../Module/InfoDisplay/Views/InfoDisplayAttachmentBigImgView"),
    InfoDisplayImgView_1 = require("../Module/InfoDisplay/Views/InfoDisplayImgView"),
    InfoDisplayTypeFiveView_1 = require("../Module/InfoDisplay/Views/InfoDisplayTypeFiveView"),
    InfoDisplayTypeFourNewView_1 = require("../Module/InfoDisplay/Views/InfoDisplayTypeFourNewView"),
    InfoDisplayTypeFourView_1 = require("../Module/InfoDisplay/Views/InfoDisplayTypeFourView"),
    InfoDisplayTypeOneView_1 = require("../Module/InfoDisplay/Views/InfoDisplayTypeOneView"),
    InfoDisplayTypeThreeView_1 = require("../Module/InfoDisplay/Views/InfoDisplayTypeThreeView"),
    InfoDisplayTypeTwoView_1 = require("../Module/InfoDisplay/Views/InfoDisplayTypeTwoView"),
    InfrArchiveMainView_1 = require("../Module/Infrastructure/View/Achieves/InfrArchiveMainView"),
    InfrastructureSettleView_1 = require("../Module/Infrastructure/View/InfrastructureSettleView"),
    InfrLimitTaskMainView_1 = require("../Module/Infrastructure/View/LimitTask/InfrLimitTaskMainView"),
    InfrastructureMainView_1 = require("../Module/Infrastructure/View/Main/InfrastructureMainView"),
    InfrMaterialsDeliveryView_1 = require("../Module/Infrastructure/View/MaterialsDelivery/InfrMaterialsDeliveryView"),
    InfrRoadNetworkInfoView_1 = require("../Module/Infrastructure/View/RoadNetwork/InfrRoadNetworkInfoView"),
    InfrRoadNetworkMainView_1 = require("../Module/Infrastructure/View/RoadNetwork/InfrRoadNetworkMainView"),
    InfrastructureShopMainView_1 = require("../Module/Infrastructure/View/Shop/InfrastructureShopMainView"),
    DifficultUnlockTipView_1 = require("../Module/InstanceDungeon/DifficultUnlockTipView"),
    InstanceDungeonAreaView_1 = require("../Module/InstanceDungeon/InstanceDungeonAreaView"),
    InstanceDungeonEntranceRootView_1 = require("../Module/InstanceDungeon/InstanceDungeonEntranceRootView"),
    InstanceDungeonEntranceView_1 = require("../Module/InstanceDungeon/InstanceDungeonEntranceView"),
    InstanceDungeonFailView_1 = require("../Module/InstanceDungeon/InstanceDungeonFailView"),
    InstanceDungeonGuideView_1 = require("../Module/InstanceDungeon/InstanceDungeonGuideView"),
    InstanceDungeonMonsterView_1 = require("../Module/InstanceDungeon/InstanceDungeonMonsterView"),
    InstanceDungeonRewardView_1 = require("../Module/InstanceDungeon/InstanceDungeonRewardView"),
    InstanceDungeonVictoryView_1 = require("../Module/InstanceDungeon/InstanceDungeonVictoryView"),
    InstanceMatchingConfirm_1 = require("../Module/InstanceDungeon/InstanceMatchingConfirm"),
    PowerMagnificationRewardPopView_1 = require("../Module/InstanceDungeon/PowerMagnificationRewardPopView"),
    InteractionHintView_1 = require("../Module/Interaction/View/InteractionHintView"),
    AccessPathPcView_1 = require("../Module/Inventory/Views/AccessPathPcView"),
    DestroyPreviewView_1 = require("../Module/Inventory/Views/DestroyPreviewView"),
    InventoryGiftView_1 = require("../Module/Inventory/Views/InventoryGiftView"),
    InventoryView_1 = require("../Module/Inventory/Views/InventoryView"),
    ItemExpiredAutoConvertTipsView_1 = require("../Module/Inventory/Views/ItemExpiredAutoConvertTipsView"),
    ItemRewardSelectView_1 = require("../Module/Inventory/Views/ItemRewardSelectView"),
    PhantomManageConfigSelectView_1 = require("../Module/Inventory/Views/PhantomManageConfigSelectView"),
    PhantomManageConfigView_1 = require("../Module/Inventory/Views/PhantomManageConfigView"),
    PhantomManageView_1 = require("../Module/Inventory/Views/PhantomManageView"),
    PhantomSmartDiscardPopupView_1 = require("../Module/Inventory/Views/PhantomSmartDiscardPopupView"),
    ItemConvertTipsView_1 = require("../Module/Item/Views/ItemConvertTipsView"),
    ItemTipsView_1 = require("../Module/Item/Views/ItemTipsView"),
    NewItemTipsView_1 = require("../Module/Item/Views/NewItemTipsView"),
    PhantomTipsView_1 = require("../Module/Item/Views/PhantomTipsView"),
    ItemDeliverView_1 = require("../Module/ItemDeliver/Views/ItemDeliverView"),
    CommonExchangeView_1 = require("../Module/ItemExchange/View/CommonExchangeView"),
    ItemHintView_1 = require("../Module/ItemHint/Views/ItemHintView"),
    ItemHintViewNew_1 = require("../Module/ItemHint/Views/ItemHintViewNew"),
    ItemRewardView_1 = require("../Module/ItemHint/Views/ItemRewardView"),
    BattlePassExtraRewardView_1 = require("../Module/ItemReward/View/BattlePassExtraRewardView"),
    CommonRewardView_1 = require("../Module/ItemReward/View/CommonRewardView"),
    CompositeRewardView_1 = require("../Module/ItemReward/View/CompositeRewardView"),
    ExploreRewardView_1 = require("../Module/ItemReward/View/ExploreRewardView"),
    PayRewardView_1 = require("../Module/ItemReward/View/PayRewardView"),
    JoinTeamView_1 = require("../Module/JoinTeam/View/JoinTeamView"),
    CommonKeySettingView_1 = require("../Module/KeySetting/View/CommonKeySettingView"),
    KingShipFailView_1 = require("../Module/KingShip/KingShipFailView"),
    KingShipLoadingView_1 = require("../Module/KingShip/KingShipLoadingView"),
    KingShipMainView_1 = require("../Module/KingShip/KingShipMainView"),
    KingShipPlotView_1 = require("../Module/KingShip/KingShipPlotView"),
    KingShipResultView_1 = require("../Module/KingShip/KingShipResultView"),
    KurotatoActivityOpen_1 = require("../Module/Kurotato/View/Activity/KurotatoActivityOpen"),
    KurotatoLimitedTimeRewardView_1 = require("../Module/Kurotato/View/Activity/KurotatoLimitedTimeRewardView"),
    KurotatoMainView_1 = require("../Module/Kurotato/View/Activity/KurotatoMainView"),
    KurotatoNormalRewardView_1 = require("../Module/Kurotato/View/Activity/KurotatoNormalRewardView"),
    KurotatoAttributeDetailView_1 = require("../Module/Kurotato/View/AttributeDetail/KurotatoAttributeDetailView"),
    KurotatoAttrSelectMainView_1 = require("../Module/Kurotato/View/AttrSelect/KurotatoAttrSelectMainView"),
    KurotatoBoxDropMainView_1 = require("../Module/Kurotato/View/BoxDrop/KurotatoBoxDropMainView"),
    KurotatoEnemyDetailBookMainView_1 = require(
        "../Module/Kurotato/View/EnemyDetailBook/KurotatoEnemyDetailBookMainView"),
    KurotatoHandBookView_1 = require("../Module/Kurotato/View/HandBook/KurotatoHandBookView"),
    KurotatoLevelSelectView_1 = require("../Module/Kurotato/View/KurotatoLevelSelect/KurotatoLevelSelectView"),
    KurotatoTabMainView_1 = require("../Module/Kurotato/View/Overview/KurotatoTabMainView"),
    KurotatoPauseView_1 = require("../Module/Kurotato/View/Pause/KurotatoPauseView"),
    KurotatoPopupSaveView_1 = require("../Module/Kurotato/View/Pause/KurotatoPopupSaveView"),
    KurotatoPopupDetailView_1 = require("../Module/Kurotato/View/PopupDetail/KurotatoPopupDetailView"),
    KurotatoPopupItemDetailView_1 = require("../Module/Kurotato/View/PopupItemDetail/KurotatoPopupItemDetailView"),
    KurotatoRoleSelectView_1 = require("../Module/Kurotato/View/RoleSelect/KurotatoRoleSelectView"),
    KurotatoPopupUnlockRoleView_1 = require("../Module/Kurotato/View/Settlement/KurotatoPopupUnlockRoleView"),
    KurotatoPopupWeaponDetailView_1 = require("../Module/Kurotato/View/Settlement/KurotatoPopupWeaponDetailView"),
    KurotatoSettleView_1 = require("../Module/Kurotato/View/Settlement/KurotatoSettleView"),
    KurotatoContentView_1 = require("../Module/Kurotato/View/Shop/KurotatoContentView"),
    KurotatoShopMainView_1 = require("../Module/Kurotato/View/Shop/KurotatoShopMainView"),
    KurotatoShopOpenTipView_1 = require("../Module/Kurotato/View/Shop/KurotatoShopOpenTipView"),
    WriteLetterView_1 = require("../Module/Letter/View/WriteLetterView"),
    GameplayEnterView_1 = require("../Module/LevelPlay/GameplayView/GameplayEnterView"),
    GameplayFirstPassView_1 = require("../Module/LevelPlay/GameplayView/GameplayFirstPassView"),
    SceneGameplayItemRewardView_1 = require("../Module/LevelPlay/SceneGameplayItemRewardView"),
    LevelUpView_1 = require("../Module/LevelUp/View/LevelUpView"),
    CyberpunkLoadingView_1 = require("../Module/Loading/View/CyberpunkLoadingView"),
    DangoAbyssWorldLoadingView_1 = require("../Module/Loading/View/DangoAbyssWorldLoadingView"),
    LoadingView_1 = require("../Module/Loading/View/LoadingView"),
    RacingBetsLoadingView_1 = require("../Module/Loading/View/RacingBetsLoadingView"),
    RoleLoadingView_1 = require("../Module/Loading/View/RoleLoadingView"),
    LoginAgeTipView_1 = require("../Module/Login/Views/LoginAgeTipView"),
    LoginDubugPlyerNameView_1 = require("../Module/Login/Views/LoginDubugPlyerNameView"),
    LoginOfficialStatusView_1 = require("../Module/Login/Views/LoginOfficialStatusView"),
    LoginOfficialView_1 = require("../Module/Login/Views/LoginOfficialView"),
    LoginQueueTipsView_1 = require("../Module/Login/Views/LoginQueueTipsView"),
    LoginServerView_1 = require("../Module/Login/Views/LoginServerView"),
    LoginStatusView_1 = require("../Module/Login/Views/LoginStatusView"),
    LordChallengeResultView_1 = require("../Module/LordGym/View/LordChallengeResultView"),
    LordGymChallengeFailView_1 = require("../Module/LordGym/View/LordGymChallengeFailView"),
    LordGymChallengeRecordView_1 = require("../Module/LordGym/View/LordGymChallengeRecordView"),
    LordGymDifficultySelectView_1 = require("../Module/LordGym/View/LordGymDifficultySelectView"),
    LordGymEntranceView_1 = require("../Module/LordGym/View/LordGymEntranceView"),
    LordGymFirstBossSelectView_1 = require("../Module/LordGym/View/LordGymFirstBossSelectView"),
    LordGymFirstDifficultySelectView_1 = require("../Module/LordGym/View/LordGymFirstDifficultySelectView"),
    LordGymLoadingView_1 = require("../Module/LordGym/View/LordGymLoadingView"),
    LordGymLordEntranceSelectView_1 = require("../Module/LordGym/View/LordGymLordEntranceSelectView"),
    LordGymSecondBossSelectView_1 = require("../Module/LordGym/View/LordGymSecondBossSelectView"),
    LordGymSecondDifficultySelectView_1 = require("../Module/LordGym/View/LordGymSecondDifficultySelectView"),
    LordGymThird5BossSelectView_1 = require("../Module/LordGym/View/LordGymThird5BossSelectView"),
    LordGymThird5DifficultySelectView_1 = require("../Module/LordGym/View/LordGymThird5DifficultySelectView"),
    LordGymThird5LittleLoadingView_1 = require("../Module/LordGym/View/LordGymThird5LittleLoadingView"),
    LordGymThird5LoadingView_1 = require("../Module/LordGym/View/LordGymThird5LoadingView"),
    LordGymThirdBossSelectView_1 = require("../Module/LordGym/View/LordGymThirdBossSelectView"),
    LordGymThirdDifficultySelectView_1 = require("../Module/LordGym/View/LordGymThirdDifficultySelectView"),
    LordGymUnlockTipView_1 = require("../Module/LordGym/View/LordGymUnlockTipView"),
    MailBoxView_1 = require("../Module/Mail/Views/MailBoxView"),
    MailBindView_1 = require("../Module/MailBind/Views/MailBindView"),
    LevelUpgradeView_1 = require("../Module/Manufacture/Common/LevelUpgradeView"),
    ManufactureHelpRoleView_1 = require("../Module/Manufacture/Common/ManufactureHelpRoleView"),
    RewardPopView_1 = require("../Module/Manufacture/Common/RewardPopView"),
    ComposePopupView_1 = require("../Module/Manufacture/Compose/QuicklyPopup/ComposePopupView"),
    ComposeCarryOnView_1 = require("../Module/Manufacture/Compose/View/ComposeCarryOnView"),
    ComposeRootView_1 = require("../Module/Manufacture/Compose/View/ComposeRootView"),
    ForgingRootView_1 = require("../Module/Manufacture/Forging/View/ForgingRootView"),
    MapRogueMainView_1 = require("../Module/MapRogue/View/Map/MapRogueMainView"),
    MapRogueCommonTipsView_1 = require("../Module/MapRogue/View/MapRogueCommonTipsView"),
    MapRogueExploreEndView_1 = require("../Module/MapRogue/View/MapRogueExploreEndView"),
    MapRogueExploreView_1 = require("../Module/MapRogue/View/MapRogueExploreView"),
    MapRogueFloatTipsView_1 = require("../Module/MapRogue/View/MapRogueFloatTipsView"),
    MapRogueGridEventView_1 = require("../Module/MapRogue/View/MapRogueGridEventView"),
    MapRogueGridTakeView_1 = require("../Module/MapRogue/View/MapRogueGridTakeView"),
    MapRogueRewardView_1 = require("../Module/MapRogue/View/MapRogueRewardView"),
    MarqueeView_1 = require("../Module/Marquee/Views/MarqueeView"),
    ChangeActionTipsView_1 = require("../Module/Menu/KeySettingsView/ChangeActionTipsView"),
    ChangeModeTipsView_1 = require("../Module/Menu/KeySettingsView/ChangeModeTipsView"),
    RepeatKeyTipsView_1 = require("../Module/Menu/KeySettingsView/RepeatKeyTipsView"),
    MenuView_1 = require("../Module/Menu/MenuView"),
    BasicGraphicSettingView_1 = require("../Module/Menu/SubViews/BasicGraphicSetting/BasicGraphicSettingView"),
    BrightnessView_1 = require("../Module/Menu/SubViews/BrightnessView"),
    DeviceInfoView_1 = require("../Module/Menu/SubViews/DeviceInfoView"),
    EyeProtectView_1 = require("../Module/Menu/SubViews/EyeProtect/EyeProtectView"),
    FilterSettingView_1 = require("../Module/Menu/SubViews/FilterSetting/FilterSettingView"),
    LogUploadView_1 = require("../Module/Menu/SubViews/LogUploadView"),
    MenuDetailPopView_1 = require("../Module/Menu/SubViews/MenuDetailPopView"),
    OperationPreferencesView_1 = require("../Module/Menu/SubViews/OperationPreferencesView"),
    ResolutionListView_1 = require("../Module/Menu/SubViews/ResolutionListView"),
    TextLanguageSettingView_1 = require("../Module/Menu/SubViews/TextLanguageSettingView"),
    ToolWindowView_1 = require("../Module/Menu/SubViews/ToolWindowView"),
    VoiceLanguageDownloadView_1 = require("../Module/Menu/SubViews/VoiceLanguageDownloadView"),
    VoiceLanguageSelectView_1 = require("../Module/Menu/SubViews/VoiceLanguageSelectView"),
    VulkanSetView_1 = require("../Module/Menu/SubViews/VulkanSetView"),
    CollectItemView_1 = require("../Module/MingSu/View/CollectItemView"),
    DarkCoastDeliveryLevelUpView_1 = require("../Module/MingSu/View/DarkCoastDeliveryLevelUpView"),
    DarkCoastDeliveryMainView_1 = require("../Module/MingSu/View/DarkCoastDeliveryMainView"),
    LaHaiLuoCollectView_1 = require("../Module/MingSu/View/LaHaiLuoCollectView"),
    MengZhouCollectView_1 = require("../Module/MingSu/View/MengZhouCollectView"),
    MingSuView_1 = require("../Module/MingSu/View/MingSuView"),
    PupuVillageCollectView_1 = require("../Module/MingSu/View/PupuVillageCollectView"),
    PreDownloadView_1 = require("../Module/MobilePredownload/PreDownloadView"),
    MoraleAreaBuffActiveTips_1 = require("../Module/Morale/View/MoraleAreaBuffActiveTips"),
    MoraleAreaInfoView_1 = require("../Module/Morale/View/MoraleAreaInfoView"),
    MoraleAreaProgressTips_1 = require("../Module/Morale/View/MoraleAreaProgressTips"),
    MoraleAreaSumView_1 = require("../Module/Morale/View/MoraleAreaSumView"),
    MoraleBuffActiveTips_1 = require("../Module/Morale/View/MoraleBuffActiveTips"),
    MoraleBuffAddTips_1 = require("../Module/Morale/View/MoraleBuffAddTips"),
    MoraleBuffView_1 = require("../Module/Morale/View/MoraleBuffView"),
    MoralePrompt_1 = require("../Module/Morale/View/MoralePrompt"),
    MotorcycleCountDownView_1 = require("../Module/Motorcycle/CountDown/MotorcycleCountDownView"),
    MotorcycleConditionView_1 = require("../Module/Motorcycle/Develop/View/MotorcycleConditionView"),
    MotorcycleLevelAttrDetailView_1 = require("../Module/Motorcycle/Develop/View/MotorcycleLevelAttrDetailView"),
    MotorcycleLevelUpView_1 = require("../Module/Motorcycle/Develop/View/MotorcycleLevelUpView"),
    MotorcycleRewardPreviewView_1 = require("../Module/Motorcycle/Develop/View/MotorcycleRewardPreviewView"),
    MotorcycleRootView_1 = require("../Module/Motorcycle/Develop/View/MotorcycleRootView"),
    MotorcycleTechTreeDetailView_1 = require("../Module/Motorcycle/Develop/View/MotorcycleTechTreeDetailView"),
    MotorcycleTechTreeLevelDetailView_1 = require(
    "../Module/Motorcycle/Develop/View/MotorcycleTechTreeLevelDetailView"),
    MotorcycleTechTreeSwitchView_1 = require("../Module/Motorcycle/Develop/View/MotorcycleTechTreeSwitchView"),
    MotorcycleDiyDecorationPreviewView_1 = require(
        "../Module/Motorcycle/DIY/View/View/MotorcycleDiyDecorationPreviewView"),
    MotorcycleDiyEditOverviewView_1 = require("../Module/Motorcycle/DIY/View/View/MotorcycleDiyEditOverviewView"),
    MotorcycleDiyEditRootView_1 = require("../Module/Motorcycle/DIY/View/View/MotorcycleDiyEditRootView"),
    MotorcycleDiyImportPresetView_1 = require("../Module/Motorcycle/DIY/View/View/MotorcycleDiyImportPresetView"),
    MotorcycleDiyNameInputView_1 = require("../Module/Motorcycle/DIY/View/View/MotorcycleDiyNameInputView"),
    MotorcycleDiyOverviewView_1 = require("../Module/Motorcycle/DIY/View/View/MotorcycleDiyOverviewView"),
    MotorcycleDiyRootView_1 = require("../Module/Motorcycle/DIY/View/View/MotorcycleDiyRootView"),
    MotorcycleDiySkinView_1 = require("../Module/Motorcycle/DIY/View/View/MotorcycleDiySkinView"),
    MotorcycleDiyStickerPreviewView_1 = require("../Module/Motorcycle/DIY/View/View/MotorcycleDiyStickerPreviewView"),
    MotorcycleMusicDetailView_1 = require("../Module/Motorcycle/MusicPlayer/View/MotorcycleMusicDetailView"),
    MotorcycleMusicPlayerView_1 = require("../Module/Motorcycle/MusicPlayer/View/MotorcycleMusicPlayerView"),
    MotorcycleMusicSortView_1 = require("../Module/Motorcycle/MusicPlayer/View/MotorcycleMusicSortView"),
    MotorMusicNewMusicTips_1 = require("../Module/Motorcycle/MusicPlayer/View/MotorMusicNewMusicTips"),
    MotorRaceSettlementView_1 = require("../Module/Motorcycle/RaceSettlement/MotorRaceSettlementView"),
    MotorcycleTogetherView_1 = require("../Module/MotorcycleTogether/MotorcycleTogetherView"),
    NetworkDetectionSelectServerView_1 = require("../Module/NetworkDetection/NetworkDetectionSelectServerView"),
    NetworkDetectionView_1 = require("../Module/NetworkDetection/NetworkDetectionView"),
    OnlineApplyView_1 = require("../Module/Online/View/OnlineApplyView"),
    OnlineChallengeApplyView_1 = require("../Module/Online/View/OnlineChallengeApplyView"),
    OnlineChallengeStateView_1 = require("../Module/Online/View/OnlineChallengeStateView"),
    OnlineHallView_1 = require("../Module/Online/View/OnlineHallView"),
    OnlineMatchSuccessView_1 = require("../Module/Online/View/OnlineMatchSuccessView"),
    OnlineMultipleApplyView_1 = require("../Module/Online/View/OnlineMultipleApplyView"),
    OnlineProcessView_1 = require("../Module/Online/View/OnlineProcessView"),
    OnlineSearchView_1 = require("../Module/Online/View/OnlineSearchView"),
    OnlineSettingView_1 = require("../Module/Online/View/OnlineSettingView"),
    FreeRunningQteView_1 = require("../Module/PanelQte/View/FreeRunningQteView"),
    FrozenQteView_1 = require("../Module/PanelQte/View/FrozenQteView"),
    InteractQteView_1 = require("../Module/PanelQte/View/InteractQteView"),
    YouHuQteView_1 = require("../Module/PanelQte/View/YouHuQteView"),
    PanoramicPointUnlockTipsView_1 = require("../Module/Panoramic/PanoramicPointUnlockTipsView"),
    BattlePassBuyLevelView_1 = require("../Module/PayShop/BattlePass/BattlePassBuyLevelView"),
    BattlePassFirstOpenView_1 = require("../Module/PayShop/BattlePass/BattlePassFirstOpenView"),
    BattlePassMainView_1 = require("../Module/PayShop/BattlePass/BattlePassMainView"),
    BattlePassPayView_1 = require("../Module/PayShop/BattlePass/BattlePassPayView"),
    BattlePassUnlockView_1 = require("../Module/PayShop/BattlePass/BattlePassUnlockView"),
    BattlePassUpLevelView_1 = require("../Module/PayShop/BattlePass/BattlePassUpLevelView"),
    GameplayExchangePopView_1 = require("../Module/PayShop/GameplayShop/GameplayExchangePopView"),
    MonthCardRewardView_1 = require("../Module/PayShop/MonthCard/MonthCardRewardView"),
    PayShopRootView_1 = require("../Module/PayShop/PayShopRootView"),
    ExchangePopView_1 = require("../Module/PayShop/PopView/Exchange/ExchangePopView"),
    GiftPackageDetailsView_1 = require("../Module/PayShop/PopView/GiftPackage/GiftPackageDetailsView"),
    RogueDungeonEntryView_1 = require("../Module/PermanentRogue/View/RogueDungeonEntryView"),
    RogueEndingCollectionSubView_1 = require("../Module/PermanentRogue/View/RogueEndingCollectionSubView"),
    RogueEndingCollectionView_1 = require("../Module/PermanentRogue/View/RogueEndingCollectionView"),
    RogueIllustratedEventView_1 = require("../Module/PermanentRogue/View/RogueIllustratedEventView"),
    RogueIllustratedMainVIew_1 = require("../Module/PermanentRogue/View/RogueIllustratedMainVIew"),
    RogueResOpenTips_1 = require("../Module/PermanentRogue/View/RogueResOpenTips"),
    RogueResSkillOverView_1 = require("../Module/PermanentRogue/View/RogueResSkillOverView"),
    RogueResSkillTreeView_1 = require("../Module/PermanentRogue/View/RogueResSkillTreeView"),
    RogueResTrialPopView_1 = require("../Module/PermanentRogue/View/RogueResTrialPopView"),
    RogueSeasonMainView_1 = require("../Module/PermanentRogue/View/RogueSeasonMainView"),
    RogueTaskView_1 = require("../Module/PermanentRogue/View/RogueTaskView"),
    RogueTokenIllustratedView_1 = require("../Module/PermanentRogue/View/RogueTokenIllustratedView"),
    PersonalBirthView_1 = require("../Module/Personal/View/PersonalBirthView"),
    PersonalCardView_1 = require("../Module/Personal/View/PersonalCardView"),
    PersonalEditView_1 = require("../Module/Personal/View/PersonalEditView"),
    PersonalOptionView_1 = require("../Module/Personal/View/PersonalOptionView"),
    PersonalPlayerTitleUnLockTipsView_1 = require("../Module/Personal/View/PersonalPlayerTitleUnLockTipsView"),
    PersonalQuickRoleSelectView_1 = require("../Module/Personal/View/PersonalQuickRoleSelectView"),
    PersonalRoleShowView_1 = require("../Module/Personal/View/PersonalRoleShowView"),
    PersonalRootView_1 = require("../Module/Personal/View/PersonalRootView"),
    PhantomManagerConfigEditPopItem_1 = require(
        "../Module/Phantom/PhantomBattle/View/Item/PhantomManagerConfigEditPopItem"),
    PhantomManagerConfigRemovePopItem_1 = require(
        "../Module/Phantom/PhantomBattle/View/Item/PhantomManagerConfigRemovePopItem"),
    PhantomManagerConfigResetPopItem_1 = require(
        "../Module/Phantom/PhantomBattle/View/Item/PhantomManagerConfigResetPopItem"),
    PhantomManagerConfigSharePopItem_1 = require(
        "../Module/Phantom/PhantomBattle/View/Item/PhantomManagerConfigSharePopItem"),
    PhantomBattleFettersObtainView_1 = require("../Module/Phantom/PhantomBattle/View/PhantomBattleFettersObtainView"),
    PhantomBattleFettersView_1 = require("../Module/Phantom/PhantomBattle/View/PhantomBattleFettersView"),
    PhantomInteractEditView_1 = require("../Module/Phantom/PhantomInteract/View/PhantomInteractEditView"),
    PhantomInteractSummonView_1 = require("../Module/Phantom/PhantomInteract/View/PhantomInteractSummonView"),
    VisionAssembleView_1 = require("../Module/Phantom/Vision/View/VisionAssemble/VisionAssembleView"),
    VisionEquipmentView_1 = require("../Module/Phantom/Vision/View/VisionEquipmentView"),
    VisionIntensifyView_1 = require("../Module/Phantom/Vision/View/VisionIntensifyView"),
    VisionLevelUpSettingPopView_1 = require("../Module/Phantom/Vision/View/VisionLevelUpSettingPopView"),
    VisionRecommendView_1 = require("../Module/Phantom/Vision/View/VisionRecommendView"),
    VisionSkinView_1 = require("../Module/Phantom/Vision/View/VisionSkinView"),
    PhantomArenaBattleDamageView_1 = require("../Module/PhantomArena/Battle/View/Bvb/PhantomArenaBattleDamageView"),
    PhantomArenaBattleDetailsView_1 = require("../Module/PhantomArena/Battle/View/Bvb/PhantomArenaBattleDetailsView"),
    PhantomArenaBattleTimeCountTips_1 = require(
        "../Module/PhantomArena/Battle/View/Bvb/PhantomArenaBattleTimeCountTips"),
    PhantomArenaBattleVsView_1 = require("../Module/PhantomArena/Battle/View/Bvb/PhantomArenaBattleVsView"),
    PhantomArenaCoreCardView_1 = require("../Module/PhantomArena/Battle/View/CoreCard/PhantomArenaCoreCardView"),
    PhantomArenaBattleLoading_1 = require("../Module/PhantomArena/Battle/View/PhantomArenaBattleLoading"),
    PhantomArenaBattleView_1 = require("../Module/PhantomArena/Battle/View/PhantomArenaBattleView"),
    PhantomArenaCardBattleLoadingView_1 = require(
        "../Module/PhantomArena/Battle/View/PhantomArenaCardBattleLoadingView"),
    PhantomArenaChangeCardView_1 = require("../Module/PhantomArena/Battle/View/PhantomArenaChangeCardView"),
    PhantomArenaRoleCutInView_1 = require("../Module/PhantomArena/Battle/View/RoleCutIn/PhantomArenaRoleCutInView"),
    PhantomArenaStartView_1 = require("../Module/PhantomArena/Battle/View/Start/PhantomArenaStartView"),
    PhantomArenaBadgeUnlockView_1 = require("../Module/PhantomArena/Common/BadgeUnlock/PhantomArenaBadgeUnlockView"),
    PhantomArenaCardOutlookRewardView_1 = require(
        "../Module/PhantomArena/Common/CardReward/PhantomArenaCardOutlookRewardView"),
    PhantomArenaCardsRewardView_1 = require("../Module/PhantomArena/Common/CardReward/PhantomArenaCardsRewardView"),
    PhantomArenaRoleUnlockView_1 = require("../Module/PhantomArena/Common/RoleUnlock/PhantomArenaRoleUnlockView"),
    CollectCardDetailView_1 = require("../Module/PhantomArena/Prepare/Collect/CollectCardDetailView"),
    PhantomArenaCollectView_1 = require("../Module/PhantomArena/Prepare/Collect/PhantomArenaCollectView"),
    DeckBuilderCardDeleteView_1 = require("../Module/PhantomArena/Prepare/DeckBuilder/DeckBuilderCardDeleteView"),
    DeckBuilderCardInfoView_1 = require("../Module/PhantomArena/Prepare/DeckBuilder/DeckBuilderCardInfoView"),
    DeckBuilderQuicklyBuildView_1 = require("../Module/PhantomArena/Prepare/DeckBuilder/DeckBuilderQuicklyBuildView"),
    PhantomArenaDeckDetailView_1 = require("../Module/PhantomArena/Prepare/DeckDetail/PhantomArenaDeckDetailView"),
    PhantomArenaActivityOpen_1 = require("../Module/PhantomArena/Prepare/Entrance/PhantomArenaActivityOpen"),
    PhantomArenaBattleResultView_1 = require("../Module/PhantomArena/Prepare/Entrance/PhantomArenaBattleResultView"),
    PhantomArenaEntranceShopMainView_1 = require(
        "../Module/PhantomArena/Prepare/Entrance/PhantomArenaEntranceShopMainView"),
    PhantomArenaEntranceView_1 = require("../Module/PhantomArena/Prepare/Entrance/PhantomArenaEntranceView"),
    PhantomArenaHelpView_1 = require("../Module/PhantomArena/Prepare/Entrance/PhantomArenaHelpView"),
    PhantomArenaMasterInfoView_1 = require("../Module/PhantomArena/Prepare/Entrance/PhantomArenaMasterInfoView"),
    PhantomArenaMatchView_1 = require("../Module/PhantomArena/Prepare/Entrance/PhantomArenaMatchView"),
    PhantomArenaRewardView_1 = require("../Module/PhantomArena/Prepare/Entrance/PhantomArenaRewardView"),
    PhantomArenaMainView_1 = require("../Module/PhantomArena/Prepare/PhantomArenaMainView"),
    PhoneMsgFilters_1 = require("../Module/PhoneMessage/View/PhoneMsgFilters"),
    PhoneMsgPanelViewBig_1 = require("../Module/PhoneMessage/View/PhoneMsgPanelViewBig"),
    PhoneMsgPanelViewSmall_1 = require("../Module/PhoneMessage/View/PhoneMsgPanelViewSmall"),
    PhoneMsgSettingView_1 = require("../Module/PhoneMessage/View/PhoneMsgSettingView"),
    PhoneMsgTipViewA_1 = require("../Module/PhoneMessage/View/PhoneMsgTipViewA"),
    PhoneMsgTipViewB_1 = require("../Module/PhoneMessage/View/PhoneMsgTipViewB"),
    PhoneMsgTipViewC_1 = require("../Module/PhoneMessage/View/PhoneMsgTipViewC"),
    PhonographNewMusicView_1 = require("../Module/Phonograph/View/PhonographNewMusicView"),
    PhonographView_1 = require("../Module/Phonograph/View/PhonographView"),
    FightPhotographView_1 = require("../Module/Photograph/View/FightPhotographView"),
    FightPhotoResultView_1 = require("../Module/Photograph/View/FightPhotoResultView"),
    FightPhotoSaveView_1 = require("../Module/Photograph/View/FightPhotoSaveView"),
    PhotographSetupView_1 = require("../Module/Photograph/View/PhotographSetupView"),
    PhotographView_1 = require("../Module/Photograph/View/PhotographView"),
    PhotoSaveView_1 = require("../Module/Photograph/View/PhotoSaveView"),
    CaptureCollectView_1 = require("../Module/PhotographQuick/View/CaptureCollectView"),
    PilotThrowView_1 = require("../Module/PilotThrow/View/PilotThrowView"),
    AdmissionStudentCardView_1 = require("../Module/Plot/PlotView/AdmissionStudentCardView"),
    ChatPopView_1 = require("../Module/Plot/PlotView/ChatPopView"),
    MusicSubtitleView_1 = require("../Module/Plot/PlotView/MusicSubtitleView"),
    PlotHintView_1 = require("../Module/Plot/PlotView/PlotHintView"),
    PlotLogoView_1 = require("../Module/Plot/PlotView/PlotLogoView"),
    PlotPhotoView_1 = require("../Module/Plot/PlotView/PlotPhotoView"),
    PlotReviewView_1 = require("../Module/Plot/PlotView/PlotReviewView"),
    PlotTransitionView_1 = require("../Module/Plot/PlotView/PlotTransitionView"),
    PlotView_1 = require("../Module/Plot/PlotView/PlotView"),
    PlotViewHud_1 = require("../Module/Plot/PlotView/PlotViewHud"),
    SummaryPopView_1 = require("../Module/Plot/PlotView/SummaryPopView"),
    TransitionPopupView_1 = require("../Module/Plot/PlotView/TransitionPopupView"),
    VideoPromptView_1 = require("../Module/Plot/PlotView/VideoPromptView"),
    PowerView_1 = require("../Module/Power/PowerView"),
    CommonQteContinuousClickView_1 = require("../Module/Qte/View/CommonQteContinuousClickView"),
    CommonQteLongPressView_1 = require("../Module/Qte/View/CommonQteLongPressView"),
    CommonQteNoIconLongPressView_1 = require("../Module/Qte/View/CommonQteNoIconLongPressView"),
    CommonQteNoIconSingleClickView_1 = require("../Module/Qte/View/CommonQteNoIconSingleClickView"),
    CommonQteSingleClickView_1 = require("../Module/Qte/View/CommonQteSingleClickView"),
    QuestMultiLineTipsView_1 = require("../Module/QuestMultiLine/View/QuestMultiLineTipsView"),
    QuestMultiLineView_1 = require("../Module/QuestMultiLine/View/QuestMultiLineView"),
    NewMissionTips_1 = require("../Module/QuestNew/View/NewMissionTips"),
    QuestHintView_1 = require("../Module/QuestNew/View/QuestHintView"),
    QuestLockPreview_1 = require("../Module/QuestNew/View/QuestLockPreview"),
    QuestView_1 = require("../Module/QuestNew/View/QuestView"),
    QuestReviewDetailView_1 = require("../Module/QuestReview/View/DetailView/QuestReviewDetailView"),
    QuestReviewMainView_1 = require("../Module/QuestReview/View/MainView/QuestReviewMainView"),
    QuestReviewTipsView_1 = require("../Module/QuestReview/View/TipsView/QuestReviewTipsView"),
    QuestTreeAvailableListView_1 = require("../Module/QuestTree/View/AvailableListView/QuestTreeAvailableListView"),
    QuestTreeChapterView_1 = require("../Module/QuestTree/View/ChapterView/QuestTreeChapterView"),
    QuestTreeNodeDetailView_1 = require("../Module/QuestTree/View/DetailView/QuestTreeNodeDetailView"),
    QuestTreeNodeImageView_1 = require("../Module/QuestTree/View/DetailView/QuestTreeNodeImageView"),
    QuestTreeMainView_1 = require("../Module/QuestTree/View/MainView/QuestTreeMainView"),
    BattleQuickHackView_1 = require("../Module/QuickHack/View/BattleQuickHackView"),
    CommonQuickHackView_1 = require("../Module/QuickHack/View/CommonQuickHackView"),
    QuickHackCameraControlView_1 = require("../Module/QuickHack/View/QuickHackCameraControlView"),
    RacingBetsActivityRewardView_1 = require("../Module/RacingBets/View/RacingBetsActivityRewardView"),
    RacingBetsBetFailTip_1 = require("../Module/RacingBets/View/RacingBetsBetFailTip"),
    RacingBetsBetSuccessTip_1 = require("../Module/RacingBets/View/RacingBetsBetSuccessTip"),
    RacingBetsBettingView_1 = require("../Module/RacingBets/View/RacingBetsBettingView"),
    RacingBetsDangoActivityOpenTips_1 = require("../Module/RacingBets/View/RacingBetsDangoActivityOpenTips"),
    RacingBetsDangoFrameTipView_1 = require("../Module/RacingBets/View/RacingBetsDangoFrameTipView"),
    RacingBetsDangoSkillTip_1 = require("../Module/RacingBets/View/RacingBetsDangoSkillTip"),
    RacingBetsDangoSkillView_1 = require("../Module/RacingBets/View/RacingBetsDangoSkillView"),
    RacingBetsDangoTerrainView_1 = require("../Module/RacingBets/View/RacingBetsDangoTerrainView"),
    RacingBetsDungeonBeginTip_1 = require("../Module/RacingBets/View/RacingBetsDungeonBeginTip"),
    RacingBetsDungeonResultView_1 = require("../Module/RacingBets/View/RacingBetsDungeonResultView"),
    RacingBetsGamePlayerPreviewView_1 = require("../Module/RacingBets/View/RacingBetsGamePlayerPreviewView"),
    RacingBetsGamePlayView_1 = require("../Module/RacingBets/View/RacingBetsGamePlayView"),
    RacingBetsHistoryView_1 = require("../Module/RacingBets/View/RacingBetsHistoryView"),
    RacingBetsMainView_1 = require("../Module/RacingBets/View/RacingBetsMainView"),
    RacingBetsMatchTableView_1 = require("../Module/RacingBets/View/RacingBetsMatchTableView"),
    RacingBetsRankView_1 = require("../Module/RacingBets/View/RacingBetsRankView"),
    RacingBetsRewardView_1 = require("../Module/RacingBets/View/RacingBetsRewardView"),
    RacingBetsSpecialTip_1 = require("../Module/RacingBets/View/RacingBetsSpecialTip"),
    RacingBetsTerrainTip_1 = require("../Module/RacingBets/View/RacingBetsTerrainTip"),
    RecommendQualityView_1 = require("../Module/RecommendQuality/View/RecommendQualityView"),
    NetWorkConfirmBoxView_1 = require("../Module/ReConnect/View/NetWorkConfirmBoxView"),
    NetWorkMaskView_1 = require("../Module/ReConnect/View/NetWorkMaskView"),
    PlayStationNetWorkMaskView_1 = require("../Module/ReConnect/View/PlayStationNetWorkMaskView"),
    ReportView_1 = require("../Module/Report/View/ReportView"),
    ResDownLoadLoadingView_1 = require("../Module/ResDownLoad/ResDownLoadLoadingView"),
    ResDownLoadMeOutOfMemoryView_1 = require("../Module/ResDownLoad/ResDownLoadMeOutOfMemoryView"),
    ResDownLoadView_1 = require("../Module/ResDownLoad/ResDownLoadView"),
    RogueBattleBuyRoleView_1 = require("../Module/RogueBattle/View/RogueBattleBuyRoleView"),
    RogueBattleEnvironmentBuffView_1 = require("../Module/RogueBattle/View/RogueBattleEnvironmentBuffView"),
    RogueBattleFallbackView_1 = require("../Module/RogueBattle/View/RogueBattleFallbackView"),
    RogueBattleLinkUnlockView_1 = require("../Module/RogueBattle/View/RogueBattleLinkUnlockView"),
    RogueBattleMapHelpView_1 = require("../Module/RogueBattle/View/RogueBattleMapHelpView"),
    RogueBattleMapSummaryView_1 = require("../Module/RogueBattle/View/RogueBattleMapSummaryView"),
    RogueBattlePhantomSelectView_1 = require("../Module/RogueBattle/View/RogueBattlePhantomSelectView"),
    RogueBattleRandomEventView_1 = require("../Module/RogueBattle/View/RogueBattleRandomEventView"),
    RogueBattleRoleAffiixDetailView_1 = require("../Module/RogueBattle/View/RogueBattleRoleAffiixDetailView"),
    RogueBattleRoleBuffSelectView_1 = require("../Module/RogueBattle/View/RogueBattleRoleBuffSelectView"),
    RogueBattleRoleStarUpView_1 = require("../Module/RogueBattle/View/RogueBattleRoleStarUpView"),
    RogueBattleSelectTokenView_1 = require("../Module/RogueBattle/View/RogueBattleSelectTokenView"),
    RogueBattleSettleView_1 = require("../Module/RogueBattle/View/RogueBattleSettleView"),
    RogueBattleShopView_1 = require("../Module/RogueBattle/View/RogueBattleShopView"),
    RogueBattleSummaryView_1 = require("../Module/RogueBattle/View/RogueBattleSummaryView"),
    RogueBattleTeamEditView_1 = require("../Module/RogueBattle/View/RogueBattleTeamEditView"),
    RogueBattleTeamRoleSelectView_1 = require("../Module/RogueBattle/View/RogueBattleTeamRoleSelectView"),
    RogueBattleTokenSelectResultView_1 = require("../Module/RogueBattle/View/RogueBattleTokenSelectResultView"),
    RoguelikeAchieveView_1 = require("../Module/Roguelike/View/Achieve/RoguelikeAchieveView"),
    RoguelikeBossChallengeBuffDetailView_1 = require(
        "../Module/Roguelike/View/BossChallenge/RoguelikeBossChallengeBuffDetailView"),
    RoguelikeBossChallengeView_1 = require("../Module/Roguelike/View/BossChallenge/RoguelikeBossChallengeView"),
    CommonSelectResultView_1 = require("../Module/Roguelike/View/CommonSelectResultView"),
    CommonSelectView_1 = require("../Module/Roguelike/View/CommonSelectView"),
    RoguelikeEntranceView_1 = require("../Module/Roguelike/View/Entrance/RoguelikeEntranceView"),
    EventResultView_1 = require("../Module/Roguelike/View/EventResultView"),
    PhantomReplaceView_1 = require("../Module/Roguelike/View/PhantomReplaceView"),
    PhantomSelectResultView_1 = require("../Module/Roguelike/View/PhantomSelectResultView"),
    PhantomSelectView_1 = require("../Module/Roguelike/View/PhantomSelectView"),
    RoguelikePhantomNewUnlockView_1 = require("../Module/Roguelike/View/PhantomUnlock/RoguelikePhantomNewUnlockView"),
    RogueCharacterRoomSelectView_1 = require("../Module/Roguelike/View/RogueCharacterRoomSelectView"),
    RogueInfoView_1 = require("../Module/Roguelike/View/RogueInfoView"),
    RoguelikeAchievementView_1 = require("../Module/Roguelike/View/RoguelikeAchievementView"),
    RoguelikeActivityView_1 = require("../Module/Roguelike/View/RoguelikeActivityView"),
    RoguelikeBlackFlowerPreviewView_1 = require("../Module/Roguelike/View/RoguelikeBlackFlowerPreviewView"),
    RoguelikeExitTips_1 = require("../Module/Roguelike/View/RoguelikeExitTips"),
    RoguelikeInstanceEntrySelectView_1 = require("../Module/Roguelike/View/RoguelikeInstanceEntrySelectView"),
    RoguelikeMemoryPlaceView_1 = require("../Module/Roguelike/View/RoguelikeMemoryPlaceView"),
    RoguelikeRandomEventView_1 = require("../Module/Roguelike/View/RoguelikeRandomEventView"),
    RoguelikeRoleAffixDetailView_1 = require("../Module/Roguelike/View/RoguelikeRoleAffixDetailView"),
    RoguelikeSelectRoleView_1 = require("../Module/Roguelike/View/RoguelikeSelectRoleView"),
    RoguelikeSelectSpecialView_1 = require("../Module/Roguelike/View/RoguelikeSelectSpecialView"),
    RoguelikeSettleView_1 = require("../Module/Roguelike/View/RoguelikeSettleView"),
    RoguelikeShop_1 = require("../Module/Roguelike/View/RoguelikeShop"),
    RoguelikeSkillOverView_1 = require("../Module/Roguelike/View/RoguelikeSkillOverView"),
    RoguelikeSkillView_1 = require("../Module/Roguelike/View/RoguelikeSkillView"),
    RoguelikeSpecialDetailView_1 = require("../Module/Roguelike/View/RoguelikeSpecialDetailView"),
    RoguelikeTokenOverView_1 = require("../Module/Roguelike/View/RoguelikeTokenOverView"),
    RoleBuffSelectView_1 = require("../Module/Roguelike/View/RoleBuffSelectView"),
    RoleReplaceView_1 = require("../Module/Roguelike/View/RoleReplaceView"),
    RoleSelectResultView_1 = require("../Module/Roguelike/View/RoleSelectResultView"),
    RougelikeUnlockTips_1 = require("../Module/Roguelike/View/RougelikeUnlockTips"),
    RoleHandBookRootView_1 = require("../Module/RoleHandBook/RoleHandBookRootView"),
    RoleLangCustomView_1 = require("../Module/RoleLangCustomModel/View/RoleLangCustomView"),
    RoleLangRemoveView_1 = require("../Module/RoleLangCustomModel/View/RoleLangRemoveView"),
    GuYingXiongKaiView_1 = require("../Module/RoleMorph/view/GuYingXiongKaiView"),
    LiuLiDaoLingView_1 = require("../Module/RoleMorph/view/LiuLiDaoLingView"),
    MultiTeamRoleSelectView_1 = require("../Module/RoleSelect/MultiTeamRoleSelectView"),
    QuickRoleSelectView_1 = require("../Module/RoleSelect/QuickRoleSelectView"),
    TeamRoleSelectView_1 = require("../Module/RoleSelect/TeamRoleSelectView"),
    TeamSceneRoleSelectView_1 = require("../Module/RoleSelect/TeamSceneRoleSelectView"),
    RoleElementView_1 = require("../Module/RoleUi/MainRole/RoleElementView"),
    RoleGenderChangeView_1 = require("../Module/RoleUi/MainRole/RoleGenderChangeView"),
    RoleBreachSuccessView_1 = require("../Module/RoleUi/RoleBreach/RoleBreachSuccessView"),
    RoleBreachView_1 = require("../Module/RoleUi/RoleBreach/RoleBreachView"),
    RoleDevRootView_1 = require("../Module/RoleUi/RoleDev/View/RoleDevRootView"),
    RoleDevelopWorldDropEnoughTipsView_1 = require(
        "../Module/RoleUi/RoleDevelop/RoleDevelopWorldDropEnoughTips/RoleDevelopWorldDropEnoughTipsView"),
    RoleDevelopRootView_1 = require("../Module/RoleUi/RoleDevelop/View/RoleDevelopRootView"),
    RoleDevelopSelectTargetView_1 = require("../Module/RoleUi/RoleDevelop/View/RoleDevelopSelectTargetView"),
    RoleFavorHintView_1 = require("../Module/RoleUi/RoleFavor/RoleFavorHintView"),
    RoleFavorInfoView_1 = require("../Module/RoleUi/RoleFavor/RoleFavorInfoView"),
    RoleBreakPreviewView_1 = require("../Module/RoleUi/RoleLevel/RoleBreakPreviewView"),
    RoleLevelUpSuccessAttributeView_1 = require("../Module/RoleUi/RoleLevel/RoleLevelUpSuccessAttributeView"),
    RoleLevelUpSuccessEffectView_1 = require("../Module/RoleUi/RoleLevel/RoleLevelUpSuccessEffectView"),
    RoleLevelUpView_1 = require("../Module/RoleUi/RoleLevel/RoleLevelUpView"),
    RoleRootView_1 = require("../Module/RoleUi/RoleRootView"),
    FormationRoleSkillBranchPopView_1 = require("../Module/RoleUi/RoleSkill/FormationRoleSkillBranchPopView"),
    RoleSkillInputView_1 = require("../Module/RoleUi/RoleSkill/RoleSkillInputView"),
    RoleSkillMergeView_1 = require("../Module/RoleUi/RoleSkill/RoleSkillMergeView"),
    RoleSkillTreeInfoView_1 = require("../Module/RoleUi/RoleSkill/RoleSkillTreeInfoView"),
    RoleTagDetailView_1 = require("../Module/RoleUi/RoleTag/RoleTagDetailView"),
    RoleNewJoinTipView_1 = require("../Module/RoleUi/View/RoleNewJoinTipView"),
    RoleNewJoinView_1 = require("../Module/RoleUi/View/RoleNewJoinView"),
    RoleSelectionView_1 = require("../Module/RoleUi/View/RoleSelectionView"),
    RouletteAssemblyView_1 = require("../Module/Roulette/View/RouletteAssemblyView"),
    RouletteMainView_1 = require("../Module/Roulette/View/RouletteMainView"),
    SdkEnterTipsView_1 = require("../Module/SdkUI/Views/SdkEnterTipsView"),
    SdkLoadPopUpView_1 = require("../Module/SdkUI/Views/SdkLoadPopUpView"),
    SdkLoginView_1 = require("../Module/SdkUI/Views/SdkLoginView"),
    SdkMailView_1 = require("../Module/SdkUI/Views/SdkMailView"),
    SdkPayProductInformationView_1 = require("../Module/SdkUI/Views/SdkPayProductInformationView"),
    SdkTipsMiddlePopUpView_1 = require("../Module/SdkUI/Views/SdkTipsMiddlePopUpView"),
    SdkTipsPopUpView_1 = require("../Module/SdkUI/Views/SdkTipsPopUpView"),
    PlotSubtitleView_1 = require("../Module/Sequence/Subtitle/PlotSubtitleView"),
    SheriffErrorView_1 = require("../Module/Sheriff/View/Map/SheriffErrorView"),
    SheriffAnalysisResultPop_1 = require("../Module/Sheriff/View/SheriffAnalysisResultPop"),
    SheriffArrestPopupView_1 = require("../Module/Sheriff/View/SheriffArrestPopupView"),
    SheriffCriminalIdentityConfirmedView_1 = require("../Module/Sheriff/View/SheriffCriminalIdentityConfirmedView"),
    SheriffMainView_1 = require("../Module/Sheriff/View/SheriffMainView"),
    SheriffReportPop_1 = require("../Module/Sheriff/View/SheriffReportPop"),
    SheriffShowClueViewPop_1 = require("../Module/Sheriff/View/SheriffShowClueViewPop"),
    SheriffStartTrackPopupView_1 = require("../Module/Sheriff/View/SheriffStartTrackPopupView"),
    SheriffShopView_1 = require("../Module/Sheriff/View/Shop/SheriffShopView"),
    ShipTogetherView_1 = require("../Module/Ship/ShipTogetherView"),
    ShipTowerBuffView_1 = require("../Module/ShipTower/View/ShipTowerBuffView"),
    ShipTowerCountDownView_1 = require("../Module/ShipTower/View/ShipTowerCountDownView"),
    ShipTowerCoverView_1 = require("../Module/ShipTower/View/ShipTowerCoverView"),
    ShipTowerDescView_1 = require("../Module/ShipTower/View/ShipTowerDescView"),
    ShipTowerFightFinishView_1 = require("../Module/ShipTower/View/ShipTowerFightFinishView"),
    ShipTowerGetBuffView_1 = require("../Module/ShipTower/View/ShipTowerGetBuffView"),
    ShipTowerLevelInfoView_1 = require("../Module/ShipTower/View/ShipTowerLevelInfoView"),
    ShipTowerLoadingView_1 = require("../Module/ShipTower/View/ShipTowerLoadingView"),
    ShipTowerMonsterDescView_1 = require("../Module/ShipTower/View/ShipTowerMonsterDescView"),
    ShipTowerPassBuffShowView_1 = require("../Module/ShipTower/View/ShipTowerPassBuffShowView"),
    ShipTowerRecordView_1 = require("../Module/ShipTower/View/ShipTowerRecordView"),
    ShipTowerResetView_1 = require("../Module/ShipTower/View/ShipTowerResetView"),
    ShipTowerReviewView_1 = require("../Module/ShipTower/View/ShipTowerReviewView"),
    ShipTowerRewardView_1 = require("../Module/ShipTower/View/ShipTowerRewardView"),
    ShipTowerShowBuffView_1 = require("../Module/ShipTower/View/ShipTowerShowBuffView"),
    ShipTowerTeamRecommendView_1 = require("../Module/ShipTower/View/ShipTowerTeamRecommendView"),
    ShipTowerView_1 = require("../Module/ShipTower/View/ShipTowerView"),
    ShipTowerWelcomeView_1 = require("../Module/ShipTower/View/ShipTowerWelcomeView"),
    ShopView_1 = require("../Module/Shop/ShopView"),
    MoonTogetherInviteView_1 = require("../Module/Shower/MoonTogether/MoonTogetherInviteView"),
    MoonTogetherMainView_1 = require("../Module/Shower/MoonTogether/MoonTogetherMainView"),
    ShowerInviteView_1 = require("../Module/Shower/View/ShowerInviteView"),
    ShowerMainView_1 = require("../Module/Shower/View/ShowerMainView"),
    SignalDecodeViewV2_1 = require("../Module/SignalDecode/View/New/SignalDecodeViewV2"),
    EquipBuffItemDetailView_1 = require("../Module/Skin/EquipBuffItemDetailView"),
    FlySkinBuyDetailView_1 = require("../Module/Skin/FlySkinBuyDetailView"),
    FlySkinObtainView_1 = require("../Module/Skin/FlySkinObtainView"),
    FlySkinShowView_1 = require("../Module/Skin/FlySkinShowView"),
    MotorSkinBuyDetailView_1 = require("../Module/Skin/MotorSkinBuyDetailView"),
    RoleOrnamentShowView_1 = require("../Module/Skin/RoleOrnamentShowView"),
    SkinBuyDetailView_1 = require("../Module/Skin/SkinBuyDetailView"),
    SkinObtainView_1 = require("../Module/Skin/SkinObtainView"),
    SkinRootView_1 = require("../Module/Skin/SkinRootView"),
    SkinShowView_1 = require("../Module/Skin/SkinShowView"),
    SlidingBlocksLoadingView_1 = require("../Module/SlidingBlocks/View/SlidingBlocksLoadingView"),
    SlidingBlocksSettlementView_1 = require("../Module/SlidingBlocks/View/SlidingBlocksSettlementView"),
    SlidingBlocksView_1 = require("../Module/SlidingBlocks/View/SlidingBlocksView"),
    SoundAreaPlayTips_1 = require("../Module/SoundArea/SoundAreaPlayTips"),
    SpecialTransitionView_1 = require("../Module/SpecialTransition/SpecialTransitionView"),
    SubPackageDownLoadClearTipsView_1 = require("../Module/SubPackage/View/SubPackageDownLoadClearTipsView"),
    SubPackageDownLoadFreeSpaceTipsView_1 = require("../Module/SubPackage/View/SubPackageDownLoadFreeSpaceTipsView"),
    SubPackageDownLoadMobileClearPopView_1 = require("../Module/SubPackage/View/SubPackageDownLoadMobileClearPopView"),
    SubPackageDownLoadView_1 = require("../Module/SubPackage/View/SubPackageDownLoadView"),
    SurvivorsTabMainView_1 = require("../Module/SurvivorsRogue/Detail/SurvivorsTabMainView"),
    SurvivorsWeaponAttributeView_1 = require("../Module/SurvivorsRogue/Detail/SurvivorsWeaponAttributeView"),
    SurvivorsAttributeDetailView_1 = require("../Module/SurvivorsRogue/External/View/SurvivorsAttributeDetailView"),
    SurvivorsCardTipsView_1 = require("../Module/SurvivorsRogue/External/View/SurvivorsCardTipsView"),
    SurvivorsHandbookView_1 = require("../Module/SurvivorsRogue/External/View/SurvivorsHandbookView"),
    SurvivorsLevelDetailView_1 = require("../Module/SurvivorsRogue/External/View/SurvivorsLevelDetailView"),
    SurvivorsRogueMainView_1 = require("../Module/SurvivorsRogue/External/View/SurvivorsRogueMainView"),
    SurvivorsRogueRewardView_1 = require("../Module/SurvivorsRogue/External/View/SurvivorsRogueRewardView"),
    SurvivorsRogueSettleExternalView_1 = require(
        "../Module/SurvivorsRogue/External/View/SurvivorsRogueSettleExternalView"),
    SurvivorsTalentTreeView_1 = require("../Module/SurvivorsRogue/External/View/SurvivorsTalentTreeView"),
    SurvivorsTalentUnlockView_1 = require("../Module/SurvivorsRogue/External/View/SurvivorsTalentUnlockView"),
    SurvivorsTeamEditView_1 = require("../Module/SurvivorsRogue/External/View/SurvivorsTeamEditView"),
    SurvivorsWeaponUnlockView_1 = require("../Module/SurvivorsRogue/External/View/SurvivorsWeaponUnlockView"),
    SurvivorsRogueEvolveView_1 = require("../Module/SurvivorsRogue/RogueFlow/View/SurvivorsRogueEvolveView"),
    SurvivorsRogueExitView_1 = require("../Module/SurvivorsRogue/RogueFlow/View/SurvivorsRogueExitView"),
    SurvivorsRogueGeneralObtainView_1 = require(
        "../Module/SurvivorsRogue/RogueFlow/View/SurvivorsRogueGeneralObtainView"),
    SurvivorsRogueSettleView_1 = require("../Module/SurvivorsRogue/RogueFlow/View/SurvivorsRogueSettleView"),
    SurvivorsRogueShopView_1 = require("../Module/SurvivorsRogue/RogueFlow/View/SurvivorsRogueShopView"),
    TermExplanationView_1 = require("../Module/TermExplanation/View/TermExplanationView"),
    TimeOfDayView_1 = require("../Module/TimeOfDay/TimeOfDayView"),
    TimeOfDayLoadingView_1 = require("../Module/TimeOfDay/Views/TimeOfDayLoadingView"),
    TimeOfDaySecondView_1 = require("../Module/TimeOfDay/Views/TimeOfDaySecondView"),
    TowerDefenseRankView_1 = require("../Module/TowerDefence/Rank/TowerDefenseRankView"),
    TowerDefenceInBattleTips_1 = require("../Module/TowerDefence/View/TowerDefenceInBattleTips"),
    TowerDefencePhantomView_1 = require("../Module/TowerDefence/View/TowerDefencePhantomView"),
    TowerDefenceWaveTipView_1 = require("../Module/TowerDefence/View/TowerDefenceWaveTipView"),
    TowerApplyFloorDataView_1 = require("../Module/TowerDetailUi/View/TowerApplyFloorDataView"),
    TowerDetailInfomationView_1 = require("../Module/TowerDetailUi/View/TowerDetailInfomationView"),
    TowerFloorDetailView_1 = require("../Module/TowerDetailUi/View/TowerFloorDetailView"),
    TowerFloorView_1 = require("../Module/TowerDetailUi/View/TowerFloorView"),
    TowerGuideView_1 = require("../Module/TowerDetailUi/View/TowerGuideView"),
    TowerNormalView_1 = require("../Module/TowerDetailUi/View/TowerNormalView"),
    TowerRecommendView_1 = require("../Module/TowerDetailUi/View/TowerRecommendView"),
    TowerResetView_1 = require("../Module/TowerDetailUi/View/TowerResetView"),
    TowerReviewView_1 = require("../Module/TowerDetailUi/View/TowerReviewView"),
    TowerRewardView_1 = require("../Module/TowerDetailUi/View/TowerRewardView"),
    TowerUnlockView_1 = require("../Module/TowerDetailUi/View/TowerUnlockView"),
    TowerVariationView_1 = require("../Module/TowerDetailUi/View/TowerVariationView"),
    TrapDefenseFixedRewardView_1 = require("../Module/TrapDefense/View/FixedReward/TrapDefenseFixedRewardView"),
    TrapDefenseMainLevelView_1 = require("../Module/TrapDefense/View/LevelMode/TrapDefenseMainLevelView"),
    TrapDefenseRougeLevelView_1 = require("../Module/TrapDefense/View/LevelMode/TrapDefenseRougeLevelView"),
    TrapDefenseMonsterView_1 = require("../Module/TrapDefense/View/Monster/TrapDefenseMonsterView"),
    TrapDefenseRewardView_1 = require("../Module/TrapDefense/View/Reward/TrapDefenseRewardView"),
    TrapDefenseShopView_1 = require("../Module/TrapDefense/View/Shop/TrapDefenseShopView"),
    TrapDefenseTalentTreeView_1 = require("../Module/TrapDefense/View/Talent/TrapDefenseTalentTreeView"),
    TrapDefenseBdBuffGetView_1 = require("../Module/TrapDefense/View/TrapDefenseBdBuffGetView"),
    TrapDefenseBdBuffSelectView_1 = require("../Module/TrapDefense/View/TrapDefenseBdBuffSelectView"),
    TrapDefenseBdBuffStrengthenView_1 = require("../Module/TrapDefense/View/TrapDefenseBdBuffStrengthenView"),
    TrapDefenseBdQualityView_1 = require("../Module/TrapDefense/View/TrapDefenseBdQualityView"),
    TrapDefenseBdSumView_1 = require("../Module/TrapDefense/View/TrapDefenseBdSumView"),
    TrapDefenseBuildingDevelopBranchSelectView_1 = require(
        "../Module/TrapDefense/View/TrapDefenseBuildingDevelopBranchSelectView"),
    TrapDefenseBuildingDevelopMainView_1 = require("../Module/TrapDefense/View/TrapDefenseBuildingDevelopMainView"),
    TrapDefenseBuildingDevelopPreviewView_1 = require(
        "../Module/TrapDefense/View/TrapDefenseBuildingDevelopPreviewView"),
    TrapDefenseBuildingGangsInfoView_1 = require("../Module/TrapDefense/View/TrapDefenseBuildingGangsInfoView"),
    TrapDefenseBuildingMachineInfoView_1 = require("../Module/TrapDefense/View/TrapDefenseBuildingMachineInfoView"),
    TrapDefenseMainView_1 = require("../Module/TrapDefense/View/TrapDefenseMainView"),
    TrapDefenseMapView_1 = require("../Module/TrapDefense/View/TrapDefenseMapView"),
    TrapDefensePauseView_1 = require("../Module/TrapDefense/View/TrapDefensePauseView"),
    TrapDefenseResultView_1 = require("../Module/TrapDefense/View/TrapDefenseResultView"),
    TrapDefenseTransitionView_1 = require("../Module/TrapDefense/View/TrapDefenseTransitionView"),
    TutorialView_1 = require("../Module/Tutorial/TutorialView"),
    UidView_1 = require("../Module/UidShow/UidView"),
    VideoView_1 = require("../Module/Video/VideoView"),
    VillageInfrBuildInfoView_1 = require("../Module/VillageInfr/View/BuildInfo/VillageInfrBuildInfoView"),
    VillageInfrBuildFinishTipView_1 = require("../Module/VillageInfr/View/FinishTip/VillageInfrBuildFinishTipView"),
    VillageInfrMainView_1 = require("../Module/VillageInfr/View/Main/VillageInfrMainView"),
    VillageInfrTaskMainView_1 = require("../Module/VillageInfr/View/Task/VillageInfrTaskMainView"),
    VillageInfrNewTipsView_1 = require("../Module/VillageInfr/View/Tips/VillageInfrNewTipsView"),
    VillageInfrWorldBuildView_1 = require("../Module/VillageInfr/View/WorldBuild/VillageInfrWorldBuildView"),
    VolumeView_1 = require("../Module/Volume/VolumeView"),
    WeaponBreachSuccessView_1 = require("../Module/Weapon/Breach/WeaponBreachSuccessView"),
    WeaponPreviewView_1 = require("../Module/Weapon/Preview/WeaponPreviewView"),
    WeaponResonanceSuccessView_1 = require("../Module/Weapon/Reasonance/WeaponResonanceSuccessView"),
    WeaponReplaceView_1 = require("../Module/Weapon/Replace/WeaponReplaceView"),
    WeaponRootView_1 = require("../Module/Weapon/WeaponRootView"),
    WeatherCentralMainView_1 = require("../Module/WeatherCentral/WeatherCentralMainView"),
    WeatherUnlockTipsView_1 = require("../Module/WeatherCentral/WeatherUnlockTipsView"),
    WeeklyRogueActivityView_1 = require("../Module/WeeklyRogue/View/WeeklyRogueActivityView"),
    WeeklyRogueEnvironmentTips_1 = require("../Module/WeeklyRogue/View/WeeklyRogueEnvironmentTips"),
    WeeklyRogueExitPopView_1 = require("../Module/WeeklyRogue/View/WeeklyRogueExitPopView"),
    WeeklyRogueExtraRoomConfirmView_1 = require("../Module/WeeklyRogue/View/WeeklyRogueExtraRoomConfirmView"),
    WeeklyRogueInfoView_1 = require("../Module/WeeklyRogue/View/WeeklyRogueInfoView"),
    WeeklyRoguePhantomRewardView_1 = require("../Module/WeeklyRogue/View/WeeklyRoguePhantomRewardView"),
    WeeklyRogueResultCheckView_1 = require("../Module/WeeklyRogue/View/WeeklyRogueResultCheckView"),
    WeeklyRogueRewardPreviewView_1 = require("../Module/WeeklyRogue/View/WeeklyRogueRewardPreviewView"),
    WeeklyRogueRoleSelectView_1 = require("../Module/WeeklyRogue/View/WeeklyRogueRoleSelectView"),
    WeeklyRogueSelectArtifactView_1 = require("../Module/WeeklyRogue/View/WeeklyRogueSelectArtifactView"),
    WeeklyRogueSelectTokenView_1 = require("../Module/WeeklyRogue/View/WeeklyRogueSelectTokenView"),
    WeeklyRogueSettleView_1 = require("../Module/WeeklyRogue/View/WeeklyRogueSettleView"),
    WeeklyRogueShopView_1 = require("../Module/WeeklyRogue/View/WeeklyRogueShopView"),
    WorldLevelChangeConfirmView_1 = require("../Module/WorldLevel/Views/WorldLevelChangeConfirmView"),
    WorldLevelInfoView_1 = require("../Module/WorldLevel/Views/WorldLevelInfoView"),
    WorldLevelUpView_1 = require("../Module/WorldLevel/Views/WorldLevelUpView"),
    RegionalTerminalOverviewView_1 = require("../Module/WorldMap/RegionalTerminal/View/RegionalTerminalOverviewView"),
    ExploreInfoView_1 = require("../Module/WorldMap/SubViews/ExploreInfoView"),
    SilentAreaRewardPreviewPopView_1 = require("../Module/WorldMap/SubViews/Popup/SilentAreaRewardPreviewPopView"),
    WorldMapView_1 = require("../Module/WorldMap/WorldMapView"),
    WuWaGoPauseView_1 = require("../Module/WuwaGo/View/WuWaGoPauseView"),
    WuWaGoPopupView_1 = require("../Module/WuwaGo/View/WuWaGoPopupView"),
    WuWaGoView_1 = require("../Module/WuwaGo/View/WuWaGoView"),
    CsViewProxy_1 = require("../Ui/CsUiProxy/Define/CsViewProxy"),
    MobileSwitchInputView_1 = require("../Ui/Input/Moblie/MobileSwitchInputView"),
    UiViewStorage_1 = require("../Ui/UiViewStorage");
class UiViewManager {
    static Init() {
        UiViewStorage_1.UiViewStorage.RegisterUiTsInfo([
            ["BattleView", BattleView_1.BattleView, "UiView_Fight_Prefab"],
            ["MailBoxView", MailBoxView_1.MailBoxView, "UiView_Mail_Prefab"],
            ["WorldMapView", WorldMapView_1.WorldMapView, "UiView_WorldMap_Prefab"],
            ["RoleRootView", RoleRootView_1.RoleRootView, "UiView_RoleRoot_Prefab"],
            ["RoleBreachView", RoleBreachView_1.RoleBreachView, "UiView_RoleBreach_Prefab"],
            ["RoleLevelUpView", RoleLevelUpView_1.RoleLevelUpView, "UiView_Rolelv_Prefab"],
            ["RoleSelectionView", RoleSelectionView_1.RoleSelectionView, "UiItem_UiRoleList_Prefab"],
            ["RoleNewJoinView", RoleNewJoinView_1.RoleNewJoinView, "UiView_JoinTeam"],
            ["RoleNewJoinTipView", RoleNewJoinTipView_1.RoleNewJoinTipView, "UiView_JoinTeamTips"],
            ["TeamRoleSelectView", TeamRoleSelectView_1.TeamRoleSelectView, "UiView_SelectRole"],
            ["TeamSceneRoleSelectView", TeamSceneRoleSelectView_1.TeamSceneRoleSelectView,
                "UiView_SelectRole"
            ],
            ["MultiTeamRoleSelectView", MultiTeamRoleSelectView_1.MultiTeamRoleSelectView,
                "UiView_SelectSingleRoleA"
            ],
            ["QuickRoleSelectView", QuickRoleSelectView_1.QuickRoleSelectView, "UiView_QuickSelectRole"],
            ["PersonalQuickRoleSelectView", PersonalQuickRoleSelectView_1.PersonalQuickRoleSelectView,
                "UiView_QuickSelectRole"
            ],
            ["ShopView", ShopView_1.ShopView, "UiView_Store_Prefab"],
            ["AreaView", AreaView_1.AreaView, "UiView_Area_Prefab"],
            ["BcView", BcView_1.BcView, "UiView_Bc"],
            ["LoginView", LoginOfficialView_1.LoginOfficialView, "UiView_Login_Prefab"],
            ["LoginQueueTipsView", LoginQueueTipsView_1.LoginQueueTipsView, "UiItem_TimeTip"],
            ["SdkPayProductInformationView", SdkPayProductInformationView_1.SdkPayProductInformationView,
                "UiView_Infomation_PSAudio"
            ],
            ["SdkMailView", SdkMailView_1.SdkMailView, "UiView_PSLogin1"],
            ["SdkLoginView", SdkLoginView_1.SdkLoginView, "UiView_PSLogin"],
            ["SdkTipsPopUpView", SdkTipsPopUpView_1.SdkTipsPopUpView, "UiView_PSTips"],
            ["SdkEnterTipsView", SdkEnterTipsView_1.SdkEnterTipsView, "UiView_PSTips1"],
            ["SdkTipsMiddlePopUpView", SdkTipsMiddlePopUpView_1.SdkTipsMiddlePopUpView, "UiView_PSTips"],
            ["SdkLoadPopUpView", SdkLoadPopUpView_1.SdkLoadPopUpView, "UiView_PSLoad"],
            ["LoginDebugPlayerNameView", LoginDubugPlyerNameView_1.LoginDebugPlayerNameView,
                "UiItem_DebugPlayerName"
            ],
            ["ItemTipsView", ItemTipsView_1.ItemTipsView, "UiView_ItemTips_Prefab"],
            ["QuestView", QuestView_1.QuestView, "UiView_Quest_Prefab"],
            ["NewItemTipsView", NewItemTipsView_1.NewItemTipsView, "UiView_NewItemTips_Prefab"],
            ["PhantomTipsView", PhantomTipsView_1.PhantomTipsView, "UiItem_AcquireVision"],
            ["RoleFavorHintView", RoleFavorHintView_1.RoleFavorHintView, "UiView_AcquireIntro_Prefab"],
            ["FunctionView", FunctionView_1.FunctionView, "UiView_Function_Prefab"],
            ["ItemHintView", ItemHintView_1.ItemHintView, "UiItem_AcquireList", 1],
            ["EditFormationView", EditFormationView_1.EditFormationView, "UiView_Team"],
            ["EditSceneFormationView", EditSceneFormationView_1.EditSceneFormationView, "UiView_TeamB"],
            ["ExitSkillView", ExitSkillView_1.ExitSkillView, "UiView_ExitSkill"],
            ["HelpView", HelpView_1.HelpView, "UiView_Help_Prefab"],
            ["InventoryView", InventoryView_1.InventoryView, "UiView_Inventory_Prefab"],
            ["PhantomManageView", PhantomManageView_1.PhantomManageView, "UiView_Inventory_EchoSet_Prefab"],
            ["PhantomManageConfigView", PhantomManageConfigView_1.PhantomManageConfigView,
                "UiView_Inventory_EchoPlanSet_Prefab"
            ],
            ["PhantomManageConfigSelectView", PhantomManageConfigSelectView_1.PhantomManageConfigSelectView,
                "UiItem_FilterProp"
            ],
            ["PhantomManageConfigRenameInputView", PhantomManageConfigRenameInputView_1
                .PhantomManageConfigRenameInputView, "UiItem_PopupInputA"
            ],
            ["DestroyPreviewView", DestroyPreviewView_1.DestroyPreviewView, "UiView_DestroyPreview"],
            ["GuideTipsView", GuideTipsView_1.GuideTipsView, "UiView_BigWorldTextGuide_Prefab"],
            ["GuideTutorialView", GuideTutorialView_1.GuideTutorialView, "UiView_TutorialsPopup"],
            ["GuideTutorialPopView", GuideTutorialView_1.GuideTutorialView, "UiView_TutorialsPopup"],
            ["HelpGuideView", HelpGuideView_1.HelpGuideView, "UiView_TutorialsPopup"],
            ["SignalDeviceGuideView", SignalDeviceGuideView_1.SignalDeviceGuideView,
                "UiView_TutorialsPopup"],
            ["GuideFocusView", GuideFocusView_1.GuideFocusView, "UiItem_GuideFocus_Prefab"],
            ["GuideTutorialTipsView", GuideTutorialTipsView_1.GuideTutorialTipsView, "UiItem_MstTipsB"],
            ["ItemRewardView", ItemRewardView_1.ItemRewardView, "UiView_ItemReward_Prefab"],
            ["AchievementRewardItemView", AchievementRewardItemView_1.AchievementRewardItemView,
                "UiView_ItemReward_Prefab"
            ],
            ["CipherView", CipherView_1.CipherView, "UiView_Cipher_Prefab"],
            ["TimeTrackControlView", TimeTrackControlView_1.TimeTrackControlView,
                "UiView_TimeTrackControl_Prefab"
            ],
            ["PickInteractionView", PickInteractionView_1.PickInteractionView,
                "UiView_PickInteraction_Prefab"
            ],
            ["MView", MView_1.MView, "UiView_M_Prefab"],
            ["MazeTipsLoseView", MazeTipsLoseView_1.MazeTipsLoseView, "UiView_MazeTipsLose"],
            ["MazeTipsWinView", MazeTipsWinView_1.MazeTipsWinView, "UiView_MazeTipsWin"],
            ["TurntableControlView", TurntableControlView_1.TurntableControlView, "UiView_OpenDoor"],
            ["SundialControlView", SundialControlView_1.SundialControlView, "UiView_OpenDoor"],
            ["EditBattleTeamView", EditBattleTeamView_1.EditBattleTeamView, "UiView_BattleTeam"],
            ["PlotSubtitleView", PlotSubtitleView_1.PlotSubtitleView, "UiView_Plot_Prefab"],
            ["PlotView", PlotView_1.PlotView, "UiView_Plot_Prefab"],
            ["PlotViewHUD", PlotViewHud_1.PlotViewHud, "UiView_PlotD_Prefab"],
            ["PlotTransitionView", PlotTransitionView_1.PlotTransitionView, "UiView_PlotTransition_Prefab"],
            ["PlotTransitionViewPop", PlotTransitionView_1.PlotTransitionView,
                "UiView_PlotTransition_Prefab"
            ],
            ["PlotPhotoView", PlotPhotoView_1.PlotPhotoView, "UiView_PhotoFull"],
            ["PlotLogoView", PlotLogoView_1.PlotLogoView, "UiView_Logo"],
            ["TransitionPopupView", TransitionPopupView_1.TransitionPopupView, "UiView_TransitionPopup"],
            ["PlotHintView", PlotHintView_1.PlotHintView, "UiView_PlotEventTips"],
            ["MusicSubtitleView", MusicSubtitleView_1.MusicSubtitleView, "UiView_MusicSubtitle_Prefab"],
            ["SummaryPopView", SummaryPopView_1.SummaryPopView, "UiView_Summarize"],
            ["PlotReviewView", PlotReviewView_1.PlotReviewView, "UiView_PlotReviewView_Prefab"],
            ["AdmissionStudentCardView", AdmissionStudentCardView_1.AdmissionStudentCardView,
                "UiView_AdmissionStudentCard"
            ],
            ["VideoPromptView", VideoPromptView_1.VideoPromptView, "UiView_VideoPromptView"],
            ["NetWorkMaskView", NetWorkMaskView_1.NetWorkMaskView, "UiView_NetWorkMask_Prefab"],
            ["PlayStationNetWorkMaskView", PlayStationNetWorkMaskView_1.PlayStationNetWorkMaskView,
                "UiView_NetWorkMask_Prefab"
            ],
            ["CreateCharacterView", CreateCharacterView_1.CreateCharacterView, "UiView_CreateRole_Prefab"],
            ["MingSuView", MingSuView_1.MingSuView, "UiView_Sing_Prefab"],
            ["WeaponRootView", WeaponRootView_1.WeaponRootView, "UiView_WeaponRoot_Prefab"],
            ["WeaponPreviewView", WeaponPreviewView_1.WeaponPreviewView, "UiView_WeaponPreview"],
            ["WeaponReplaceView", WeaponReplaceView_1.WeaponReplaceView, "UiView_WeaponReplace_Prefab"],
            ["WeaponBreachSuccessView", WeaponBreachSuccessView_1.WeaponBreachSuccessView,
                "UiView_WeaponBreachSuccess_Prefab"
            ],
            ["WeaponResonanceSuccessView", WeaponResonanceSuccessView_1.WeaponResonanceSuccessView,
                "UiView_WeaponResonanceSuccess_Prefab"
            ],
            ["LoginStatusView", LoginStatusView_1.LoginStatusView, "UiView_LoginStatus_Prefab"],
            ["LoginOfficialStatusView", LoginOfficialStatusView_1.LoginOfficialStatusView,
                "UiView_LoginOfficialStatus_Prefab"
            ],
            ["InstanceDungeonEntranceView", InstanceDungeonEntranceView_1.InstanceDungeonEntranceView,
                "UiView_CheckpointsMain"
            ],
            ["InstanceDungeonVictoryView", InstanceDungeonVictoryView_1.InstanceDungeonVictoryView,
                "UiView_InstanceDungeonVictory_Prefab"
            ],
            ["InstanceDungeonFailView", InstanceDungeonFailView_1.InstanceDungeonFailView,
                "UiView_InstanceDungeonFail_Prefab"
            ],
            ["InstanceDungeonReward", InstanceDungeonRewardView_1.InstanceDungeonRewardView,
                "UiItem_CheckpointsJiangli"
            ],
            ["InstanceDungeonMonsterPreView", InstanceDungeonMonsterView_1.InstanceDungeonMonsterView,
                "UiItem_CheckpointsPopup"
            ],
            ["InstanceDungeonAreaView", InstanceDungeonAreaView_1.InstanceDungeonAreaView,
                "UiView_Area_Prefab"
            ],
            ["InstanceDungeonGuideView", InstanceDungeonGuideView_1.InstanceDungeonGuideView,
                "UiView_JoinTeam_Prefab"
            ],
            ["LordGymEntranceView", LordGymEntranceView_1.LordGymEntranceView, "UiView_LordGym"],
            ["LordGymDifficultySelectView", LordGymDifficultySelectView_1.LordGymDifficultySelectView,
                "UiView_LordGymDifficultySelectView"
            ],
            ["LordGymLordEntranceSelectView", LordGymLordEntranceSelectView_1.LordGymLordEntranceSelectView,
                "UiView_LordGymLordEntranceSelectView"
            ],
            ["LordGymThirdBossSelectView", LordGymThirdBossSelectView_1.LordGymThirdBossSelectView,
                "UiView_LordGymBossSelect"
            ],
            ["LordGymThirdDifficultySelectView", LordGymThirdDifficultySelectView_1
                .LordGymThirdDifficultySelectView, "UiView_LordGymLevelSelect"
            ],
            ["LordGymFirstBossSelectView", LordGymFirstBossSelectView_1.LordGymFirstBossSelectView,
                "UiView_NewLordGymLordEntranceSelectView"
            ],
            ["LordGymFirstDifficultySelectView", LordGymFirstDifficultySelectView_1
                .LordGymFirstDifficultySelectView, "UiView_NewLordGymDifficultySelectView"
            ],
            ["LordGymSecondBossSelectView", LordGymSecondBossSelectView_1.LordGymSecondBossSelectView,
                "UiView_LordGymLordEntranceSelectView"
            ],
            ["LordGymSecondDifficultySelectView", LordGymSecondDifficultySelectView_1
                .LordGymSecondDifficultySelectView, "UiView_LordGymDifficultySelectView"
            ],
            ["LordGymThird5BossSelectView", LordGymThird5BossSelectView_1.LordGymThird5BossSelectView,
                "UiView_LordGym35BossSelect"
            ],
            ["LordGymThird5DifficultySelectView", LordGymThird5DifficultySelectView_1
                .LordGymThird5DifficultySelectView, "UiView_LordGym35LevelSelect"
            ],
            ["LordGymThird5LittleLoadingView", LordGymThird5LittleLoadingView_1
                .LordGymThird5LittleLoadingView, "UiView_LoadingLittle"
            ],
            ["LordGymLoadingView", LordGymLoadingView_1.LordGymLoadingView, "UiView_LordGymLoading"],
            ["LordGymThird5LoadingView", LordGymThird5LoadingView_1.LordGymThird5LoadingView,
                "UiView_LoadingLevel"
            ],
            ["LordGymChallengeFailView", LordGymChallengeFailView_1.LordGymChallengeFailView,
                "UiView_Revive_Prefab"
            ],
            ["LordGymChallengeRecordView", LordGymChallengeRecordView_1.LordGymChallengeRecordView,
                "UiView_LordGymRecord"
            ],
            ["GameplayEnterView", GameplayEnterView_1.GameplayEnterView, "UiItem_TacetfieldW"],
            ["GameplayFirstPassView", GameplayFirstPassView_1.GameplayFirstPassView,
                "UiItem_TacetfieldFirst"
            ],
            ["SceneGameplayItemRewardView", SceneGameplayItemRewardView_1.SceneGameplayItemRewardView,
                "UiView_SceneGameplayItemReward_Prefab"
            ],
            ["QuestHintView", QuestHintView_1.QuestHintView, "UiView_QuestHint_Prefab"],
            ["AccessPathPcView", AccessPathPcView_1.AccessPathPcView, "UiView_AccessPath_Prefab"],
            ["PhantomExploreView", RouletteMainView_1.RouletteMainView, "UiView_Roulette_Prefab"],
            ["ConfirmBoxView", ConfirmBoxView_1.ConfirmBoxView, "UiItem_TipsInfo"],
            ["ConfirmBoxMiddleView", ConfirmBoxView_1.ConfirmBoxView, "UiItem_TipsInfoMiddle"],
            ["ConfirmBoxMiddleWithoutItemView", ConfirmBoxView_1.ConfirmBoxView,
                "UiItem_TipsInfoMiddleWithoutItem"
            ],
            ["RacingBetsConfirmBoxView", RacingBetsConfirmBoxView_1.RacingBetsConfirmBoxView,
                "UiView_PopupSTxtInfo"
            ],
            ["InteractionHintView", InteractionHintView_1.InteractionHintView,
                "UiView_InteractionHint_Prefab", 1
            ],
            ["VolumeView", VolumeView_1.VolumeView, "UiView_Volume_Prefab"],
            ["PowerView", PowerView_1.PowerView, "UiView_Power_Prefab"],
            ["LevelUpView", LevelUpView_1.LevelUpView, "UiView_UnionLevelTips"],
            ["TimeOfDayView", TimeOfDayView_1.TimeOfDayView, "UiView_TimeOfDay_Prefab"],
            ["TimeOfDayLoadingView", TimeOfDayLoadingView_1.TimeOfDayLoadingView,
                "UiView_TimeOfDay_Loading_Prefab"
            ],
            ["ReviveView", ReviveView_1.ReviveView, "UiView_Revive_Prefab"],
            ["MultiReviveView", MultiReviveView_1.MultiReviveView, "UiView_OnlineDeath_Prefab"],
            ["TowerDefenceReviveView", TowerDefenceReviveView_1.TowerDefenceReviveView,
                "UiView_OnlineDeath_Prefab"
            ],
            ["ShareTimesReviveView", ShareTimesReviveView_1.ShareTimesReviveView,
                "UiView_ReviveTips_Prefab"],
            ["WorldLevelUpView", WorldLevelUpView_1.WorldLevelUpView, "UiView_PhaseLevel"],
            ["WorldLevelInfoView", WorldLevelInfoView_1.WorldLevelInfoView, "UiView_WorldLevelInfo_Prefab"],
            ["WorldLevelChangeConfirmView", WorldLevelChangeConfirmView_1.WorldLevelChangeConfirmView,
                "UiView_WorldLevelChangeConfirm_Prefab"
            ],
            ["RogueBattleRoleAffixDetailView", RogueBattleRoleAffiixDetailView_1
                .RogueBattleRoleAffixDetailView, "UiView_RogueAffixDetail"
            ],
            ["RogueBattleShopView", RogueBattleShopView_1.RogueBattleShopView, "UiView_RogueStore"],
            ["RogueBattleSelectTokenView", RogueBattleSelectTokenView_1.RogueBattleSelectTokenView,
                "UiView_BattleTokenSelect"
            ],
            ["RogueBattleRandomEventView", RogueBattleRandomEventView_1.RogueBattleRandomEventView,
                "UiView_RogueEvent"
            ],
            ["RogueBattlePhantomSelectView", RogueBattlePhantomSelectView_1.RogueBattlePhantomSelectView,
                "UiView_RogueBattlePhantomSelectView"
            ],
            ["RogueBattleRoleBuffSelectView", RogueBattleRoleBuffSelectView_1.RogueBattleRoleBuffSelectView,
                "UiView_RogueBattleRoleBuffSelectview"
            ],
            ["RogueBattleRoleStarUpView", RogueBattleRoleStarUpView_1.RogueBattleRoleStarUpView,
                "UiView_RogueBattleRoleStarUpView"
            ],
            ["RogueBattleBuyRoleView", RogueBattleBuyRoleView_1.RogueBattleBuyRoleView,
                "UiView_RogueBattleBuyRoleView"
            ],
            ["RogueBattleSettleView", RogueBattleSettleView_1.RogueBattleSettleView,
                "UiView_RogueBattleSettle"
            ],
            ["RogueBattleTeamEditView", RogueBattleTeamEditView_1.RogueBattleTeamEditView,
                "UiView_RogueBattleTeamEditView"
            ],
            ["RogueBattleLinkUnlockView", RogueBattleLinkUnlockView_1.RogueBattleLinkUnlockView,
                "UiView_RogueBattleLinkUnlockView"
            ],
            ["RogueBattleEnvironmentBuffView", RogueBattleEnvironmentBuffView_1
                .RogueBattleEnvironmentBuffView, "UiView_RogueBattleEnvironmentBuffView"
            ],
            ["RogueBattleTokenSelectResultView", RogueBattleTokenSelectResultView_1
                .RogueBattleTokenSelectResultView, "UiView_RogueBattleTokenSelectResultView"
            ],
            ["RogueBattleMapHelpView", RogueBattleMapHelpView_1.RogueBattleMapHelpView,
                "UiView_RogueBattleMapHelpView"
            ],
            ["RogueBattleFallbackView", RogueBattleFallbackView_1.RogueBattleFallbackView,
                "UiView_RogueBattleFallbackView"
            ],
            ["GenericPromptView", GenericPromptView_1.GenericPromptView, "UiView_ComTips_Tips"],
            ["JoinTeamView", JoinTeamView_1.JoinTeamView, "UiView_JoinTeam_Prefab"],
            ["MarqueeView", MarqueeView_1.MarqueeView, "UiView_Marquee_Prefab"],
            ["BattleSequenceQteView", BattleSequenceQteView_1.BattleSequenceQteView,
                "UiView_FightQTE_Prefab"
            ],
            ["UseBuffItemView", UseBuffItemView_1.UseBuffItemView, "UiView_UseBuff_Prefab"],
            ["MenuView", MenuView_1.MenuView, "UiView_Setting_Prefab"],
            ["CommonKeySettingView", CommonKeySettingView_1.CommonKeySettingView, "UiView_HandleSetView"],
            ["VideoView", VideoView_1.VideoView, "UiView_Video_Prefab", 1],
            ["LoginAgeTipView", LoginAgeTipView_1.LoginAgeTipView, "UiItem_LoginAgeTips"],
            ["UidView", UidView_1.UidView, "UiView_UID_Prefab"],
            ["NetWorkConfirmBoxView", NetWorkConfirmBoxView_1.NetWorkConfirmBoxView, "UiItem_TipsInfo"],
            ["CommonSuccessView", CommonSuccessView_1.CommonSuccessView, "UiView_CommonSuccess_Prefab"],
            ["TextLanguageSettingView", TextLanguageSettingView_1.TextLanguageSettingView,
                "TextLanguageSettingView_Prefab"
            ],
            ["VoiceLanguageDownloadView", VoiceLanguageDownloadView_1.VoiceLanguageDownloadView,
                "VoiceLanguageDownloadView_Prefab"
            ],
            ["VoiceLanguageSelectView", VoiceLanguageSelectView_1.VoiceLanguageSelectView,
                "VoiceLanguageDownloadView_Prefab"
            ],
            ["FriendView", FriendView_1.FriendView, "UiView_Friends_Prefab"],
            ["FriendProcessView", FriendProcessView_1.FriendProcessView, "UiItem_CommonData_Prefab"],
            ["OnlineProcessView", OnlineProcessView_1.OnlineProcessView, "UiItem_CommonData_Prefab"],
            ["FriendSearchView", FriendSearchView_1.FriendSearchView, "UiView_FriendsSearch_Prefab"],
            ["FriendBlackListView", FriendBlackListView_1.FriendBlackListView,
                "UiView_Friendsblacklist_Prefab"
            ],
            ["FriendApplyView", FriendApplyView_1.FriendApplyView, "UiView_OnlineApplyView_Prefab"],
            ["FriendMultipleApplyView", FriendMultipleApplyView_1.FriendMultipleApplyView,
                "UiView_OnlineMultipleApplyView_Prefab"
            ],
            ["PhantomExploreSetView", RouletteAssemblyView_1.RouletteAssemblyView,
                "UiView_RouletteAssembly_Prefab"
            ],
            ["SelectedFriendChatView", SelectedFriendChatView_1.SelectedFriendChatView,
                "UiItem_UiChatIncrease"
            ],
            ["ChatView", ChatView_1.ChatView, "UiView_Uichat_Prefab"],
            ["QuickChatView", QuickChatView_1.QuickChatView, "UiView_PnlQuickTalk"],
            ["ChatOption", ChatOption_1.ChatOption, "UiItem_ExpandTips"],
            ["ChatExpressionView", ChatExpressionView_1.ChatExpressionView, "UiView_ExpressionTips_Prefab"],
            ["OnlineWorldHallView", OnlineHallView_1.OnlineHallView, "UiView_OnlineHall_Prefab"],
            ["OnlineSettingView", OnlineSettingView_1.OnlineSettingView, "UiView_OnlineSetting_Prefab"],
            ["OnlineWorldSearchView", OnlineSearchView_1.OnlineSearchView,
                "UiView_OnlineSearchWindow_Prefab"
            ],
            ["OnlineApplyView", OnlineApplyView_1.OnlineApplyView, "UiView_OnlineApplyView_Prefab"],
            ["OnlineMultipleApplyView", OnlineMultipleApplyView_1.OnlineMultipleApplyView,
                "UiView_OnlineMultipleApplyView_Prefab"
            ],
            ["OnlineChallengeApplyView", OnlineChallengeApplyView_1.OnlineChallengeApplyView,
                "UiView_OnlineApplyView_Prefab"
            ],
            ["OnlineMatchSuccessView", OnlineMatchSuccessView_1.OnlineMatchSuccessView,
                "UiView_OnlineApplyView_Prefab"
            ],
            ["OnlineChallengeStateView", OnlineChallengeStateView_1.OnlineChallengeStateView,
                "UiItem_OnlineChallengeState_Prefab"
            ],
            ["OnlineInstanceMatchTips", InstanceMatchingConfirm_1.InstanceMatchingConfirm,
                "UiItem_MatchTipsPopup"
            ],
            ["PayShopRootView", PayShopRootView_1.PayShopRootView, "UiView_ShopTab"],
            ["GiftPackageDetailsView", GiftPackageDetailsView_1.GiftPackageDetailsView,
                "UiItem_ShopGift_Prefab"
            ],
            ["CommonExchangeView", CommonExchangeView_1.CommonExchangeView, "UiItem_Exchange_Prefab"],
            ["GachaMainView", GachaMainView_1.GachaMainView, "UiView_GachaMainView_Prefab"],
            ["GachaResultView", GachaResultView_1.GachaResultView, "UiView_GachaResultView_Prefab"],
            ["GachaScanView", GachaScanView_1.GachaScanView, "UiView_GachaScanView_Prefab"],
            ["GachaSelectionView", GachaSelectionView_1.GachaSelectionView,
                "UiView_GachaSelectionView_Prefab"
            ],
            ["GachaPoolDetailView", GachaPoolDetailView_1.GachaPoolDetailView,
                "UiView_GachaPoolDetailView_Prefab"
            ],
            ["DrawMainView", DrawMainViewNew_1.DrawMainViewNew, "UiView_Draw_Prefab"],
            ["CalabashUpgradeSuccessView", CalabashUpgradeSuccessView_1.CalabashUpgradeSuccessView,
                "UiView_DataBankTips"
            ],
            ["PhantomBattleFettersView", PhantomBattleFettersView_1.PhantomBattleFettersView,
                "UiView_VisionAtlas_Prefab"
            ],
            ["PhantomManagerConfigSharePopItem", PhantomManagerConfigSharePopItem_1
                .PhantomManagerConfigSharePopItem, "UiItem_EchoSetCodePopup"
            ],
            ["PhantomManagerConfigResetPopItem", PhantomManagerConfigResetPopItem_1
                .PhantomManagerConfigResetPopItem, "UiItem_EchoSetResetPopup"
            ],
            ["PhantomManagerConfigRemovePopItem", PhantomManagerConfigRemovePopItem_1
                .PhantomManagerConfigRemovePopItem, "UiItem_EchoSetRomvePopup"
            ],
            ["PhantomManagerConfigEditPopItem", PhantomManagerConfigEditPopItem_1
                .PhantomManagerConfigEditPopItem, "UiView_CostSetMask"
            ],
            ["WeeklyRogueEnvironmentTips", WeeklyRogueEnvironmentTips_1.WeeklyRogueEnvironmentTips,
                "UiView_TutorialsPopupRogue"
            ],
            ["VisionEquipmentView", VisionEquipmentView_1.VisionEquipmentView, "UiView_VisionChooseMain"],
            ["VisionIntensifyView", VisionIntensifyView_1.VisionIntensifyView, "UiView_RoleComCaption"],
            ["VisionRecommendView", VisionRecommendView_1.VisionRecommendView, "UiItem_VisionRecommend"],
            ["VisionSkinView", VisionSkinView_1.VisionSkinView, "UiView_VisionSkin_Prefab"],
            ["VisionAssembleView", VisionAssembleView_1.VisionAssembleView, "UiView_VisionAssemble"],
            ["TimeOfDaySecondView", TimeOfDaySecondView_1.TimeOfDaySecondView,
                "UiView_TimeOfDaySecondView_Prefab"
            ],
            ["PhonographView", PhonographView_1.PhonographView, "UiView_Phonograph_Prefab"],
            ["PhonographNewMusicView", PhonographNewMusicView_1.PhonographNewMusicView,
                "UiView_PhonographNewMusic_Prefab"
            ],
            ["ExchangePopView", ExchangePopView_1.ExchangePopView, "UiItem_ExchangePopup"],
            ["GameplayExchangePopView", GameplayExchangePopView_1.GameplayExchangePopView,
                "UiItem_ExchangePopup"
            ],
            ["PowerMagnificationRewardPopView", PowerMagnificationRewardPopView_1
                .PowerMagnificationRewardPopView, "UiItem_PowerMagnificationRewardPopView"
            ],
            ["VisionLevelUpSettingPopView", VisionLevelUpSettingPopView_1.VisionLevelUpSettingPopView,
                "UiItem_VisionLevelUpSettingPopView"
            ],
            ["TutorialView", TutorialView_1.TutorialView, "UiView_Tutorials"],
            ["TutorialPopView", TutorialView_1.TutorialView, "UiView_Tutorials"],
            ["AdventureGuideView", GuideView_1.AdventureGuideView, "UiView_Guide"],
            ["AcquireView", AcquireView_1.AcquireView, "UiView_Acquire_Prefab", 1],
            ["InventoryGiftView", InventoryGiftView_1.InventoryGiftView, "UiItem_lnventoryGift_Prefab"],
            ["InfoDisplayImgView", InfoDisplayImgView_1.InfoDisplayImgView, "UiView_InformationImg_Prefab"],
            ["InfoDisplayAttachmentBigImgView", InfoDisplayAttachmentBigImgView_1
                .InfoDisplayAttachmentBigImgView, "UiView_PhoneSystemPic"
            ],
            ["InfoDisplayTypeOneView", InfoDisplayTypeOneView_1.InfoDisplayTypeOneView,
                "UiView_InformationImg_A_Prefab"
            ],
            ["InfoDisplayTypeTwoView", InfoDisplayTypeTwoView_1.InfoDisplayTypeTwoView,
                "UiView_InformationImg_B_Prefab"
            ],
            ["InfoDisplayTypeThreeView", InfoDisplayTypeThreeView_1.InfoDisplayTypeThreeView,
                "UiView_InformationImg_C_Prefab"
            ],
            ["InfoDisplayTypeFourView", InfoDisplayTypeFourView_1.InfoDisplayTypeFourView,
                "UiView_InformationImg_D_Prefab"
            ],
            ["InfoDisplayTypeFourNewView", InfoDisplayTypeFourNewView_1.InfoDisplayTypeFourNewView,
                "UiView_InfoAudio"
            ],
            ["InfoDisplayTypeFiveView", InfoDisplayTypeFiveView_1.InfoDisplayTypeFiveView,
                "UiView_CyberpunkInfo"
            ],
            ["MonthCardRewardView", MonthCardRewardView_1.MonthCardRewardView,
                "UiItem_MonthlyCardreceive_Prefab"
            ],
            ["AttributeView", AttributeView_1.AttributeView, "UiItem_Attribute"],
            ["RoleAttributeDetailView", RoleAttributeDetailView_1.RoleAttributeDetailView,
                "UiView_Attribute"
            ],
            ["RoleSkillTreeInfoView", RoleSkillTreeInfoView_1.RoleSkillTreeInfoView,
                "UiView_RoleSkillTreeDetail"
            ],
            ["RoleSkillInputView", RoleSkillInputView_1.RoleSkillInputView, "UiView_RoleSkillInput"],
            ["ReportView", ReportView_1.ReportView, "UiItem_UiChatReport"],
            ["RoleFavorInfoView", RoleFavorInfoView_1.RoleFavorInfoView, "UiView_RoleDanganliebiao_Prefab"],
            ["FunctionOpenView", FunctionOpenView_1.FunctionOpenView, "UiView_FunctionOpen"],
            ["TowerNormalView", TowerNormalView_1.TowerNormalView, "UiView_LevelNormal"],
            ["TowerRewardView", TowerRewardView_1.TowerRewardView, "UiItem_TowerRewardPopup"],
            ["TowerApplyFloorDataView", TowerApplyFloorDataView_1.TowerApplyFloorDataView,
                "UiItem_ResetTeamTipsPopup"
            ],
            ["TowerFloorView", TowerFloorView_1.TowerFloorView, "UiView_DailyTowerChallenge"],
            ["TowerDetailView", TowerDetailInfomationView_1.TowerDetailView, "UiItem_SingleTowerNews"],
            ["TowerVariationView", TowerVariationView_1.TowerVariationView, "UiView_LevelVariation"],
            ["TowerResetView", TowerResetView_1.TowerResetView, "UiItem_ResetTeamPopup"],
            ["TowerRecommendView", TowerRecommendView_1.TowerRecommendView, "UiItem_TeamRecommendPopup"],
            ["TowerReviewView", TowerReviewView_1.TowerReviewView, "UiView_DailyTowerReview"],
            ["TowerFloorDetailView", TowerFloorDetailView_1.TowerFloorDetailView, "UiItem_TiowerDetail"],
            ["TowerGuideView", TowerGuideView_1.TowerGuideView, "UiView_TutorialsPopup"],
            ["TowerUnlockView", TowerUnlockView_1.TowerUnlockView, "UiView_DailyTowerAreaOpen"],
            ["TowerOverLockUnlockView", TowerUnlockView_1.TowerUnlockView, "UiView_DailyTowerAreaOpenRed"],
            ["EventConditionFloatTips", EventConditionFloatTips_1.EventConditionFloatTips,
                "UiView_Challenging_Conditions_Prefab"
            ],
            ["ChallengeAchieveFloatTips", ChallengeAchieveFloatTips_1.ChallengeAchieveFloatTips,
                "UiView_Challenges_Achieved_Prefab"
            ],
            ["ChallengeSuccessFloatTips", ChallengeSuccessFloatTips_1.ChallengeSuccessFloatTips,
                "UiView_Challenge_Success_Prefab"
            ],
            ["ChallengeFailedFloatTips", ChallengeFailedFloatTips_1.ChallengeFailedFloatTips,
                "UiView_Challenge_Failed_Prefab"
            ],
            ["AdditionalTasksFloatTips", AdditionalTasksFloatTips_1.AdditionalTasksFloatTips,
                "UiView_Additional_Tasks_Prefab"
            ],
            ["DelegateCompletionFloatTips", DelegateCompletionFloatTips_1.DelegateCompletionFloatTips,
                "UiView_Delegate_Completion_Prefab"
            ],
            ["CountDownFloatTips", CountDownFloatTips_1.CountDownFloatTips, "UiView_CountDown_Prefab"],
            ["TeamTeleportFloatTips", TeamTeleportFloatTips_1.TeamTeleportFloatTips,
                "UiView_CountDown_Prefab"
            ],
            ["CountDownChallenge", CountDownChallengeView_1.CountDownChallengeView,
                "UiView_CountDownChallenge"
            ],
            ["LevelGamePlayPrepareCountDown", LevelGamePlayPrepareCountDownView_1
                .LevelGamePlayPrepareCountDownView, "UiView_CountDownDyn"
            ],
            ["LevelGamePlayMotorPrepareCountDown", LevelGamePlayMotorPrepareCountDownView_1
                .LevelGamePlayMotorPrepareCountDownView, "UiView_MotorcycleCountdownB"
            ],
            ["DungeonClearanceFloatTips", DungeonClearanceFloatTips_1.DungeonClearanceFloatTips,
                "UiView_DungeonClearanceTips_Prefab"
            ],
            ["DungeonAutoExitFloatTips", DungeonAutoExitFloatTips_1.DungeonAutoExitFloatTips,
                "UiView_DungeonAutoExitTips_Prefab"
            ],
            ["ChapterStartFloatTips", ChapterDivideFloatTips_1.ChapterDivideFloatTips,
                "UiView_TaskTips_Prefab"
            ],
            ["FlowChapterStartTips", ChapterDivideFloatTips_1.ChapterDivideFloatTips,
                "UiView_TaskTips_Prefab"
            ],
            ["ChapterEndFloatTips", ChapterDivideFloatTips_1.ChapterDivideFloatTips,
                "UiView_TaskTips_Prefab"
            ],
            ["FlowChapterEndTips", ChapterDivideFloatTips_1.ChapterDivideFloatTips,
                "UiView_TaskTips_Prefab"],
            ["ChapterBattleDeclarationTipsRed", ChapterBattleDeclarationTips_1.ChapterBattleDeclarationTips,
                "UiView_BattleDeclarationRed"
            ],
            ["ChapterBattleDeclarationTipsWhite", ChapterBattleDeclarationTips_1
                .ChapterBattleDeclarationTips, "UiView_BattleDeclarationWhite"
            ],
            ["PrepareCountdownFloatTips", PrepareCountdownFloatTips_1.PrepareCountdownFloatTips,
                "UiView_PrepareCountdownFloatTips_Prefab"
            ],
            ["ComboTeachingFloatTips", ComboTeachingFloatTips_1.ComboTeachingFloatTips,
                "UiView_ComboTeachingFloatTips_Prefab"
            ],
            ["DailyTaskEndTips", DailyTaskEndFloatTips_1.DailyTaskEndFloatTips, "UiView_DailyTask_End"],
            ["TaskEndTips", TaskEndTipsView_1.TaskEndTipsView, "UiView_DailyTask_End"],
            ["PunishReportView", PunishReportView_1.PunishReportView, "UiView_HeihaianTips"],
            ["PunishReportSettlementView", PunishReportSettlementView_1.PunishReportSettlementView,
                "UiView_ChallengeCondition"
            ],
            ["BattlePassMainView", BattlePassMainView_1.BattlePassMainView, "UiView_BattlePassTab"],
            ["BattlePassBuyLevelView", BattlePassBuyLevelView_1.BattlePassBuyLevelView,
                "UiItem_BattlePassBuyPopup"
            ],
            ["BattlePassPayView", BattlePassPayView_1.BattlePassPayView, "UiView_BattlePassBuy"],
            ["BattlePassUnlockView", BattlePassUnlockView_1.BattlePassUnlockView,
            "UiView_BattlePassUnlock"],
            ["BattlePassUpLevelView", BattlePassUpLevelView_1.BattlePassUpLevelView,
                "UiView_BattlePassLevelUp"
            ],
            ["BattlePassFirstOpenView", BattlePassFirstOpenView_1.BattlePassFirstOpenView,
                "UiView_BattlePassOpen"
            ],
            ["CookRootView", CookRootView_1.CookRootView, "UiView_CookRoot_Prefab"],
            ["CookLevelView", CookLevelView_1.CookLevelView, "UiView_CookLevel_Prefab"],
            ["CookRoleView", CookRoleView_1.CookRoleView, "UiView_CookRole_Prefab"],
            ["CookPopView", CookPopView_1.CookPopView, "UiView_CookingTips_Prefab"],
            ["CookPopFixView", CookPopView_1.CookPopView, "UiView_CookingTips_Prefab"],
            ["CookSuccessView", CookSuccessView_1.CookSuccessView, "UiItem_CookingSuccess"],
            ["ComposeRootView", ComposeRootView_1.ComposeRootView, "UiView_ComposeRoot_Prefab"],
            ["ComposeLevelView", LevelUpgradeView_1.LevelUpgradeView, "UiView_CommonLevel_Prefab"],
            ["ManufactureHelpRoleView", ManufactureHelpRoleView_1.ManufactureHelpRoleView,
                "UiView_CommonRole_Prefab"
            ],
            ["ForgingRootView", ForgingRootView_1.ForgingRootView, "UiView_SynthesisCreate"],
            ["RewardPopView", RewardPopView_1.RewardPopView, "UiView_CookingTips_Prefab"],
            ["RoleHandBookRootView", RoleHandBookRootView_1.RoleHandBookRootView, "UiView_RoleRoot_Prefab"],
            ["HandBookRoleView", HandBookRoleView_1.HandBookRoleView, "UiView_ArchiveRole"],
            ["HandBookQuestPlotView", HandBookQuestPlotView_1.HandBookQuestPlotView,
                "UiView_ArchiveStoryReview"
            ],
            ["ResolutionListView", ResolutionListView_1.ResolutionListView,
                "TextLanguageSettingView_Prefab"],
            ["BrightnessView", BrightnessView_1.BrightnessView, "BrightnessSettingView_Prefab"],
            ["LogUploadView", LogUploadView_1.LogUploadView, "UiItem_LogUploadView"],
            ["ToolWindowView", ToolWindowView_1.ToolWindowView, "UiItem_ExpandTips"],
            ["VulkanSetView", VulkanSetView_1.VulkanSetView, "UiItem_SetVulkan"],
            ["AdviceCreateView", AdviceAllView_1.AdviceAllView, "UiItem_AdviceAll"],
            ["AdviceView", AdviceView_1.AdviceView, "UiItem_Advice"],
            ["AdviceSortWordView", AdviceSortWordSelectView_1.AdviceSortWordSelectView,
                "UiView_Advice_SortWord_Select_Prefab"
            ],
            ["AdviceMutiSentenceSelectView", AdviceMutiSentenceSelectView_1.AdviceMutiSentenceSelectView,
                "UiView_Advice_SortWord_Select_Prefab"
            ],
            ["AdviceWordView", AdviceWordSelectView_1.AdviceWordSelectView,
                "UiView_Advice_Word_Select_Prefab"
            ],
            ["AdviceExpressionView", AdviceExpressionView_1.AdviceExpressionView,
                "UiView_Advice_Expression_Select_Prefab"
            ],
            ["AdviceInfoView", AdviceInfoView_1.AdviceInfoView, "UiView_Advice_Info_Prefab"],
            ["PhantomHandBookView", PhantomHandBookView_1.PhantomHandBookView, "UiView_ArchiveContent"],
            ["WeaponHandBookView", WeaponHandBookView_1.WeaponHandBookView, "UiView_ArchiveWeapon"],
            ["MonsterHandBookView", MonsterHandBookView_1.MonsterHandBookView, "UiView_ArchiveMonster"],
            ["ItemHandBookView", ItemHandBookView_1.ItemHandBookView, "UiView_ArchiveContent"],
            ["AnimalHandBookView", AnimalHandBookView_1.AnimalHandBookView, "UiView_ArchiveContent"],
            ["ChipHandBookView", ChipHandBookView_1.ChipHandBookView, "UiView_ArchiveChip"],
            ["NounHandBookView", NounHandBookView_1.NounHandBookView, "UiView_ArchiveChip"],
            ["HandBookPhotoView", HandBookPhotoView_1.HandBookPhotoView, "UiView_PhotoFull"],
            ["GeographyHandBookView", GeographyHandBookView_1.GeographyHandBookView, "UiView_ArchivePhoto"],
            ["QuestHandBookView", HandBookQuestView_1.HandBookQuestView, "UiView_ArchiveStorySelect"],
            ["HandBookEntranceView", HandBookEntranceView_1.HandBookEntranceView, "UiView_ArchiveEntrance"],
            ["PhotographView", PhotographView_1.PhotographView, "UiView_Photograph"],
            ["PhotographSetupView", PhotographSetupView_1.PhotographSetupView, "UiView_SetupBg"],
            ["PhotoSaveView", PhotoSaveView_1.PhotoSaveView, "UiView_PhotoSaving"],
            ["FightPhotographView", FightPhotographView_1.FightPhotographView, "UiView_Photograph"],
            ["FightPhotoMainView", FightPhotoMainView_1.FightPhotoMainView, "UiView_BattlePhotoMain"],
            ["FightPhotoRewardView", FightPhotoRewardView_1.FightPhotoRewardView,
                "UiView_BattlePhotoReward"],
            ["FightPhotoResultView", FightPhotoResultView_1.FightPhotoResultView,
                "UiView_BattlePhotoResult"],
            ["FightPhotoUnlockTipView", FightPhotoUnlockTipView_1.FightPhotoUnlockTipView,
                "UiItem_BattlePhotoOpenTips"
            ],
            ["FightPhotoEventTipView", FightPhotoEventTipView_1.FightPhotoEventTipView,
                "UiItem_BattlePhotoEventTips"
            ],
            ["FightPhotoFocusView", FightPhotoFocusView_1.FightPhotoFocusView, "UiView_BattlePhotoFocus"],
            ["FightPhotoLoadingView", FightPhotoLoadingView_1.FightPhotoLoadingView,
                "UiView_BattlePhotoLoading"
            ],
            ["FightPhotoSaveView", FightPhotoSaveView_1.FightPhotoSaveView, "UiView_BattlePhotoBreak"],
            ["CaptureCollectView", CaptureCollectView_1.CaptureCollectView, "UiView_LuoselaPhotograph"],
            ["UseReviveItemView", ReviveItemView_1.ReviveItemView, "UiView_DeathBack_Prefab"],
            ["PhantomBattleFettersObtainView", PhantomBattleFettersObtainView_1
                .PhantomBattleFettersObtainView, "UiView_VisionHuoqu_Prefab"
            ],
            ["CalabashUnlockItemView", CalabashUnlockItemView_1.CalabashUnlockItemView,
                "UiItem_VisionlRewardTip"
            ],
            ["BattleUiSetView", BattleUiSetView_1.BattleUiSetView, "UiView_KeySetting"],
            ["CommonTouchUiEditView", CommonTouchUiEditView_1.CommonTouchUiEditView, "UiView_KeySetting"],
            ["AchievementMainView", AchievementMainView_1.AchievementMainView,
                "UiView_Achievement_Main_Prefab"
            ],
            ["AchievementDetailView", AchievementDetailView_1.AchievementDetailView,
                "UiView_Achievement_Detail_Prefab"
            ],
            ["AchievementCompleteTipsView", AchievementCompleteTipsView_1.AchievementCompleteTipsView,
                "UiItem_AchievementTips"
            ],
            ["AchievementFinishView", AchievementFinishView_1.AchievementFinishView,
                "UiView_Achievement_Finish_Prefab"
            ],
            ["ExploreProgressView", ExploreInfoView_1.ExploreProgressView, "UiItem_WorldMapExplore_Prefab"],
            ["RoleBreachSuccessView", RoleBreachSuccessView_1.RoleBreachSuccessView,
                "UiView_WeaponBreachSuccess_Prefab"
            ],
            ["LoginServerView", LoginServerView_1.LoginServerView, "UiItem_XuanFu"],
            ["RoleGenderChangeView", RoleGenderChangeView_1.RoleGenderChangeView, "UiItem_SetGender"],
            ["RemainStarWarningTips", RemainStarWarningFloatTips_1.RemainStarWarningFloatTips,
                "UiItem_WarningTips"
            ],
            ["RogueSilentAreaFloatTips", RogueSilentAreaFloatTips_1.RogueSilentAreaFloatTips,
                "UiItem_RogueSilentAreaFloatTips"
            ],
            ["CorniceMeetingSettleView", ActivityCorniceMeetingSettleView_1
                .ActivityCorniceMeetingSettleView, "UiView_ResultTip"
            ],
            ["RoleElementView", RoleElementView_1.RoleElementView, "UiView_RoleElement"],
            ["ComboTeachingView", ComboTeachingView_1.ComboTeachingView, "UiView_ComboTeaching"],
            ["PersonalOptionView", PersonalOptionView_1.PersonalOptionView, "UiItem_CommonData_Prefab"],
            ["PersonalRootView", PersonalRootView_1.PersonalRootView, "UiView_RoleArchives"],
            ["PersonalBirthView", PersonalBirthView_1.PersonalBirthView, "UiItem_SetBirthday"],
            ["PersonalEditView", PersonalEditView_1.PersonalEditView, "UiItem_Edit"],
            ["PersonalRoleShowView", PersonalRoleShowView_1.PersonalRoleShowView, "UiItem_SetShowRole"],
            ["PersonalCardView", PersonalCardView_1.PersonalCardView, "UiView_Card"],
            ["FrozenQteView", FrozenQteView_1.FrozenQteView, "UiView_FightQTE"],
            ["InteractQteView", InteractQteView_1.InteractQteView, "UiView_Fight_Critical"],
            ["YouHuQteView", YouHuQteView_1.YouHuQteView, "UiView_FightPlotQTE"],
            ["XiaKongQteView", XiaKongQteView_1.XiaKongQteView, "UiView_FightXiaKongQTE"],
            ["FreeRunningQteView", FreeRunningQteView_1.FreeRunningQteView, "UiView_Fight_CriticalB"],
            ["CommonQteView", CommonQteSingleClickView_1.CommonQteSingleClickView,
            "UiView_Fight_CriticalB"],
            ["CommonQteNoIconView", CommonQteNoIconSingleClickView_1.CommonQteNoIconSingleClickView,
                "UiView_Fight_CriticalB_NoIcon"
            ],
            ["CommonQteContinuousClickView", CommonQteContinuousClickView_1.CommonQteContinuousClickView,
                "UiView_Fight_CriticalC"
            ],
            ["CommonQteLongPressView", CommonQteLongPressView_1.CommonQteLongPressView,
                "UiView_PlotQteLongPress"
            ],
            ["CommonQteNoIconLongPressView", CommonQteNoIconLongPressView_1.CommonQteNoIconLongPressView,
                "UiView_PlotQteLongPress_NoIcon"
            ],
            ["CommonActivityView", CommonActivityView_1.CommonActivityView, "UiView_CommonActivity"],
            ["DirectTrainProView", ActivityDirectTrainProView_1.ActivityDirectTrainProView,
                "UiView_PlotArriveMain"
            ],
            ["DirectTrainDetailView", DirectTrainDetailView_1.DirectTrainDetailView, "UiView_PlotContent"],
            ["ActivityRewardPopUpView", ActivityRewardPopUpView_1.ActivityRewardPopUpView,
                "UiView_ActivityRewardPopUp"
            ],
            ["LongShanView", LongShanView_1.LongShanView, "UiView_LongshanInfo"],
            ["LongShanUnlockView", LongShanUnlockView_1.LongShanUnlockView, "UiItem_LongshanTip"],
            ["ActivityRunView", ActivityRunView_1.ActivityRunView, "UiView_Paoku"],
            ["ActivityRunSuccessView", ActivityRunSuccessView_1.ActivityRunSuccessView,
                "UiView_Activity_Win"
            ],
            ["ActivityRunFailView", ActivityRunFailView_1.ActivityRunFailView, "UiView_Activity_End"],
            ["BossRushMainView", BossRushMainView_1.BossRushMainView, "UiView_BossrushMain"],
            ["BossRushBuffInGameView", BossRushBuffSelectInGameView_1.BossRushBuffSelectInGameView,
                "UiItem_BossrushBuff"
            ],
            ["ActivityTurntableRewardView", ActivityTurntableRewardView_1.ActivityTurntableRewardView,
                "UiItem_ActivityTurntableReward"
            ],
            ["ActivityUnlockTipView", ActivityUnlockTipView_1.ActivityUnlockTipView,
                "UiItem_ActivityUnlockTip"
            ],
            ["RoleIntroductionView", RoleIntroductionView_1.RoleIntroductionView,
            "UiView_RoleIntroduction"],
            ["ActivityConditionView", ActivityConditionView_1.ActivityConditionView,
                "UiView_ActivityCondition"
            ],
            ["CommonConditionView", CommonConditionView_1.CommonConditionView, "UiView_ActivityCondition"],
            ["CommonRewardView", CommonRewardView_1.CommonRewardView, "UiView_RewardTip"],
            ["PayRewardView", PayRewardView_1.PayRewardView, "UiView_RewardTip"],
            ["QuestRewardView", QuestRewardView_1.QuestRewardView, "UiView_ReardSpecialTip"],
            ["CorniceMeetingMainView", ActivityCorniceMeetingMainView_1.ActivityCorniceMeetingMainView,
                "UiView_AbnormalDataLevel"
            ],
            ["ExploreLevelRewardView", ExploreLevelRewardView_1.ExploreLevelRewardView,
                "UiView_ExploreLevelUp"
            ],
            ["BattlePassExtraRewardView", BattlePassExtraRewardView_1.BattlePassExtraRewardView,
                "UiView_BPRewardTip"
            ],
            ["CompositeRewardView", CompositeRewardView_1.CompositeRewardView, "UiView_CompositeTip"],
            ["WeeklyRogueInfo", WeeklyRogueInfoView_1.WeeklyRogueInfoView, "UiView_WeeklyRogueInfo"],
            ["WeeklyRoguePhantomRewardView", WeeklyRoguePhantomRewardView_1.WeeklyRoguePhantomRewardView,
                "UiItem_RogueGiftPack"
            ],
            ["WeeklyRogueSelectToken", WeeklyRogueSelectTokenView_1.WeeklyRogueSelectTokenView,
                "UiView_WeeklyRogueSelectToken"
            ],
            ["WeeklyRogueShop", WeeklyRogueShopView_1.WeeklyRogueShopView, "UiView_WeeklyRogueStore"],
            ["WeeklyRogueActivityView", WeeklyRogueActivityView_1.WeeklyRogueActivityView,
                "UiView_WeeklyRogueActivity"
            ],
            ["WeeklyRogueRoleSelectView", WeeklyRogueRoleSelectView_1.WeeklyRogueRoleSelectView,
                "UiView_WeeklyRogueRoleSelect"
            ],
            ["WeeklyRogueSelectArtifactView", WeeklyRogueSelectArtifactView_1.WeeklyRogueSelectArtifactView,
                "UiView_ArtifactSelect"
            ],
            ["WeeklyRogueRewardPreviewView", WeeklyRogueRewardPreviewView_1.WeeklyRogueRewardPreviewView,
                "UiItem_RogueRewardInfo"
            ],
            ["WeeklyRogueExtraRoomConfirmView", WeeklyRogueExtraRoomConfirmView_1
                .WeeklyRogueExtraRoomConfirmView, "UiItem_RogueSTips"
            ],
            ["RoguePhantomSelectView", PhantomSelectView_1.PhantomSelectView,
            "UiView_PhantomSelect_Prefab"],
            ["RoguePhantomReplaceView", PhantomReplaceView_1.PhantomReplaceView,
                "UiView_PhantomReplace_Prefab"
            ],
            ["RoguePhantomSelectResultView", PhantomSelectResultView_1.PhantomSelectResultView,
                "UiView_PhantomSelectResult_Prefab"
            ],
            ["RoleBuffSelectView", RoleBuffSelectView_1.RoleBuffSelectView, "UiView_RoleBuffSelect_Prefab"],
            ["RoleReplaceView", RoleReplaceView_1.RoleReplaceView, "UiView_RoleReplace_Prefab"],
            ["RogueRoleSelectResultView", RoleSelectResultView_1.RoleSelectResultView,
                "UiView_RoleSelectSesult_Prefab"
            ],
            ["RoguelikeSkillOverView", RoguelikeSkillOverView_1.RoguelikeSkillOverView,
                "UiView_RogueSkillOverView_Prefab"
            ],
            ["RoguelikeRandomEventView", RoguelikeRandomEventView_1.RoguelikeRandomEventView,
                "UiView_RogueEvent"
            ],
            ["CommonSelectView", CommonSelectView_1.CommonSelectView, "UiView_CommonSelect_Prefab"],
            ["CommonSelectResultView", CommonSelectResultView_1.CommonSelectResultView,
                "UiView_RoleSelectSesult_Prefab"
            ],
            ["RogueEventResultViewOneByOne", EventResultView_1.EventResultViewOneByOne,
                "UiView_RoleSelectSesult_Prefab"
            ],
            ["RogueEventResultViewAll", EventResultView_1.EventResultViewAll,
                "UiView_RoleSelectSesult_Prefab"
            ],
            ["RogueAttributeDetailView", RoleAttributeDetailView_1.RoleAttributeDetailView,
                "UiView_Attribute"
            ],
            ["WeeklyRogueAttributeDetailView", RoleAttributeDetailView_1.RoleAttributeDetailView,
                "UiView_Attribute"
            ],
            ["RoguelikeUnlockTips", RougelikeUnlockTips_1.RoguelikeUnlockTips, "UiView_LordUnlockTip"],
            ["DreamLinkDungeonView", DreamLinkDungeonView_1.DreamLinkDungeonView, "UiView_DreamLandSelect"],
            ["DreamLinkMainView", DreamLinkMainView_1.DreamLinkMainView, "UiView_DreamLandEnterMain"],
            ["DreamLinkWhiteCatView", DreamLinkWhiteCatView_1.DreamLinkWhiteCatView,
                "UiView_DreamLinkWhiteCat"
            ],
            ["DreamLinkWorldRunView", DreamLinkWorldRunView_1.DreamLinkWorldRunView,
                "UiView_DreamLandWorldRun"
            ],
            ["DreamLinkRewardViewEnergy", DreamLinkRewardViewEnergy_1.DreamLinkRewardViewEnergy,
                "UiView_DreamLandRewardC"
            ],
            ["DreamLinkRewardViewLimit", DreamLinkRewardViewLimit_1.DreamLinkRewardViewLimit,
                "UiView_DreamLandRewardB"
            ],
            ["ActivityUnlockTipDreamLinkView", ActivityGeneralTipView_1.ActivityGeneralTipView,
                "UiView_DreamLandActivityUnlock"
            ],
            ["ExploreRewardView", ExploreRewardView_1.ExploreRewardView, "UiView_ResultTip"],
            ["DreamLinkWhiteCatSettleView", DreamLinkWhiteCatSettleView_1.DreamLinkWhiteCatSettleView,
                "UiView_ResultTip"
            ],
            ["WeeklyRogueSettleView", WeeklyRogueSettleView_1.WeeklyRogueSettleView, "UiView_ResultTip"],
            ["WeeklyRogueExitTips", WeeklyRogueExitPopView_1.WeeklyRogueExitPopView,
                "UiItem_WeeklyRogueExitTips"
            ],
            ["WeeklyRogueResultCheckView", WeeklyRogueResultCheckView_1.WeeklyRogueResultCheckView,
                "UiItem_WeeklyRogueExitTips"
            ],
            ["ActivityInstanceEntranceView", ActivityInstanceEntranceView_1.ActivityInstanceEntranceView,
                "UiView_CheckpointsMain"
            ],
            ["CommunicateView", CommunicateView_1.CommunicateView, "UiView_PhoneCall"],
            ["FilterView", FilterView_1.FilterView, "UiItem_FilterProp"],
            ["VisionFilterView", VisionFilterView_1.VisionFilterView, "UiItem_FilterPropVision"],
            ["SortView", SortView_1.SortView, "UiItem_SortProp"],
            ["CommonItemSelectViewLeft", ItemSelectView_1.ItemSelectView, "UiView_LeftSidePad"],
            ["CommonItemSelectViewRight", ItemSelectView_1.ItemSelectView, "UiView_RightSidePad"],
            ["SignalDecodeView", SignalDecodeViewV2_1.SignalDecodeViewV2, "UiView_SignalDecode"],
            ["SignalDeviceView", SignalDeviceView_1.SignalDeviceView, "UiView_SignalDevice"],
            ["SignalDeviceChasingMoonView", SignalDeviceChasingMoonView_1.SignalDeviceChasingMoonView,
                "UiView_SignalDeviceChasingMoon"
            ],
            ["QuestFailRangeTipsView", QuestFailRangeTipsView_1.QuestFailRangeTipsView,
                "QuestFailRangeTipsView"
            ],
            ["CalabashRootView", CalabashRootView_1.CalabashRootView, "UiView_CalabashRootView"],
            ["VisionDirectionalFusionSelectTargetView", VisionDirectionalFusionSelectTargetView_1
                .VisionDirectionalFusionSelectTargetView, "UiItem_SelectProp"
            ],
            ["RoleLevelUpSuccessAttributeView", RoleLevelUpSuccessAttributeView_1
                .RoleLevelUpSuccessAttributeView, "RoleSuccessAttributeView"
            ],
            ["RoleLevelUpSuccessEffectView", RoleLevelUpSuccessEffectView_1.RoleLevelUpSuccessEffectView,
                "RoleSuccessEffectView"
            ],
            ["CommonSingleInputView", CommonSingleInputView_1.CommonSingleInputView, "UiItem_PopupInputA"],
            ["CommonModifyNameInputView", CommonModifyNameInputView_1.CommonModifyNameInputView,
                "UiItem_PopupInputA"
            ],
            ["CommonMultiInputView", CommonMultiInputView_1.CommonMultiInputView, "UiItem_PopupInputB"],
            ["CdKeyInputView", CdKeyInputView_1.CdKeyInputView, "UiItem_PopupInputA"],
            ["VisionAssembleInputView", VisionAssembleInputView_1.VisionAssembleInputView,
                "UiItem_PopupInputA"
            ],
            ["PingView", PingView_1.PingView, "UiView_Ping"],
            ["RogueInfoView", RogueInfoView_1.RogueInfoView, "UiView_RogueInfo"],
            ["RogueShopView", RoguelikeShop_1.RoguelikeShop, "UiView_RogueStore"],
            ["RoguelikeSelectRoleView", RoguelikeSelectRoleView_1.RoguelikeSelectRoleView,
                "UiView_RoleSelect"
            ],
            ["RoguelikeBossChallengeView", RoguelikeBossChallengeView_1.RoguelikeBossChallengeView,
                "UiView_RogueBossSelectView"
            ],
            ["RoguelikeBossChallengeBuffDetailView", RoguelikeBossChallengeBuffDetailView_1
                .RoguelikeBossChallengeBuffDetailView, "UiView_MonsterBuffInfoDetail"
            ],
            ["RoguelikeSettleView", RoguelikeSettleView_1.RoguelikeSettleView, "UiView_RogueSettle"],
            ["RoguelikeExitTips", RoguelikeExitTips_1.RoguelikeExitTips, "UiView_RogueExitTips"],
            ["RoguelikeRoomFloatTips", RogulikeRoomFloatTips_1.RoguelikeRoomFloatTips,
                "UiView_RogueRoomTips"
            ],
            ["RoguelikeSkillView", RoguelikeSkillView_1.RoguelikeSkillView, "UiView_RogueSkillView"],
            ["RoguelikeActivityView", RoguelikeActivityView_1.RoguelikeActivityView,
            "UiView_RogueActivity"],
            ["RoguelikeMemoryPlaceView", RoguelikeMemoryPlaceView_1.RoguelikeMemoryPlaceView,
                "UiView_MemoryPalace"
            ],
            ["RoguelikeTokenOverView", RoguelikeTokenOverView_1.RoguelikeTokenOverView,
                "UiView_RogueTokenOverView"
            ],
            ["RoguelikeAchievementView", RoguelikeAchievementView_1.RoguelikeAchievementView,
                "UiView_RogueAchievement"
            ],
            ["RoguelikeInstanceEntrySelectView", RoguelikeInstanceEntrySelectView_1
                .RoguelikeInstanceEntrySelectView, "UiView_RogueInstanceEntrySelect"
            ],
            ["RogueCharacterRoomSelectView", RogueCharacterRoomSelectView_1.RogueCharacterRoomSelectView,
                "UiView_RoomSelect"
            ],
            ["LoginDebugView", LoginDebugView_1.LoginDebugView, "UiView_LoginDebug_Prefab"],
            ["BattleFloatTipsView", BattleFloatTipsView_1.BattleFloatTipsView, "UiView_ComTips"],
            ["RoguelikeSpecialDetailView", RoguelikeSpecialDetailView_1.RoguelikeSpecialDetailView,
                "UiView_RougeSpecItemDetail"
            ],
            ["RoguelikeSelectSpecialView", RoguelikeSelectSpecialView_1.RoguelikeSelectSpecialView,
                "UiView_SpecialItemSelect"
            ],
            ["RoguelikeEntranceView", RoguelikeEntranceView_1.RoguelikeEntranceView,
            "UiView_RogueEntrance"],
            ["RoguelikeRoleAffixDetailView", RoguelikeRoleAffixDetailView_1.RoguelikeRoleAffixDetailView,
                "UiView_RogueBuffInfo"
            ],
            ["RoguelikePhantomNewUnlockView", RoguelikePhantomNewUnlockView_1.RoguelikePhantomNewUnlockView,
                "UiView_RoguePhantomNewUnlock"
            ],
            ["RoguelikeAchieveView", RoguelikeAchieveView_1.RoguelikeAchieveView,
                "UiView_RogueBattleRecordView"
            ],
            ["SoundAreaPlayTips", SoundAreaPlayTips_1.SoundAreaPlayTips, "UiItem_AcquireForB"],
            ["MemoryFragmentMainView", MemoryFragmentMainView_1.MemoryFragmentMainView,
                "UiView_MemoryFragments"
            ],
            ["ObtainFragmentView", ObtainFragmentView_1.ObtainFragmentView, "UiItem_ObtainFragmentsPopup"],
            ["MemoryDetailView", MemoryDetailView_1.MemoryDetailView, "UiView_MemoryCorridor"],
            ["FragmentedCluesView", FragmentedCluesView_1.FragmentedCluesView,
                "UiItem_FragmentedCluesPopup"],
            ["LoadingView", LoadingView_1.LoadingView, "UiView_Loading_Prefab", 1],
            ["RacingBetsLoadingView", RacingBetsLoadingView_1.RacingBetsLoadingView, "UiView_RaceLoading"],
            ["FadeLoadingView", PlotTransitionView_1.PlotTransitionView, "UiView_PlotTransition_Prefab", 1],
            ["RoleLoadingView", RoleLoadingView_1.RoleLoadingView, "UiView_ViewSwitch"],
            ["SpecialTransitionView", SpecialTransitionView_1.SpecialTransitionView,
                "UiView_SpineLoading_Prefab"
            ],
            ["ExploreDetailView", ExploreDetailView_1.ExploreDetailView, "UiView_ExploreDetail"],
            ["MapAreaShowView", MapAreaShowView_1.MapAreaShowView, "UiView_MapExplore"],
            ["MapExploreDetailView", MapExploreDetailView_1.MapExploreDetailView, "UiView_Explore"],
            ["MapPlayPointDetailView", MapPlayPointDetailView_1.MapPlayPointDetailView,
                "UiItem_MapProgress"],
            ["MapExploreStoryView", MapExploreStoryView_1.MapExploreStoryView, "UiView_MapOverview"],
            ["ExploreLevelView", ExploreLevelView_1.ExploreLevelView, "UiView_Exploratory"],
            ["ExploreLevelPreviewView", ExploreLevelPreviewView_1.ExploreLevelPreviewView,
                "UiItem_ExploreRewardPopup"
            ],
            ["LordGymUnlockTipView", LordGymUnlockTipView_1.LordGymUnlockTipView, "UiView_LordUnlockTip"],
            ["DifficultUnlockTipView", DifficultUnlockTipView_1.DifficultUnlockTipView,
                "UiView_LordUnlockTip"
            ],
            ["LordChallengeResultView", LordChallengeResultView_1.LordChallengeResultView,
                "UiView_ResultTip"
            ],
            ["ItemDeliverView", ItemDeliverView_1.ItemDeliverView, "UiView_Deliver"],
            ["NewMissionTips", NewMissionTips_1.NewMissionTips, "UiView_MissionTips"],
            ["QuestLockPreview", QuestLockPreview_1.QuestLockPreview, "UiItem_QuestPreview"],
            ["CsQuestLockPreview", QuestLockPreview_1.QuestLockPreview, "UiItem_QuestPreview"],
            ["SilentAreaRewardPreviewPopView", SilentAreaRewardPreviewPopView_1
                .SilentAreaRewardPreviewPopView, "UiView_RewardPreview"
            ],
            ["RoguelikeBlackFlowerPreviewView", RoguelikeBlackFlowerPreviewView_1
                .RoguelikeBlackFlowerPreviewView, "UiView_RewardPreview"
            ],
            ["RepeatKeyTipsView", RepeatKeyTipsView_1.RepeatKeyTipsView, "UiItem_HandleSetTip"],
            ["ChangeActionTipsView", ChangeActionTipsView_1.ChangeActionTipsView,
                "UiItem_HandleSetTipConfirm"
            ],
            ["ChangeModeTipsView", ChangeModeTipsView_1.ChangeModeTipsView, "UiView_SwitchType"],
            ["VisionRecoveryResultView", VisionRecoveryResultView_1.VisionRecoveryResultView,
                "UiView_VisionRecoveryResult"
            ],
            ["VisionRecoveryBatchResultView", VisionRecoveryBatchResultView_1.VisionRecoveryBatchResultView,
                "UiView_VisionRecoveryBatchResult"
            ],
            ["VisionRefineAttributeSelectView", VisionRefineAttributeSelectView_1
                .VisionRefineAttributeSelectView, "UiItem_SortProp"
            ],
            ["VisionRefineResultView", VisionRefineResultView_1.VisionRefineResultView,
                "UiView_VisionRecoveryBatchResult"
            ],
            ["VisionRefineSubResultView", VisionRefineSubResultView_1.VisionRefineSubResultView,
                "UiView_VisionRefiningResult"
            ],
            ["PupuVillageItemView", PupuVillageCollectView_1.PupuVillageItemView, "UiView_Muppet"],
            ["PupuVillageItemViewQIQIU", PupuVillageCollectView_1.PupuVillageItemView, "UiView_Muppet"],
            ["RoleTagDetailView", RoleTagDetailView_1.RoleTagDetailView, "UiView_TagDescript"],
            ["CollectItemView", CollectItemView_1.CollectItemView, "UiView_Collect"],
            ["DarkCoastDeliveryMainView", DarkCoastDeliveryMainView_1.DarkCoastDeliveryMainView,
                "UiView_DarkshoreMain"
            ],
            ["DarkCoastDeliveryLevelUpView", DarkCoastDeliveryLevelUpView_1.DarkCoastDeliveryLevelUpView,
                "UiView_DarkshoreLevelUp"
            ],
            ["RoleBreakPreviewView", RoleBreakPreviewView_1.RoleBreakPreviewView,
                "UiView_BreakthroughPreView"
            ],
            ["TowerDefencePhantomView", TowerDefencePhantomView_1.TowerDefensePhantomView,
                "UiView_SelectSingleVision"
            ],
            ["TowerDefenceWaveTipView", TowerDefenceWaveTipView_1.TowerDefenseWaveTipView,
                "UiView_WaveTips"],
            ["TowerDefenceInBattleTips", TowerDefenceInBattleTips_1.TowerDefenseInBattleTips,
                "UiItem_AcquireSkill"
            ],
            ["TuningStandView", TuningStandView_1.TuningStandView, "UiView_DigitalMaze_Prefab"],
            ["MoonChasingMainView", MoonChasingMainView_1.MoonChasingMainView, "UiView_ChasingMoonMain"],
            ["ActivityUnlockTipMoonChasingView", ActivityUnlockTipMoonChasingView_1
                .ActivityUnlockTipMoonChasingView, "UiItem_ActivityUnlockTip_MoonChasing"
            ],
            ["MoonChasingUnlockRoleView", MoonChasingUnlockRoleView_1.MoonChasingUnlockRoleView,
                "UiView_BuildTipRole"
            ],
            ["BuildingTipsInfoView", BuildingTipsInfoView_1.BuildingTipsInfoView, "UiView_BuildItemInfo"],
            ["BuildingLevelUpView", BuildingLevelUpView_1.BuildingLevelUpView, "UiView_BuildItemProgress"],
            ["ScratchTicketMainView", ScratchTicketMainView_1.ScratchTicketMainView,
                "UiItem_ScratchoffTicketInfo"
            ],
            ["BusinessMainView", BusinessMainView_1.BusinessMainView, "UiView_EntrustMain"],
            ["BusinessTipsTravelView", BusinessTipsTravelView_1.BusinessTipsTravelView,
                "UiView_EntrustTipTravel"
            ],
            ["BusinessTipsShopView", BusinessTipsShopView_1.BusinessTipsShopView, "UiView_EntrustTipFavor"],
            ["BusinessTipsBurstView", BusinessTipsBurstView_1.BusinessTipsBurstView,
                "UiView_EntrustTipTravelBurst"
            ],
            ["BusinessTipsResultView", BusinessTipsResultView_1.BusinessTipsResultView,
                "UiView_EntrustTipTravelResult"
            ],
            ["BusinessTipsFinishView", BusinessTipsFinishView_1.BusinessTipsFinishView,
                "UiView_EntrustTipTravelRecord"
            ],
            ["BusinessTipsPopularityUpView", BusinessTipsPopularityUpView_1.BusinessTipsPopularityUpView,
                "UiView_EntrustTipTravelRecordB"
            ],
            ["BusinessHelperView", BusinessHelperView_1.BusinessHelperView, "UiView_RoleList"],
            ["MoonChasingTaskView", MoonChasingTaskView_1.MoonChasingTaskView, "UiView_ChasingMoonMission"],
            ["RewardMainView", RewardMainView_1.RewardMainView, "UiView_ChasingMoonShop"],
            ["MoonChasingHandbookView", MoonChasingHandbookView_1.MoonChasingHandbookView,
                "UiView_ChasingMoonHandbook"
            ],
            ["MoonChasingMemoryView", MoonChasingMemoryView_1.MoonChasingMemoryView,
                "UiView_ChasingMoonMemory"
            ],
            ["MoonChasingMemoryDetailView", MoonChasingMemoryDetailView_1.MoonChasingMemoryDetailView,
                "UiView_ChasingMoonMemoryDetail"
            ],
            ["InstanceDungeonEntranceRootView", InstanceDungeonEntranceRootView_1
                .InstanceDungeonEntranceRootView, "UiView_CheckpointsMain"
            ],
            ["MowingBuffView", MowingBuffView_1.MowingBuffView, "UiView_MowingBuff"],
            ["MowingRiskBuffTipView", MowingRiskBuffTipView_1.MowingRiskBuffTipView, "UiView_ObtainBuff"],
            ["MowingBuffNewBuffTipsView", MowingBuffNewBuffTipsView_1.MowingBuffNewBuffTipsView,
                "UiView_NewItemTips_Prefab"
            ],
            ["BlackCoastActivityMainView", BlackCoastActivityMainView_1.BlackCoastActivityMainView,
                "UiView_ActivityBlackCoastMain"
            ],
            ["BlackCoastActivityTaskView", BlackCoastActivityTaskView_1.BlackCoastActivityTaskView,
                "UiView_ActivityBlackCoastTask"
            ],
            ["ActivityUnlockTipBlackCoastView", BlackCoastUnlockTipView_1.BlackCoastUnlockTipView,
                "UiItem_ActivityUnlockTip_BlackCoast"
            ],
            ["RoleGrowingMainView", RoleGrowingMainView_1.RoleGrowingMainView,
                "UiView_ActivityRoleGrowingMain"
            ],
            ["RoleGrowingTaskView", RoleGrowingTaskView_1.RoleGrowingTaskView,
                "UiView_ActivityRoleGrowingTask"
            ],
            ["VersionPreheatQuestDetailView", VersionPreheatQuestDetailView_1.VersionPreheatQuestDetailView,
                "UiView_ActivityPreheatInfo"
            ],
            ["VersionPreheatVoteView", VersionPreheatVoteView_1.VersionPreheatVoteView,
                "UiView_ActivityPreheatSle"
            ],
            ["CookMechanismRootView", CookRootView_1.CookRootView, "UiView_CookRoot_Prefab"],
            ["Spring25DialogueView", Spring25DialogueView_1.Spring25DialogueView, "UiView_SpringADialogue"],
            ["Spring25EnvelopeView", Spring25EnvelopeView_1.Spring25EnvelopeView, "UiView_SpringAEnvelope"],
            ["Spring25InfoView", Spring25InfoView_1.Spring25InfoView, "UiView_SpringAInfo"],
            ["Spring25LetterListView", Spring25LetterListView_1.Spring25LetterListView,
                "UiView_SpringALetterList"
            ],
            ["Spring25MainView", Spring25MainView_1.Spring25MainView, "UiView_SpringAMain"],
            ["MapTravelMainView", MapTravelMainView_1.MapTravelMainView, "UiView_TravelMapMainView"],
            ["ActivityUnlockTipMapTravelView", ActivityGeneralTipView_1.ActivityGeneralTipView,
                "UiItem_ActivityUnlockTip_TravelMap"
            ],
            ["TravelLevelTipsView", TravelLevelTipsView_1.TravelLevelTipsView, "UiView_TravelLevelTips"],
            ["ExploreMissionView", ExploreMissionView_1.ExploreMissionView, "UiItem_ExploreMission"],
            ["MobileSwitchInputView", MobileSwitchInputView_1.MobileSwitchInputView,
                "UiView_ControllerSwitchTips"
            ],
            ["ActivityRegressStartupView", ActivityRegressStartupView_1.ActivityRegressStartupView,
                "UiView_CircumfluenceStar"
            ],
            ["ActivityRegressMainView", ActivityRegressMainView_1.ActivityRegressMainView,
                "UiView_CircumfluenceMain"
            ],
            ["ActivityRecommendView", ActivityRecommendView_1.ActivityRecommendView,
                "UiView_NewcomerSupportGuide"
            ],
            ["ActivityRegressQuestionnaireView", ActivityRegressQuestionnaireView_1
                .ActivityRegressQuestionnaireView, "UiItem_Questionnaire"
            ],
            ["ActivityRegressTaskMainView", ActivityRegressTaskMainView_1.ActivityRegressTaskMainView,
                "UiView_CircumfluenceMain1"
            ],
            ["ActivityRegressNewVersionMainView", ActivityRegressNewVersionMainView_1
                .ActivityRegressNewVersionMainView, "UiView_CircumfluenceMain"
            ],
            ["DigitalScreenA", DigitalScreenaView_1.DigitalScreenaView, "UiView_DigitalScreenA"],
            ["DigitalScreenB", DigitalScreenbView_1.DigitalScreenbView, "UiView_DigitalScreenB"],
            ["WhiteCatWarningTips", WhiteCatWarningFloatTips_1.WhiteCatWarningFloatTips,
                "UiItem_WhiteCatTips"
            ],
            ["BlackCatWarningTips", BlackCatWarningFloatTips_1.BlackCatWarningFloatTips,
                "UiView_BlackCatTips"
            ],
            ["BattleLinkView", BattleLinkView_1.BattleLinkView, "UiView_BattleLink"],
            ["OperationPreferencesView", OperationPreferencesView_1.OperationPreferencesView,
                "UiView_SetPreference"
            ],
            ["MailBindView", MailBindView_1.MailBindView, "UiView_MailBindView"],
            ["SkinRootView", SkinRootView_1.SkinRootView, "UiView_WeaponSkin"],
            ["LifePointView", LifePointView_1.LifePointView, "UiView_LifePoint"],
            ["CheckInteractionView", CheckInteractionView_1.CheckInteractionView,
                "UiView_CheckInteraction_Prefab"
            ],
            ["RecommendQualityView", RecommendQualityView_1.RecommendQualityView, "UiView_SetQuality"],
            ["MowingTowerMainView", MowingTowerMainView_1.MowingTowerMainView, "UiView_BossRushA"],
            ["MowingTowerBuffView", MowingTowerBuffView_1.MowingTowerBuffView, "UiView_BossRushEntry"],
            ["MowingTowerRewardView", MowingTowerRewardView_1.MowingTowerRewardView,
                "UiView_BossrushRewardA"
            ],
            ["BigStuffedDollView", BigStuffedDollView_1.BigStuffedDollView, "UiView_PuppetDestory"],
            ["FlySettlementView", FlySettlementView_1.FlySettlementView, "UiView_FlySettlement"],
            ["SkinObtainView", SkinObtainView_1.SkinObtainView, "UiView_ObtainSkin"],
            ["FlySkinObtainView", FlySkinObtainView_1.FlySkinObtainView, "UiView_ObtainSkin"],
            ["SkinShowView", SkinShowView_1.SkinShowView, "UiView_SkinShow"],
            ["SkinBuyDetailView", SkinBuyDetailView_1.SkinBuyDetailView, "UiView_SkinDetail"],
            ["FlySkinBuyDetailView", FlySkinBuyDetailView_1.FlySkinBuyDetailView, "UiView_SkinDetail"],
            ["FlySkinShowView", FlySkinShowView_1.FlySkinShowView, "UiView_SkinDetail"],
            ["EquipBuffItemDetailView", EquipBuffItemDetailView_1.EquipBuffItemDetailView,
                "UiView_SkinDetail"
            ],
            ["RoleOrnamentShowView", RoleOrnamentShowView_1.RoleOrnamentShowView, "UiView_SkinDetail"],
            ["DockyardView", DockyardView_1.DockyardView, "UiView_InteractionAttri"],
            ["DockyardWareHouseView", DockyardWareHouseView_1.DockyardWareHouseView,
                "UiView_InteractionTrawl"
            ],
            ["DockyardCageView", DockyardWareHouseView_1.DockyardWareHouseView, "UiView_InteractionTrawl"],
            ["DockyardShopMainView", DockyardShopMainView_1.DockyardShopMainView, "UiView_ShopMain"],
            ["DockyardInteractView", DockyardInteractView_1.DockyardInteractView,
                "UiView_InteractionDeliver"
            ],
            ["FishingDockView", FishingDockView_1.FishingDockView, "UiView_NavigationMain"],
            ["SailingView", SailingView_1.SailingView, "UiView_NavigationDepartTip"],
            ["ShipSkinView", ShipSkinView_1.ShipSkinView, "UiItem_TipPainting"],
            ["FishingQteView", FishingQteView_1.FishingQteView, "UiView_FishingQte"],
            ["FishingQtePauseView", FishingQtePauseView_1.FishingQtePauseView, "UiView_FishingQtePause"],
            ["FishingQteSuccessView", FishingQteSuccessView_1.FishingQteSuccessView,
                "UiView_FishingQteSuccess"
            ],
            ["DockyardInteractFinishTipsView", DockyardInteractFinishTipsView_1
                .DockyardInteractFinishTipsView, "UiItem_InteractionDeliverTip"
            ],
            ["FishingTechRootView", FishingTechRootView_1.FishingTechRootView, "UiView_UpgradeMain"],
            ["FishingLevelUpTips", FishingLevelUpTips_1.FishingLevelUpTips, "UiItem_TravelLevel"],
            ["FishingWarningTips", FishingWarningTips_1.FishingWarningTips, "UiView_NavigationTipThreat"],
            ["FishingQuestView", FishingQuestView_1.FishingQuestView, "UiView_NavigationEntrust"],
            ["FishingHandBookView", FishingHandBookView_1.FishingHandBookView, "UiView_NavigationMap"],
            ["FishingTimeLimitView", FishingTimeLimitView_1.FishingTimeLimitView, "UiView_LimitTimeMain"],
            ["FishingActivityUnlockView", ActivityGeneralTipView_1.ActivityGeneralTipView,
                "UiView_FishingUnlock"
            ],
            ["FishingHandBookRewardView", FishingHandBookRewardView_1.FishingHandBookRewardView,
                "UiView_CollectReward"
            ],
            ["FishingLoadingView", FishingLoadingView_1.FishingLoadingView, "UiView_NavigationLoad"],
            ["FishingTechLevelUpSuccessView", FishingTechLevelUpSuccessEffectView_1
                .FishingTechLevelUpSuccessEffectView, "RoleSuccessEffectView"
            ],
            ["FishingLevelUpView", FishingLevelUpView_1.FishingLevelUpView, "UiView_FishingLevelUp"],
            ["SkipMainQuestWindowView", SkipMainQuestWindowView_1.SkipMainQuestWindowView,
                "UiItem_PlotSkip"],
            ["ShipTogetherView", ShipTogetherView_1.ShipTogetherView, "UiItem_ShipSelectRole"],
            ["ChapterA", ChapterDivideFloatTips_1.ChapterDivideFloatTips, "UiView_TasktipsA_Prefab"],
            ["PlotChapterA", ChapterDivideFloatTips_1.ChapterDivideFloatTips, "UiView_TasktipsA_Prefab"],
            ["HiddenBossWindow", HiddenBossWindow_1.HiddenBossWindow, "UiView_HiddenBossTips"],
            ["ComposeCarryOnView", ComposeCarryOnView_1.ComposeCarryOnView, "UiView_SynthesisCaption"],
            ["LiuLiDaoLingView", LiuLiDaoLingView_1.LiuLiDaoLingView, "UiView_Prove"],
            ["GuYingXiongKaiView", GuYingXiongKaiView_1.GuYingXiongKaiView, "UiView_Prove"],
            ["SolarSpeedResultView", SolarSpeedResultView_1.SolarSpeedResultView, "UiView_RaceResultTip"],
            ["SolarSpeedRewardView", SolarSpeedRewardView_1.SolarSpeedRewardView, "UiView_GongduolaReward"],
            ["ShipTowerView", ShipTowerView_1.ShipTowerView, "UiView_ActivityMowingTowerMain"],
            ["ShipTowerBuffView", ShipTowerBuffView_1.ShipTowerBuffView, "UiItem_MowingTowerBag"],
            ["ShipTowerFightFinishView", ShipTowerFightFinishView_1.ShipTowerFightFinishView,
                "UiView_MowingTowerSettlement"
            ],
            ["ShipTowerDescView", ShipTowerDescView_1.ShipTowerDescView, "UiView_MowingTowerDetail"],
            ["ShipTowerResetView", ShipTowerResetView_1.ShipTowerResetView, "UiItem_MowingTowerResetPopup"],
            ["ShipTowerGetBuffView", ShipTowerGetBuffView_1.ShipTowerGetBuffView,
                "UiView_MowingTowerRewards"
            ],
            ["ShipTowerCoverView", ShipTowerCoverView_1.ShipTowerCoverView, "UiItem_RecordPopup"],
            ["ShipTowerRewardView", ShipTowerRewardView_1.ShipTowerRewardView, "UiView_MowingTowerReceive"],
            ["ShipTowerPassBuffShowView", ShipTowerPassBuffShowView_1.ShipTowerPassBuffShowView,
                "UiItem_UnlockPopup"
            ],
            ["ShipTowerTeamRecommendView", ShipTowerTeamRecommendView_1.ShipTowerTeamRecommendView,
                "UiItem_LineupPopup"
            ],
            ["ShipTowerMonsterDescView", ShipTowerMonsterDescView_1.ShipTowerMonsterDescView,
                "UiItem_MowingTowerMonsterPopup"
            ],
            ["ShipTowerRecordView", ShipTowerRecordView_1.ShipTowerRecordView, "UiView_ChallengeRecord"],
            ["ShipTowerReviewView", ShipTowerReviewView_1.ShipTowerReviewView, "UiView_MowingTowerReview"],
            ["ShipTowerCountDownView", ShipTowerCountDownView_1.ShipTowerCountDownView,
                "UiItem_MowingTowerTime"
            ],
            ["ShipTowerShowBuffView", ShipTowerShowBuffView_1.ShipTowerShowBuffView,
                "UiItem_MowingTowerReward"
            ],
            ["ShipTowerLoadingView", ShipTowerLoadingView_1.ShipTowerLoadingView,
                "UiView_ActivityMowingTowerLoad"
            ],
            ["ShipTowerWelcomeView", ShipTowerWelcomeView_1.ShipTowerWelcomeView,
                "UiView_ActivityMowingTowerLoad"
            ],
            ["ShipTowerLevelInfoView", ShipTowerLevelInfoView_1.ShipTowerLevelInfoView,
                "UiView_BurningTideLevelInfo"
            ],
            ["GravityFlipView", GravityFlipView_1.GravityFlipView, "UiView_GravityReversal"],
            ["RacingBetsMainView", RacingBetsMainView_1.RacingBetsMainView, "UiView_RaceScheduleMain"],
            ["RacingBetsRewardView", RacingBetsRewardView_1.RacingBetsRewardView,
                "UiView_PopupActivityReward"
            ],
            ["RacingBetsBettingView", RacingBetsBettingView_1.RacingBetsBettingView, "UiView_RaceBet"],
            ["RacingBetsMatchView", RacingBetsMatchTableView_1.RacingBetsMatchTableView,
                "UiView_MatchTableView"
            ],
            ["RacingBetsGamePlayView", RacingBetsGamePlayView_1.RacingBetsGamePlayView,
                "UiView_RaceHorseMain"
            ],
            ["RacingBetsGamePlayPreviewView", RacingBetsGamePlayerPreviewView_1
                .RacingBetsGamePlayPreviewView, "UiView_RaceTrackPreview"
            ],
            ["RacingBetsHistoryView", RacingBetsHistoryView_1.RacingBetsHistoryView, "UiView_BetHistory"],
            ["RacingBetsRankView", RacingBetsRankView_1.RacingBetsRankView, "UiView_Leaderboard"],
            ["RacingBetsDangoSkillView", RacingBetsDangoSkillView_1.RacingBetsDangoSkillView,
                "UiView_PopupRoleSkill"
            ],
            ["RacingBetsDangoTerrainView", RacingBetsDangoTerrainView_1.RacingBetsDangoTerrainView,
                "UiView_PopupRoleSkill"
            ],
            ["RacingBetsSuccessTip", RacingBetsBetSuccessTip_1.RacingBetsBetSuccessTip,
                "UiView_RaceBetSueccessTips"
            ],
            ["RacingBetsFailTip", RacingBetsBetFailTip_1.RacingBetsBetFailTip, "UiView_RaceBetFailTips"],
            ["RacingBetsActivityRewardView", RacingBetsActivityRewardView_1.RacingBetsActivityRewardView,
                "UiView_PopupActivityRewardA"
            ],
            ["RacingBetsDungeonBeginTip", RacingBetsDungeonBeginTip_1.RacingBetsDungeonBeginTip,
                "UiItem_RaceBeginTips"
            ],
            ["RacingBetsDangoSkillTip", RacingBetsDangoSkillTip_1.RacingBetsDangoSkillTip,
                "UiItem_RaceSkillRealeaseTips"
            ],
            ["RacingBetsTerrainTip", RacingBetsTerrainTip_1.RacingBetsTerrainTip,
                "UiItem_RaceEnvironmentTips"
            ],
            ["RacingBetsSpecialTip", RacingBetsSpecialTip_1.RacingBetsSpecialTip,
                "UiItem_RaceSkillRealeaseTips"
            ],
            ["RacingBetsDangoFrameTipView", RacingBetsDangoFrameTipView_1.RacingBetsDangoFrameTipView,
                "UiItem_RaceFrontFrame"
            ],
            ["RacingBetsDungeonResultView", RacingBetsDungeonResultView_1.RacingBetsDungeonResultView,
                "UiView_RaceOver"
            ],
            ["RacingBetsDangoActivityOpenTips", RacingBetsDangoActivityOpenTips_1
                .RacingBetsDangoActivityOpenTips, "UiView_RacehorseOpenTips"
            ],
            ["DangoMonopolyMainView", DangoMonopolyMainView_1.DangoMonopolyMainView,
                "UiView_ActivityMonopolyMain"
            ],
            ["DangoMonopolyTaskView", DangoMonopolyTaskView_1.DangoMonopolyTaskView,
                "UiView_PopupActivityReward"
            ],
            ["DangoMonopolyRoundShowView", DangoMonopolyRoundShowView_1.DangoMonopolyRoundShowView,
                "UiItem_ActivityMonopolyInterlude"
            ],
            ["DangoMonopolyResultView", DangoMonopolyResultView_1.DangoMonopolyResultView,
                "UiView_ActivityMonopolySummarize"
            ],
            ["DangoMonopolyBuffActiveView", DangoMonopolyBuffActiveView_1.DangoMonopolyBuffActiveView,
                "UiView_TuanziGet"
            ],
            ["DangoMonopolyRoundBuffShowView", DangoMonopolyRoundBuffShowView_1
                .DangoMonopolyRoundBuffShowView, "UiView_MonopolyCharacteristicPopup"
            ],
            ["DangoMonopolyTipsView", DangoMonopolyTipsView_1.DangoMonopolyTipsView,
                "UiItem_RaceSkillRealeaseTips"
            ],
            ["DangoMonopolyRollDiceView", DangoMonopolyRollDiceView_1.DangoMonopolyRollDiceView,
                "UiView_ActivityMonopolyDice"
            ],
            ["DangoMonopolyTransitionView", DangoMonopolyTransitionView_1.DangoMonopolyTransitionView,
                "UiItem_ActivityMonopolyTrans"
            ],
            ["BabelTowerMainView", BabelTowerMainView_1.BabelTowerMainView, "UiView_BabelTowerMain"],
            ["BabelTowerNormalLevelChoseView", BabelTowerNormalLevelChoseView_1
                .BabelTowerNormalLevelChoseView, "UiView_BabelNormal"
            ],
            ["BabelTowerHardLevelChoseView", BabelTowerHardLevelChoseView_1.BabelTowerHardLevelChoseView,
                "UiView_BabelDifficulty"
            ],
            ["BabelTowerDeTermSelectView", BabelTowerDeTermSelectView_1.BabelTowerDeTermSelectView,
                "UiView_BabelBuffChoose1"
            ],
            ["BabelTowerLevelInfoView", BabelTowerLevelInfoView_1.BabelTowerLevelInfoView,
                "UiView_BabelTeam"
            ],
            ["BabelTowerBuffSelectView", BabelTowerBuffSelectView_1.BabelTowerBuffSelectView,
                "UiView_BabelBuffChoose"
            ],
            ["BabelTowerQuestView", BabelTowerQuestView_1.BabelTowerQuestView, "UiView_BabelCommission"],
            ["BabelTowerItemInfoView", BabelTowerItemInfoView_1.BabelTowerItemInfoView,
                "UiView_BabelSettlementDetail"
            ],
            ["BabelTowerResetView", BabelTowerResetView_1.BabelTowerResetView, "UiItem_BabelResetPopup"],
            ["BabelTowerBuffView", BabelTowerBuffView_1.BabelTowerBuffView, "UiView_BabelBuffView"],
            ["BabelTowerSettlementView", BabelTowerSettlementView_1.BabelTowerSettlementView,
                "UiView_BabelSettlement"
            ],
            ["BabelTowerReviveView", BabelTowerReviveView_1.BabelTowerReviveView,
                "UiView_BabelTowerReviveView"
            ],
            ["BabelTowerNewLevelTipsView", BabelTowerNewLevelTipsView_1.BabelTowerNewLevelTipsView,
                "UiItem_BabelUnlock"
            ],
            ["BabelTowerHardLevelInfoView", BabelTowerHardLevelInfoView_1.BabelTowerHardLevelInfoView,
                "UiView_BabelTeam1"
            ],
            ["TowerDefenseRankView", TowerDefenseRankView_1.TowerDefenseRankView,
                "UiItem_LordGymTipRanking"],
            ["BabelTowerDeTermSelectViewNew", BabelTowerDeTermSelectViewNew_1.BabelTowerDeTermSelectViewNew,
                "UiView_BabelTowerDebuffView"
            ],
            ["BabelTowerHardLevelInfoViewNew", BabelTowerHardLevelInfoViewNew_1
                .BabelTowerHardLevelInfoViewNew, "UiView_BabelPrewar35"
            ],
            ["BabelTowerRankView", BabelTowerRankView_1.BabelTowerRankView, "UiItem_BattleRankView"],
            ["NetworkDetectionView", NetworkDetectionView_1.NetworkDetectionView, "UiItem_NetDetection"],
            ["NetworkDetectionSelectServerView", NetworkDetectionSelectServerView_1
                .NetworkDetectionSelectServerView, "UiItem_XuanFu"
            ],
            ["PlayerTitleInfoTip", PlayerTitleItem_1.PlayerTitleInfoTip, "UiItem_TitleInfoTip"],
            ["BasicGraphicSettingView", BasicGraphicSettingView_1.BasicGraphicSettingView,
                "UiView_SetBrightness"
            ],
            ["PreDownloadView", PreDownloadView_1.PreDownloadView, "UiView_PreDownload"],
            ["AvignonActivityMainView", AvignonMainView_1.AvignonActivityMainView,
                "UiView_CollegeThemeMain"],
            ["AvignonStageTaskView", AvignonStageTaskView_1.AvignonStageTaskView,
                "UiView_CollegeThemeReward"
            ],
            ["ActivityUnlockTipView", AvignonUnlockTipView_1.AvignonUnlockTipView,
                "UiView_CollegeThemeOpenTips"
            ],
            ["DangoAbyssInsSelectView", DangoAbyssInsSelectView_1.DangoAbyssInsSelectView,
                "UiView_CelebrationRaid"
            ],
            ["DangoAbyssEntranceView", DangoAbyssEntranceView_1.DangoAbyssEntranceView,
                "UiView_CelebrationMain"
            ],
            ["DangoAbyssRootView", DangoAbyssRootView_1.DangoAbyssRootView, "UiView_CelebrationRoleMain"],
            ["DangoAbyssLevelUpView", DangoAbyssLevelUpView_1.DangoAbyssLevelUpView,
                "UiView_CelebrationRoleUpgrade"
            ],
            ["DangoAbyssPluginEquipView", DangoAbyssPluginEquipView_1.DangoAbyssPluginEquipView,
                "UiView_PlugLoad"
            ],
            ["DangoAbyssSelectDangoView", DangoAbyssSelectDangoView_1.DangoAbyssSelectDangoView,
                "UiView_SelectDangoRole"
            ],
            ["DangoAbyssPluginRecoveryView", DangoAbyssPluginRecoveryView_1.DangoAbyssPluginRecoveryView,
                "UiView_ChipRecovery"
            ],
            ["DangoAbyssPluginRecoveryResultView", DangoAbyssPluginRecoveryResultView_1
                .DangoAbyssPluginRecoveryResultView, "UiView_ChipRecoveryResult"
            ],
            ["DangoAbyssRankView", DangoAbyssRankView_1.DangoAbyssRankView, "UiView_FriendsRank"],
            ["DangoAbyssWorldView", DangoAbyssWorldView_1.DangoAbyssWorldView, "UiView_CelebrationPark"],
            ["DangoAbyssWorldLoadingView", DangoAbyssWorldLoadingView_1.DangoAbyssWorldLoadingView,
                "UiView_AnniversaryCelebrationLoading"
            ],
            ["DangoAbyssInfoView", DangoAbyssInfoView_1.DangoAbyssInfoView, "UiView_UILevelInfo"],
            ["DangoAbyssTimeLimitRewardView", DangoAbyssTimeLimitRewardView_1.DangoAbyssTimeLimitRewardView,
                "UiView_LimitTimeReward"
            ],
            ["DangoAbyssCommonRewardView", DangoAbyssCommonRewardView_1.DangoAbyssCommonRewardView,
                "UiView_LevelRewardsGet"
            ],
            ["DangoAbyssTimeLimitRewardActivityView", DangoAbyssTimeLimitRewardView_1
                .DangoAbyssTimeLimitRewardView, "UiView_LimitTimeReward"
            ],
            ["DangoAbyssCommonRewardActivityView", DangoAbyssCommonRewardView_1.DangoAbyssCommonRewardView,
                "UiView_LevelRewardsGet"
            ],
            ["DangoAbyssShopView", DangoAbyssShopView_1.DangoAbyssShopView, "UiView_CelebrationShop"],
            ["DangoAbyssGetDangoView", DangoAbyssGetDangoView_1.DangoAbyssGetDangoView, "UiView_TuanziGet"],
            ["DangoAbyssActivityOpen", DangoAbyssActivityOpen_1.DangoAbyssActivityOpen,
                "UiView_CelebrationActivityTips"
            ],
            ["DangoAbyssNpcTips", DangoAbyssNpcTips_1.DangoAbyssNpcTips, "UiView_CelebrationAbuTips"],
            ["DangoAbyssAttributeDetailView", RoleAttributeDetailView_1.RoleAttributeDetailView,
                "UiView_Attribute"
            ],
            ["RogueBattleSummary", RogueBattleSummaryView_1.RogueBattleSummaryView,
                "UIView_RogueBattleSummary"
            ],
            ["RogueBattleMapSummaryView", RogueBattleMapSummaryView_1.RogueBattleMapSummaryView,
                "UiView_BattleRogueMap"
            ],
            ["MapRogueMainView", MapRogueMainView_1.MapRogueMainView, "UiView_MapRogueMain"],
            ["RogueTokenIllustratedView", RogueTokenIllustratedView_1.RogueTokenIllustratedView,
                "UIView_RogueIllustratedView"
            ],
            ["RogueEventIllustratedView", RogueIllustratedEventView_1.RogueIllustratedEventView,
                "UiView_RogueMainTab"
            ],
            ["RogueIllustratedView", RogueIllustratedMainVIew_1.RogueIllustratedView,
                "UiView_RogueHandbookEntrance"
            ],
            ["RogueTaskView", RogueTaskView_1.RogueTaskView, "UiView_RogueQuest"],
            ["RogueDungeonEntryView", RogueDungeonEntryView_1.RogueDungeonEntryView,
                "UiView_RogueSelectLevelMain"
            ],
            ["RogueSeasonEntranceView", RogueSeasonMainView_1.RogueSeasonEntranceView,
                "UiView_RogueEntranceMain"
            ],
            ["RogueResSkillView", RogueResSkillTreeView_1.RogueResSkillView, "UiView_BattleRogueSkill"],
            ["RogueResSkillOverView", RogueResSkillOverView_1.RogueResSkillOverView,
                "UiView_BattleRogueSkillDetail"
            ],
            ["MapRogueGridTakeView", MapRogueGridTakeView_1.MapRogueGridTakeView,
            "UiView_MapRogueGridTake"],
            ["MapRogueGridEventView", MapRogueGridEventView_1.MapRogueGridEventView,
                "UiView_MapRogueRandomEvent"
            ],
            ["RogueResEndingView", RogueEndingCollectionView_1.RogueResEndingView,
                "UiView_RogueCollectMain"],
            ["RogueResEndingSubView", RogueEndingCollectionSubView_1.RogueResEndingSubView,
                "UiView_RogueCollect"
            ],
            ["MapRogueRewardView", MapRogueRewardView_1.MapRogueRewardView, "UiView_MapRogueReward"],
            ["MapRogueEventStartView", MapRogueCommonTipsView_1.MapRogueCommonTipsView,
            "UiView_EventStart"],
            ["MapRogueFloatTipsAView", MapRogueFloatTipsView_1.MapRogueFloatTipsView, "UiView_RogueFloatA"],
            ["MapRogueFloatTipsBView", MapRogueFloatTipsView_1.MapRogueFloatTipsView, "UiView_RogueFloatB"],
            ["MapRogueExploreEndView", MapRogueExploreEndView_1.MapRogueExploreEndView,
                "UiView_MapRogueExploreEnd"
            ],
            ["MapRogueExploreView", MapRogueExploreView_1.MapRogueExploreView, "UiView_MapRogueExplore"],
            ["RogueResTrialView", RogueResTrialPopView_1.RogueResTrialView, "UiItem_RoleTryOut"],
            ["RogueResOpenTips", RogueResOpenTips_1.RogueResOpenTips, "UiView_Rogue23OpenTips"],
            ["RogueBattleTeamRoleSelectView", RogueBattleTeamRoleSelectView_1.RogueBattleTeamRoleSelectView,
                "UiView_RogueSelectRole"
            ],
            ["CiacconaGalView", CiacconaGalView_1.CiacconaGalView, "UiView_PlotReasoning"],
            ["CiacconaGalChapterView", CiacconaGalChapterView_1.CiacconaGalChapterView,
                "UiView_PointSelect"],
            ["CiacconaGalEndingView", CiacconaGalEndingView_1.CiacconaGalEndingView, "UiView_Final"],
            ["CiacconaGalChapterEntryView", CiacconaGalChapterEntryView_1.CiacconaGalChapterEntryView,
                "UiView_ChapterMain"
            ],
            ["CiacconaActivityRewardView", CiacconaActivityRewardView_1.CiacconaActivityRewardView,
                "UiView_ActivityXiaReward"
            ],
            ["CiacconaGalEndingDetailView", CiacconaGalEndingDetailView_1.CiacconaGalEndingDetailView,
                "UiView_FinalDesc"
            ],
            ["TermExplanationCenterView", TermExplanationView_1.TermExplanationView, "UiView_TxtTLink"],
            ["TermExplanationSideView", TermExplanationView_1.TermExplanationView, "UiView_TxtTLinkB"],
            ["FloroRanchTermExplanationCenterView", TermExplanationView_1.TermExplanationView,
                "UiView_PasturePopupM"
            ],
            ["FloroRanchTermExplanationSideView", TermExplanationView_1.TermExplanationView,
                "UiView_PasturePopupMB"
            ],
            ["CumulativeShopTaskView", CumulativeShopTaskView_1.CumulativeShopTaskView,
                "UiView_PointsTasks"],
            ["BirthdayRoleSelectView", BirthdayRoleSelectView_1.BirthdayRoleSelectView,
                "UiView_BirthdayRole"
            ],
            ["BirthdaySelectConfirmView", BirthdaySelectConfirmView_1.BirthdaySelectConfirmView,
                "UiView_BirthdayConfirm"
            ],
            ["BirthdayLetterView", BirthdayLetterView_1.BirthdayLetterView, "UiView_BirthdayLetter"],
            ["RailSlideView", RailSlideView_1.RailSlideView, "UiView_FightSkating"],
            ["MotorcycleRailMoveView", MotorcycleRailMoveView_1.MotorcycleRailMoveView,
                "UiView_MotorcycleSkating"
            ],
            ["ResDownLoadView", ResDownLoadView_1.ResDownLoadView, "UiItem_Download"],
            ["ResDownLoadMeOutOfMemoryView", ResDownLoadMeOutOfMemoryView_1.ResDownLoadMeOutOfMemoryView,
                "UiItem_DownloadMemory"
            ],
            ["ResDownLoadLoadingView", ResDownLoadLoadingView_1.ResDownLoadLoadingView,
                "UiView_DownloadLoading"
            ],
            ["PhantomArenaBattleView", PhantomArenaBattleView_1.PhantomArenaBattleView, "UiView_BattlMain"],
            ["PhantomArenaChangeCardView", PhantomArenaChangeCardView_1.PhantomArenaChangeCardView,
                "UiView_CardChage"
            ],
            ["PhantomArenaBattleLoading", PhantomArenaBattleLoading_1.PhantomArenaBattleLoading,
                "UiView_DesktopLoading"
            ],
            ["PhantomArenaBattleDetailsView", PhantomArenaBattleDetailsView_1.PhantomArenaBattleDetailsView,
                "UiView_BattleAutomatically"
            ],
            ["PhantomArenaBattleVsView", PhantomArenaBattleVsView_1.PhantomArenaBattleVsView,
                "UiView_BattleVs"
            ],
            ["PhantomArenaCoreCardView", PhantomArenaCoreCardView_1.PhantomArenaCoreCardView,
                "UiView_CoreCard"
            ],
            ["PhantomArenaStartView", PhantomArenaStartView_1.PhantomArenaStartView, "UiItem_BattleStart"],
            ["DeckBuilderCardInfoView", DeckBuilderCardInfoView_1.DeckBuilderCardInfoView,
                "UiView_CardDetailPopup"
            ],
            ["PhantomArenaMainView", PhantomArenaMainView_1.PhantomArenaMainView,
                "UiView_OutsideBattleDetail"
            ],
            ["DeckBuilderCardDeleteView", DeckBuilderCardDeleteView_1.DeckBuilderCardDeleteView,
                "UiItem_FilterSoundRemnantArena"
            ],
            ["PhantomArenaCardsRewardView", PhantomArenaCardsRewardView_1.PhantomArenaCardsRewardView,
                "UiView_CardUnlock"
            ],
            ["PhantomArenaCardOutlookRewardView", PhantomArenaCardOutlookRewardView_1
                .PhantomArenaCardOutlookRewardView, "UiView_CardUnlock"
            ],
            ["PhantomArenaEntranceView", PhantomArenaEntranceView_1.PhantomArenaEntranceView,
                "UiView_SoundRemnantArenaEntrance"
            ],
            ["PhantomArenaMatchView", PhantomArenaMatchView_1.PhantomArenaMatchView,
                "UiView_SoundRemnantArenaMatch"
            ],
            ["CollectCardDetailView", CollectCardDetailView_1.CollectCardDetailView,
                "UiView_CardDetailPopup"
            ],
            ["PhantomArenaCollectView", PhantomArenaCollectView_1.PhantomArenaCollectView,
                "UiView_SoundRemnantArenaCollect"
            ],
            ["PhantomArenaCollectViewNew", PhantomArenaCollectView_1.PhantomArenaCollectView,
                "UiView_SoundRemnantArenaCollect"
            ],
            ["PhantomArenaBattleResultView", PhantomArenaBattleResultView_1.PhantomArenaBattleResultView,
                "UiView_SoundRemnantArenaResult"
            ],
            ["PhantomArenaBattleResultViewNew", PhantomArenaBattleResultView_1.PhantomArenaBattleResultView,
                "UiView_SoundRemnantArenaResultTip"
            ],
            ["PhantomArenaMasterInfoView", PhantomArenaMasterInfoView_1.PhantomArenaMasterInfoView,
                "UiView_SoundRemnantArenaLevelUp"
            ],
            ["PhantomArenaRoleCutInView", PhantomArenaRoleCutInView_1.PhantomArenaRoleCutInView,
                "UiView_BattleRoleCutin"
            ],
            ["PhantomArenaEntranceShopMainView", PhantomArenaEntranceShopMainView_1
                .PhantomArenaEntranceShopMainView, "UiView_RewardShopMain"
            ],
            ["DeckRenameInputView", DeckRenameInputView_1.DeckRenameInputView,
                "UiItem_SoundRemnantArenaPopupInputA"
            ],
            ["DeckBuilderQuicklyBuildView", DeckBuilderQuicklyBuildView_1.DeckBuilderQuicklyBuildView,
                "UiItem_SoundRemnantArenaFilterProp"
            ],
            ["PhantomArenaDeckDetailView", PhantomArenaDeckDetailView_1.PhantomArenaDeckDetailView,
                "UiView_SoundRemnantArenaOpponent"
            ],
            ["PhantomArenaDeckDetailViewNew", PhantomArenaDeckDetailView_1.PhantomArenaDeckDetailView,
                "UiView_SoundRemnantArenaOpponentNew"
            ],
            ["PhantomArenaCardBattleLoadingView", PhantomArenaCardBattleLoadingView_1
                .PhantomArenaCardBattleLoadingView, "UiView_CardBattleLoading_Prefab"
            ],
            ["PhantomArenaBattleFloatTips", PhantomArenaBattleTimeCountTips_1.PhantomArenaBattleFloatTips,
                "UiView_CountDown_Prefab"
            ],
            ["PhantomArenaRoleUnlockView", PhantomArenaRoleUnlockView_1.PhantomArenaRoleUnlockView,
                "UiView_ObtainPopup"
            ],
            ["PhantomArenaBadgeUnlockView", PhantomArenaBadgeUnlockView_1.PhantomArenaBadgeUnlockView,
                "UiView_ObtainPopup"
            ],
            ["PhantomArenaBattleDamageView", PhantomArenaBattleDamageView_1.PhantomArenaBattleDamageView,
                "UiItem_SoundRemnantArenaNum"
            ],
            ["PhantomArenaActivityOpen", PhantomArenaActivityOpen_1.PhantomArenaActivityOpen,
                "UiView_PhantomArenaActivityTips"
            ],
            ["PhantomArenaHelpView", PhantomArenaHelpView_1.PhantomArenaHelpView,
                "UiItem_SoundRemnantArenaHelp"
            ],
            ["PhantomArenaRewardView", PhantomArenaRewardView_1.PhantomArenaRewardView,
                "UiView_SoundRemnantArenaRewards"
            ],
            ["MoraleIndomitableLevelView", MoraleIndomitableLevelView_1.MoraleIndomitableLevelView,
                "UiView_MoraleLevelEffect"
            ],
            ["MoraleOccupiedSuccessView", MoraleOccupiedSuccessView_1.MoraleOccupiedSuccessView,
                "UiView_MoraleOccupiedSuccess"
            ],
            ["MoraleLevelDecreaseView", MoraleLevelDecreaseView_1.MoraleLevelDecreaseView,
                "UiView_MoraleLevelDecline"
            ],
            ["MoraleAreaSumView", MoraleAreaSumView_1.MoraleAreaSumView, "UiView_MoraleMap"],
            ["MoraleAreaInfoView", MoraleAreaInfoView_1.MoraleAreaInfoView, "UiView_MoraleMapDetail"],
            ["MoraleBuffView", MoraleBuffView_1.MoraleBuffView, "UiView_MoraleBuff"],
            ["MoraleBuffAddTips", MoraleBuffAddTips_1.MoraleBuffAddTips, "UiItem_BuffTips"],
            ["MoraleBuffActiveTips", MoraleBuffActiveTips_1.MoraleBuffActiveTips, "UiItem_AcquireForB"],
            ["MoraleAreaBuffActiveTips", MoraleAreaBuffActiveTips_1.MoraleAreaBuffActiveTips,
                "UiItem_AcquireForB"
            ],
            ["MoraleAreaProgressTips", MoraleAreaProgressTips_1.MoraleAreaProgressTips,
                "UiView_MapOccProgress"
            ],
            ["MoralePrompt", MoralePrompt_1.MoralePrompt, "MoralePrompt"],
            ["TrapDefenseBdSumView", TrapDefenseBdSumView_1.TrapDefenseBdSumView, "UiView_GainGuideMain"],
            ["TrapDefenseBdQualityView", TrapDefenseBdQualityView_1.TrapDefenseBdQualityView,
                "UiView_GainGuideDetail"
            ],
            ["TrapDefenseBdBuffSelectView", TrapDefenseBdBuffSelectView_1.TrapDefenseBdBuffSelectView,
                "UiView_TowerDefenseInsideBuff"
            ],
            ["TrapDefenseBdBuffGetView", TrapDefenseBdBuffGetView_1.TrapDefenseBdBuffGetView,
                "UiView_TowerDefenseGenreGet"
            ],
            ["TrapDefenseBdBuffStrengthenView", TrapDefenseBdBuffStrengthenView_1
                .TrapDefenseBdBuffStrengthenView, "UiView_TowerDefenseGenreStrengthen"
            ],
            ["TrapDefenseRoundTips", TrapDefenseRoundTips_1.TrapDefenseRoundTips,
                "UiItem_TowerDefenseWellen"
            ],
            ["TrapDefenseEventShopOpenTips", TrapDefenseEventShopOpenTips_1.TrapDefenseEventShopOpenTips,
                "UiView_TowerDefenseTips2"
            ],
            ["TrapDefenseEventTerrainChangeTips", TrapDefenseEventTerrainChangeTips_1
                .TrapDefenseEventTerrainChangeTips, "UiView_TowerDefenseTips1"
            ],
            ["TrapDefenseEventBossComingTips", TrapDefenseEventBossComingTips_1
                .TrapDefenseEventBossComingTips, "UiView_TowerDefenseTips3"
            ],
            ["TrapDefenseRewardView", TrapDefenseRewardView_1.TrapDefenseRewardView,
                "UiView_TowerDefenseReward"
            ],
            ["TrapDefenseBuildingDevelopMainView", TrapDefenseBuildingDevelopMainView_1
                .TrapDefenseBuildingDevelopMainView, "UiView_Workshop"
            ],
            ["TrapDefenseBuildingDevelopPreviewView", TrapDefenseBuildingDevelopPreviewView_1
                .TrapDefenseBuildingDevelopPreviewView, "UiView_StrengthenPreview"
            ],
            ["TrapDefenseBuildingDevelopBranchSelectView", TrapDefenseBuildingDevelopBranchSelectView_1
                .TrapDefenseBuildingDevelopBranchSelectView, "UiView_BranchSelectView"
            ],
            ["TrapDefensePauseView", TrapDefensePauseView_1.TrapDefensePauseView,
                "UiView_TowerDefensePause"],
            ["TrapDefenseCountDownTips", TrapDefenseCountDownTips_1.TrapDefenseCountDownTips,
                "UiItem_TowerDefenseStar"
            ],
            ["TrapDefenseResultView", TrapDefenseResultView_1.TrapDefenseResultView,
                "UiView_TowerDefenseFightResult"
            ],
            ["TrapDefenseBuildingMachineInfoView", TrapDefenseBuildingMachineInfoView_1
                .TrapDefenseBuildingMachineInfoView, "UiView_BuildingAttInfo"
            ],
            ["TrapDefenseBuildingGangsInfoView", TrapDefenseBuildingGangsInfoView_1
                .TrapDefenseBuildingGangsInfoView, "UiView_GangsInfoDetail"
            ],
            ["TrapDefenseMonsterView", TrapDefenseMonsterView_1.TrapDefenseMonsterView,
                "UiView_EnemyDetailMain"
            ],
            ["TrapDefenseTalentTreeView", TrapDefenseTalentTreeView_1.TrapDefenseTalentTreeView,
                "UiView_SkillTreeMain"
            ],
            ["TrapDefenseMainView", TrapDefenseMainView_1.TrapDefenseMainView, "UiView_OutsideLevelMode"],
            ["TrapDefenseFixedRewardView", TrapDefenseFixedRewardView_1.TrapDefenseFixedRewardView,
                "UiView_FixedRewards"
            ],
            ["TrapDefenseMainLevelView", TrapDefenseMainLevelView_1.TrapDefenseMainLevelView,
                "UiView_NormalLevelMode"
            ],
            ["TrapDefenseRougeLevelView", TrapDefenseRougeLevelView_1.TrapDefenseRougeLevelView,
                "UiView_RogueLevelMode"
            ],
            ["TrapDefenseMapView", TrapDefenseMapView_1.TrapDefenseMapView, "UiView_ActivityTowerMap"],
            ["TrapDefenseShopView", TrapDefenseShopView_1.TrapDefenseShopView, "UiItem_TowerDefenseStore"],
            ["TrapDefenseTransitionView", TrapDefenseTransitionView_1.TrapDefenseTransitionView,
                "UiView_TowerDefenseLoading"
            ],
            ["TrapDefenseActivityUnlockView", ActivityGeneralTipView_1.ActivityGeneralTipView,
                "UiView_TowerDefensepeningTips"
            ],
            ["ShowerInviteView", ShowerInviteView_1.ShowerInviteView, "UiView_BathSelectRole"],
            ["ShowerMainView", ShowerMainView_1.ShowerMainView, "UiView_BathSkill"],
            ["MoonTogetherMainView", MoonTogetherMainView_1.MoonTogetherMainView, "UiView_BathSkill"],
            ["MoonTogetherInviteView", MoonTogetherInviteView_1.MoonTogetherInviteView, "UiView_MoonView"],
            ["QuestReviewMainView", QuestReviewMainView_1.QuestReviewMainView, "UiView_MissionReview"],
            ["QuestReviewDetailView", QuestReviewDetailView_1.QuestReviewDetailView,
                "UiView_InformationPlot"
            ],
            ["QuestReviewTipsView", QuestReviewTipsView_1.QuestReviewTipsView, "UiItem_MstTipsB"],
            ["FilterSettingView", FilterSettingView_1.FilterSettingView, "UiView_FilterSet"],
            ["BeginnerCarnivalMainView", BeginnerCarnivalMainView_1.BeginnerCarnivalMainView,
                "UiView_NewPlayerCelebration"
            ],
            ["BeginnerCarnivalRoleTaskView", BeginnerCarnivalRoleTaskView_1.BeginnerCarnivalRoleTaskView,
                "UiView_PlayerCelebrationReward"
            ],
            ["BeginnerCarnivalTaskView", BeginnerCarnivalTaskView_1.BeginnerCarnivalTaskView,
                "UiView_PlayerCelebrationRewardA"
            ],
            ["BeginnerCarnivalChoseRoleView", BeginnerCarnivalChoseRoleView_1.BeginnerCarnivalChoseRoleView,
                "UiItem_SelectedRolePopupActivity24"
            ],
            ["BeginnerCarnivalUnlockTipView", ActivityGeneralTipView_1.ActivityGeneralTipView,
                "UiView_PlayerCelebrationTips"
            ],
            ["ActivityUnlockTipSevenHillsView", SevenHillsUnlockTipView_1.SevenHillsUnlockTipView,
                "UiView_QiQiuOpeningTips"
            ],
            ["SevenHillsMainView", SevenHillsMainView_1.SevenHillsMainView, "UiView_QiQiuEntryMain"],
            ["SevenHillsStageTaskView", SevenHillsStageTaskView_1.SevenHillsStageTaskView,
                "UiView_QiQiuReward"
            ],
            ["FloroRanchMainView", FloroRanchMainView_1.FloroRanchMainView, "UiView_ActivityPastureMain"],
            ["FloroRanchCardSelectView", FloroRanchCardSelectView_1.FloroRanchCardSelectView,
                "UiView_PastureChooseCard"
            ],
            ["FloroRanchCardGroupSelectView", FloroRanchCardGroupSelectView_1.FloroRanchCardGroupSelectView,
                "UiView_PastureChooseCardB"
            ],
            ["FloroRanchPhaseTargetView", FloroRanchPhaseTargetView_1.FloroRanchPhaseTargetView,
                "UiView_ActivityPastureAim_Prefab"
            ],
            ["FloroRanchPhaseSettleView", FloroRanchPhaseSettleView_1.FloroRanchPhaseSettleView,
                "UiView_ActivityPastureJieSuan_Prefab"
            ],
            ["FloroRanchCommonTipsView", FloroRanchCommonTipsView_1.FloroRanchCommonTipsView,
                "UiView_PastureCardTip"
            ],
            ["FloroRanchDungeonSelectView", FloroRanchDungeonSelectView_1.FloroRanchDungeonSelectView,
                "UiView_PastureSelectLevel"
            ],
            ["FloroRanchGamePlayExplainView", FloroRanchGamePlayExplainView_1.FloroRanchGamePlayExplainView,
                "UiItem_PasturePopupHelpDetail"
            ],
            ["FloroRanchGamePlayView", FloroRanchGamePlayView_1.FloroRanchGamePlayView,
                "UiView_PastureBattleMain"
            ],
            ["FloroRanchDungeonFailSettleView", FloroRanchDungeonFailSettleView_1
                .FloroRanchDungeonFailSettleView, "UiView_ActivityPastureSeltFail"
            ],
            ["FloroRanchDungeonSuccessSettleView", FloroRanchDungeonSuccessSettleView_1
                .FloroRanchDungeonSuccessSettleView, "UiView_ActivityPastureSeltWin"
            ],
            ["FloroRanchDungeonEndlessSettleView", FloroRanchDungeonEndlessSettleView_1
                .FloroRanchDungeonEndlessSettleView, "UiView_ActivityPastureSeltEnd"
            ],
            ["FloroRanchHandBookView", FloroRanchHandBookView_1.FloroRanchHandBookView,
                "UiView_PasturePopupTuJian"
            ],
            ["FloroRanchLimitRewardView", FloroRanchLimitRewardView_1.FloroRanchLimitRewardView,
                "UiView_PastureRewardB"
            ],
            ["FloroRanchPermanentRewardView", FloroRanchPermanentRewardView_1.FloroRanchPermanentRewardView,
                "UiView_PastureRewardA"
            ],
            ["FloroRanchRaceSelectView", FloroRanchRaceSelectView_1.FloroRanchRaceSelectView,
                "UiView_ActivityPastureRaceSelect"
            ],
            ["FloroRanchRandomEventView", FloroRanchRandomEventView_1.FloroRanchRandomEventView,
                "UiView_ActivityPastureEvent"
            ],
            ["FloroRanchShopView", FloroRanchShopView_1.FloroRanchShopView, "UiView_ActivityPastureShop"],
            ["FloroRanchShopTipView", FloroRanchShopTipView_1.FloroRanchShopTipView,
                "UiView_ActivityPastureShopTip"
            ],
            ["FloroRanchSkillView", FloroRanchSkillView_1.FloroRanchSkillView,
                "UiView_ActivityPastureSkillSelect"
            ],
            ["FloroRanchTechnologyView", FloroRanchTechnologyView_1.FloroRanchTechnologyView,
                "UiView_PastureSkill"
            ],
            ["FloroRanchIncomeDetailView", FloroRanchIncomeDetailView_1.FloroRanchIncomeDetailView,
                "UiView_PastureDetails"
            ],
            ["FloroRanchConfirmBoxView", FloroRanchConfirmBoxView_1.FloroRanchConfirmBoxView,
                "UiView_PasturePopupS"
            ],
            ["FloroRanchPauseView", FloroRanchPauseView_1.FloroRanchPauseView,
            "UiView_ActivityPastureExit"],
            ["FloroRanchSkillTipView", FloroRanchSkillTipView_1.FloroRanchSkillTipView,
                "UiView_PastureSkillTip"
            ],
            ["FloroRanchHelpView", FloroRanchHelpView_1.FloroRanchHelpView, "UiItem_PasturePopupHelp"],
            ["FloroRanchComicView", FloroRanchComicView_1.FloroRanchComicView, "UiView_PastureComic01"],
            ["FloroRanchComicView2", FloroRanchComicView_1.FloroRanchComicView, "UiView_PastureComic02"],
            ["FloroRanchComicView3", FloroRanchComicView_1.FloroRanchComicView, "UiView_PastureComic03"],
            ["FloroRanchComicView4", FloroRanchComicView_1.FloroRanchComicView, "UiView_PastureComic04"],
            ["FloroRanchUnlockTipView", FloroRanchUnlockTipView_1.FloroRanchUnlockTipView,
                "UiView_PasteOpen"
            ],
            ["FloroRanchWeeklyMainView", FloroRanchWeeklyMainView_1.FloroRanchWeeklyMainView,
                "UiView_PastureSelectLevelWeekly"
            ],
            ["FloroRanchRecommendTipView", FloroRanchRecommendTipView_1.FloroRanchRecommendTipView,
                "UiView_ActivityPastureShopTip"
            ],
            ["KingShipMainView", KingShipMainView_1.KingShipMainView, "UiView_ReignsMain"],
            ["KingShipResultView", KingShipResultView_1.KingShipResultView, "UiView_ReignsResult"],
            ["KingShipLoadingView", KingShipLoadingView_1.KingShipLoadingView, "UiView_ReignsLoading"],
            ["KingShipPlotView", KingShipPlotView_1.KingShipPlotView, "UiView_ReignsPlog"],
            ["KingShipFailView", KingShipFailView_1.KingShipFailView, "UiView_ReignsFail"],
            ["LifePointDrawEntranceView", LifePointDrawEntranceView_1.LifePointDrawEntranceView,
                "UiView_ColorfulMain"
            ],
            ["LifePointDrawDetailView", LifePointDrawDetailView_1.LifePointDrawDetailView,
                "UiView_ColorfulInfoDetail"
            ],
            ["NightmareLordFloatTips", GenericPromptFloatTipsBase_1.GenericPromptFloatTipsBase,
                "UiView_LairdBossTips"
            ],
            ["NightmareSpawnPointFloatTips", GenericPromptFloatTipsBase_1.GenericPromptFloatTipsBase,
                "UiView_MonsterTips"
            ],
            ["HonamiStoryInventoryView", HonamiStoryInventoryView_1.HonamiStoryInventoryView,
                "UiView_HonamiStoryBackpackMain"
            ],
            ["HonamiStoryBackpackView", HonamiStoryBackpackView_1.HonamiStoryBackpackView,
                "UiView_HonamiStoryBackpack"
            ],
            ["HonamiStoryPickUpBackpackView", HonamiStoryPickUpBackpackView_1.HonamiStoryPickUpBackpackView,
                "UiView_HonamiStoryPickUpBackpack"
            ],
            ["HonamiStoryPickUpMobileView", HonamiStoryPickUpMobileView_1.HonamiStoryPickUpMobileView,
                "UiView_HonamiStoryPickUpBackpack"
            ],
            ["HonamiStorySettleSuccessView", HonamiStorySettleSuccessView_1.HonamiStorySettleSuccessView,
                "UiView_HonamiStoryResultTipsSuccess"
            ],
            ["HonamiStorySettleFailView", HonamiStorySettleFailView_1.HonamiStorySettleFailView,
                "UiView_HonamiStoryResultTipsFail"
            ],
            ["HonamiStorySellConfirmBoxView", HonamiStorySellConfirmBoxView_1.HonamiStorySellConfirmBoxView,
                "UiItem_TipsSell"
            ],
            ["HonamiStoryQuestView", HonamiStoryQuestView_1.HonamiStoryQuestView,
            "UiView_HonamiStoryQuest"],
            ["HonamiStoryQuestFinishView", HonamiStoryQuestFinishView_1.HonamiStoryQuestFinishView,
                "UiView_MissionFinish"
            ],
            ["HonamiStoryShopView", HonamiStoryShopView_1.HonamiStoryShopView, "UiView_HonamiStoryShopA"],
            ["HonamiStoryMascotCollectBookView", HonamiStoryMascotCollectBookView_1
                .HonamiStoryMascotCollectBookView, "UiView_CollectBook"
            ],
            ["HonamiStoryMainLoadingView", HonamiStoryMainLoadingView_1.HonamiStoryMainLoadingView,
                "UiView_HonamiStoryMainLoading"
            ],
            ["HonamiStorySmallLoadingView", HonamiStorySmallLoadingView_1.HonamiStorySmallLoadingView,
                "UiView_HonamiStorySmallLoading"
            ],
            ["HonamiStoryLoadingView", HonamiStoryLoadingView_1.HonamiStoryLoadingView,
                "UiView_HonamiStoryLoading"
            ],
            ["HonamiStoryPermanentTaskView", HonamiStoryPermanentTaskView_1.HonamiStoryPermanentTaskView,
                "UiView_HonamiStoryPermanentTask"
            ],
            ["HonamiStoryLimitTaskView", HonamiStoryLimitTaskView_1.HonamiStoryLimitTaskView,
                "UiView_HonamiStoryLimitTask"
            ],
            ["HonamiStoryTechnologyView", HonamiStoryTechnologyView_1.HonamiStoryTechnologyView,
                "UiView_HonamiStorySkillTree"
            ],
            ["HonamiStoryLevelInfoView", HonamiStoryLevelInfoView_1.HonamiStoryLevelInfoView,
                "UiView_HonamiStoryLevelSelect"
            ],
            ["HonamiStoryItemCollectView", HonamiStoryItemCollectView_1.HonamiStoryItemCollectView,
                "UiView_HonamiStoryIllustrated"
            ],
            ["HonamiStoryMainView", HonamiStoryMainView_1.HonamiStoryMainView, "UiView_HonamiStoryEnter"],
            ["HonamiStoryWeaponSelectView", HonamiStoryWeaponSelectView_1.HonamiStoryWeaponSelectView,
                "UiView_SelectCapybara"
            ],
            ["HonamiStoryTechSuccessEffectView", HonamiStoryTechSuccessEffectView_1
                .HonamiStoryTechSuccessEffectView, "RoleSuccessEffectView"
            ],
            ["HonamiStoryLeaveTip", HonamiStoryLeaveTip_1.HonamiStoryLeaveTip,
            "UiView_HonamiStoryTipLeave"],
            ["HonamiStoryPollutionLevelUpdateView", HonamiStoryPollutionLevelUpdateView_1
                .HonamiStoryPollutionLevelUpdateView, "UiView_HonamiStoryPollutionLevelUpdate"
            ],
            ["HonamiStorySafeLeaveUpdateView", HonamiStorySafeLeaveUpdateView_1
                .HonamiStorySafeLeaveUpdateView, "UiView_HonamiStorySafeLeaveUpdate"
            ],
            ["HonamiWeaponRewardView", HonamiWeaponRewardView_1.HonamiWeaponRewardView,
                "UiView_ReardSpecialTip"
            ],
            ["HonamiStoryUnlockTipView", HonamiStoryUnlockTipsView_1.HonamiStoryUnlockTipView,
                "UiView_HonamiStoryOpeningTips"
            ],
            ["HonamiStoryNewTipsView", HonamiStoryNewTipsView_1.HonamiStoryNewTipsView,
                "UiView_NewItemTips_Prefab"
            ],
            ["CommonGameMainView", CommonGameMainView_1.CommonGameMainView, "UiView_DynFight"],
            ["GreatSwordLevelSelectView", GreatSwordLevelSelectView_1.GreatSwordLevelSelectView,
                "UiView_LevelSelectPopup"
            ],
            ["GreatSwordCountDownView", GreatSwordCountDownView_1.GreatSwordCountDownView,
                "UiView_BlackBladeCountDown"
            ],
            ["GreatSwordOpenTipsView", GreatSwordOpenTipsView_1.GreatSwordOpenTipsView,
                "UiView_BlackBladeOpenTips"
            ],
            ["AstrologyItemInspectView", AstrologyItemInspectView_1.AstrologyItemInspectView,
                "UiView_3DAreaCheck"
            ],
            ["SeekTraceView", SeekTraceView_1.SeekTraceView, "UiView_CrosslineLevel"],
            ["SeekTraceStartView", SeekTraceStartView_1.SeekTraceStartView, "UiView_CrosslineScan"],
            ["AnchorGameplayView", AnchorGameplayView_1.AnchorGameplayView, "UiView_AnchorGameplay"],
            ["Theme26UnlockTipView", Theme26UnlockTipView_1.Theme26UnlockTipView,
                "UiView_Theme26OpeningTips"
            ],
            ["Theme26MainView", Theme26MainView_1.Theme26MainView, "UiView_Theme26EntryMain"],
            ["Theme26StageTaskView", Theme26StageTaskView_1.Theme26StageTaskView, "UiView_Theme26Reward"],
            ["ActivityFunPlayView", ActivityFunPlayView_1.ActivityFunPlayView, "UiView_ActivityInterest"],
            ["LineCrossEntranceView", LineCrossEntranceView_1.LineCrossEntranceView,
                "UiView_CrosslineSelectLevel"
            ],
            ["LineCrossDetailView", LineCrossDetailView_1.LineCrossDetailView, "UiView_CrosslineDifficult"],
            ["MoonSignInMainView", MoonSignInMainView_1.MoonSignInMainView, "UiView_MoonPhaseWish"],
            ["MoonSignInDetailView", MoonSignInDetailView_1.MoonSignInDetailView, "UiView_MoonPhaseDetail"],
            ["MoonSignInRewardView", MoonSignInRewardView_1.MoonSignInRewardView, "UiView_MoonPhaseReward"],
            ["SurvivorsTalentTreeView", SurvivorsTalentTreeView_1.SurvivorsTalentTreeView,
                "UiView_SurvivorsTalentTree"
            ],
            ["SurvivorsTalentUnlockView", SurvivorsTalentUnlockView_1.SurvivorsTalentUnlockView,
                "UiView_SurvivorsTalentTreeUnlock"
            ],
            ["SurvivorsTeamEditView", SurvivorsTeamEditView_1.SurvivorsTeamEditView,
            "UiView_SurvivorsTeam"],
            ["SurvivorsHandbookView", SurvivorsHandbookView_1.SurvivorsHandbookView,
                "UiView_SurvivorsHandbook"
            ],
            ["SurvivorsRogueShopView", SurvivorsRogueShopView_1.SurvivorsRogueShopView,
                "UiView_SurvivorsShop"
            ],
            ["SurvivorsRogueEvolveView", SurvivorsRogueEvolveView_1.SurvivorsRogueEvolveView,
                "UiView_SurvivorsEvolve"
            ],
            ["SurvivorsRogueGeneralObtainView", SurvivorsRogueGeneralObtainView_1
                .SurvivorsRogueGeneralObtainView, "UiView_SurvivorsObatin"
            ],
            ["SurvivorsRogueSettleView", SurvivorsRogueSettleView_1.SurvivorsRogueSettleView,
                "UiView_SurvivorsSettle"
            ],
            ["SurvivorsRogueSettleExternalView", SurvivorsRogueSettleExternalView_1
                .SurvivorsRogueSettleExternalView, "UiView_SurvivorsSettle"
            ],
            ["SurvivorsRogueRewardView", SurvivorsRogueRewardView_1.SurvivorsRogueRewardView,
                "UiView_SurvivorsReward"
            ],
            ["SurvivorsRogueActivityUnlockView", ActivityGeneralTipView_1.ActivityGeneralTipView,
                "UiView_SurvivorsUnlockTips"
            ],
            ["SurvivorsRogueMainView", SurvivorsRogueMainView_1.SurvivorsRogueMainView,
                "UiView_SurvivorsMainView"
            ],
            ["SurvivorsRogueExitView", SurvivorsRogueExitView_1.SurvivorsRogueExitView,
                "UiItem_SurvivorExit"
            ],
            ["SurvivorsCardTips", SurvivorsCardTipsView_1.SurvivorsCardTipsView,
            "UiView_SurvivorsCardTips"],
            ["SurvivorsAttributeDetailView", SurvivorsAttributeDetailView_1.SurvivorsAttributeDetailView,
                "UiView_Attribute"
            ],
            ["SurvivorsLevelDetailView", SurvivorsLevelDetailView_1.SurvivorsLevelDetailView,
                "UiView_SurvivorsLevelDetail"
            ],
            ["SurvivorsTabMainView", SurvivorsTabMainView_1.SurvivorsTabMainView,
            "UiView_SurvivorsTabMain"],
            ["SurvivorsWeaponUnlockView", SurvivorsWeaponUnlockView_1.SurvivorsWeaponUnlockView,
                "UiView_SurvivorsWeaponUnlock"
            ],
            ["SurvivorsWeaponAttributeView", SurvivorsWeaponAttributeView_1.SurvivorsWeaponAttributeView,
                "UiView_SurvivorsWeaponAttribute"
            ],
            ["RoleDevRootView", RoleDevRootView_1.RoleDevRootView, "UiView_RoleDevelopmentPlan"],
            ["RoleSkillMergeView", RoleSkillMergeView_1.RoleSkillMergeView, "UiView_RoleSkillMerge"],
            ["RoleDevelopRootView", RoleDevelopRootView_1.RoleDevelopRootView,
            "UiView_RoleDevelopmentPlan"],
            ["RoleDevelopSelectTargetView", RoleDevelopSelectTargetView_1.RoleDevelopSelectTargetView,
                "UiView_RoleDevelopSetRole"
            ],
            ["ItemHintViewNew", ItemHintViewNew_1.ItemHintViewNew, "UiItem_AcquireList", 1],
            ["QuestTreeMainView", QuestTreeMainView_1.QuestTreeMainView, "UiView_TaskTreeMain_Prefab"],
            ["QuestTreeChapterView", QuestTreeChapterView_1.QuestTreeChapterView,
                "UiView_TeskTreeBranch_Prefab"
            ],
            ["QuestTreeNodeDetailView", QuestTreeNodeDetailView_1.QuestTreeNodeDetailView,
                "UiItem_TaskTreeSidePage"
            ],
            ["QuestTreeNodeImageView", QuestTreeNodeImageView_1.QuestTreeNodeImageView,
                "UiView_TaskTreePic"],
            ["QuestTreeAvailableListView", QuestTreeAvailableListView_1.QuestTreeAvailableListView,
                "UiItem_TaskTreeMission"
            ],
            ["PersonalPlayerTitleUnLockTipsView", PersonalPlayerTitleUnLockTipsView_1
                .PersonalPlayerTitleUnLockTipsView, "UiItem_TitlesUnlockTips"
            ],
            ["EyeProtectView", EyeProtectView_1.EyeProtectView, "UiView_EyeProtectionMode"],
            ["CsViewProxy", CsViewProxy_1.CsViewProxy, ""],
            ["PrizeDrawingMainView", ActivityPrizeDrawingMainView_1.PrizeDrawingMainView,
                "UiView_PrizeDrawingMainView"
            ],
            ["PrizeDrawingTearView", ActivityPrizeDrawingTearView_1.ActivityPrizeDrawingTearView,
                "UiView_PrizeDrawingTearView"
            ],
            ["InfrastructureMainView", InfrastructureMainView_1.InfrastructureMainView,
                "UiView_InfrastructureMain"
            ],
            ["InfrArchiveMainView", InfrArchiveMainView_1.InfrArchiveMainView, "UiView_InfrArchivesMain"],
            ["InfrastructureSettleView", InfrastructureSettleView_1.InfrastructureSettleView,
                "UiView_ResultTip"
            ],
            ["InfrLimitTaskMainView", InfrLimitTaskMainView_1.InfrLimitTaskMainView,
                "UiView_InfrastructureActivityRewardMain"
            ],
            ["InfrastructureShopMainView", InfrastructureShopMainView_1.InfrastructureShopMainView,
                "UiView_InfrastructureExchangeShopMain"
            ],
            ["InfrRoadNetworkMainView", InfrRoadNetworkMainView_1.InfrRoadNetworkMainView,
                "UiView_InfrastructureMap"
            ],
            ["InfrMaterialsDeliveryView", InfrMaterialsDeliveryView_1.InfrMaterialsDeliveryView,
                "UiView_InfrastructurePutUp"
            ],
            ["InfrRoadNetworkInfoView", InfrRoadNetworkInfoView_1.InfrRoadNetworkInfoView,
                "UiView_InfrastructureMapTips"
            ],
            ["InfrOpeningTipsView", ActivityGeneralTipView_1.ActivityGeneralTipView,
                "UiView_InfrastructureOpeningTips"
            ],
            ["RegionalTerminalOverviewView", RegionalTerminalOverviewView_1.RegionalTerminalOverviewView,
                "UiView_TerminalOverview"
            ],
            ["VillageInfrMainView", VillageInfrMainView_1.VillageInfrMainView, "UiView_VillageInfrMain"],
            ["VillageInfrTaskMainView", VillageInfrTaskMainView_1.VillageInfrTaskMainView,
                "UiView_VillageInfrReward"
            ],
            ["VillageInfrBuildFinishTipView", VillageInfrBuildFinishTipView_1.VillageInfrBuildFinishTipView,
                "UiView_VillageInfrBuildFinishedTips"
            ],
            ["VillageInfrWorldBuildView", VillageInfrWorldBuildView_1.VillageInfrWorldBuildView,
                "UiView_VillageInfrWorldBuildInfoView"
            ],
            ["VillageInfrBuildInfoView", VillageInfrBuildInfoView_1.VillageInfrBuildInfoView,
                "UiView_VillageInfrBuildInfoView"
            ],
            ["VillageInfrNewTipsView", VillageInfrNewTipsView_1.VillageInfrNewTipsView,
                "UiItem_ActivityInfrastructureAcquireSkill"
            ],
            ["PilotThrowView", PilotThrowView_1.PilotThrowView, "UiView_LaHaiLuoIronCrossbow"],
            ["DeadEyeJumpRampView", DeadEyeModeView_1.DeadEyeModeView, "UiView_LaHaiLuoTiaoTaiNew"],
            ["DeadEyeFloaterShooterView", DeadEyeFloaterShooterView_1.DeadEyeFloaterShooterView,
                "UiView_LaHaiLuoTiaoTaiNewB"
            ],
            ["SynthesisTipsInfoView", ComposePopupView_1.ComposePopupView, "UiView_SynthesisTipsInfo"],
            ["ActivityPreWarmMainView", ActivityPreWarmMainView_1.ActivityPreWarmMainView,
                "UiView_FrequencyInfoView"
            ],
            ["AdvanceNoticeRootView", AdvanceNoticeRootView_1.AdvanceNoticeRootView,
                "UiView_ActivityPreviewTab"
            ],
            ["SubPackageDownLoadView", SubPackageDownLoadView_1.SubPackageDownLoadView,
                "UiView_LoadingVersion"
            ],
            ["SubPackageDownLoadFreeSpaceTipsView", SubPackageDownLoadFreeSpaceTipsView_1
                .SubPackageDownLoadFreeSpaceTipsView, "UiItem_DownloadMemory"
            ],
            ["SubPackageDownLoadClearTipsView", SubPackageDownLoadClearTipsView_1
                .SubPackageDownLoadClearTipsView, "UiItem_TipsInfo2"
            ],
            ["SubPackageDownLoadMobileClearPopView", SubPackageDownLoadMobileClearPopView_1
                .SubPackageDownLoadMobileClearPopView, "UiItem_ResourceCleanup"
            ],
            ["DrinksSelectRoleView", DrinksSelectRoleView_1.DrinksSelectRoleView,
                "UiView_InviteRoleMixWine"],
            ["DrinksGameplayView", DrinksGamePlayMainView_1.DrinksGamePlayMainView, "UiView_TiaoJiuMain"],
            ["DrinksShowView", DrinksShowView_1.DrinksShowView, "UiItem_TiaoJiuResult"],
            ["ActivityGamePlayPlotView", ActivityGamePlayPlotView_1.ActivityGamePlayPlotView,
                "UiView_TiaoJiuPlot"
            ],
            ["Spring26BrochureView", SpringManorBrochureView_1.SpringManorBrochureView,
                "UiView_SpringFestivalBrochure"
            ],
            ["Spring26AlbumView", SpringManorAlbumView_1.SpringManorAlbumView,
            "UiView_SpringFestivalAlbum"],
            ["Spring26BrochureDetailView", SpringManorBrochureDetailView_1.SpringManorBrochureDetailView,
                "UiView_BrochureDetail"
            ],
            ["Spring26BrochureCompletedView", SpringManorBrochureCompletedView_1
                .SpringManorBrochureCompletedView, "UiView_BrochureCompleted"
            ],
            ["Spring26AlbumPropView", SpringManorAlbumPropView_1.SpringManorAlbumPropView,
                "UiView_AlbumProp"
            ],
            ["GuessJokerGamePlayView", GuessJokerGamePlayView_1.GuessJokerGamePlayView,
                "UiView_GhostCardBattleMain"
            ],
            ["GuessJokerSelectRoleView", GuessJokerSelectRoleView_1.GuessJokerSelectRoleView,
                "UiView_InviteRoleJokerGame"
            ],
            ["GuessJokerSettleWinView", GuessJokerSettleWinView_1.GuessJokerSettleWinView,
                "UiView_GhostCardSettlementWin"
            ],
            ["GuessJokerSettleFailView", GuessJokerSettleFailView_1.GuessJokerSettleFailView,
                "UiView_GhostCardSettlementFail"
            ],
            ["GuessJokerFloatTipsView", GuessJokerFloatTipsView_1.GuessJokerFloatTipsView,
                "UiView_GhostCardTipsTop"
            ],
            ["EncirclePlayView", EncirclePlayView_1.EncirclePlayView, "UiView_EncircleMap"],
            ["EncircleSelectLevelView", EncircleSelectLevelView_1.EncircleSelectLevelView,
                "UiView_EncircleLevel"
            ],
            ["EncircleLevelDetailView", EncircleLevelDetailView_1.EncircleLevelDetailView,
                "UiView_EncircleDifficultySelect"
            ],
            ["EncircleResultView", EncircleResultView_1.EncircleResultView, "UiView_ResultTip"],
            ["WeatherCentralMainView", WeatherCentralMainView_1.WeatherCentralMainView,
                "UiView_WeatherCentralMain"
            ],
            ["WeatherUnlockTips", WeatherUnlockTipsView_1.WeatherUnlockTipsView,
            "UiView_WeatherUnlockTips"],
            ["MotorcycleRootView", MotorcycleRootView_1.MotorcycleRootView, "UiView_MotorcycleCaption"],
            ["MotorcycleRewardPreviewView", MotorcycleRewardPreviewView_1.MotorcycleRewardPreviewView,
                "UiItem_MotorLevelRewardPopup"
            ],
            ["MotorcycleTechTreeDetailView", MotorcycleTechTreeDetailView_1.MotorcycleTechTreeDetailView,
                "UiView_MotorSkillTreeDescript"
            ],
            ["MotorcycleTechTreeLevelDetailView", MotorcycleTechTreeLevelDetailView_1
                .MotorcycleTechTreeLevelDetailView, "UiView_MotorcycleSkillTreeAttribute"
            ],
            ["MotorcycleTechTreeSwitchView", MotorcycleTechTreeSwitchView_1.MotorcycleTechTreeSwitchView,
                "UiView_MotorcycleTechTreeSwitch"
            ],
            ["MotorcycleLevelAttrDetailView", MotorcycleLevelAttrDetailView_1.MotorcycleLevelAttrDetailView,
                "UiView_Attribute"
            ],
            ["MotorcycleConditionView", MotorcycleConditionView_1.MotorcycleConditionView,
                "UiView_ActivityCondition"
            ],
            ["MotorcycleLevelUpView", MotorcycleLevelUpView_1.MotorcycleLevelUpView,
                "UiView_MotorLevelTips"],
            ["MotorcycleDiyRootView", MotorcycleDiyRootView_1.MotorcycleDiyRootView,
                "UiView_MotorcycleDiyCaption"
            ],
            ["MotorcycleDiyEditRootView", MotorcycleDiyEditRootView_1.MotorcycleDiyEditRootView,
                "UiView_MotorcycleDiyCaption"
            ],
            ["MotorcycleDiyImportPresetView", MotorcycleDiyImportPresetView_1.MotorcycleDiyImportPresetView,
                "UiView_MotorcycleDiyLoadPreset"
            ],
            ["MotorcycleDiyOverviewView", MotorcycleDiyOverviewView_1.MotorcycleDiyOverviewView,
                "UiView_MotorcycleDiyOverview"
            ],
            ["MotorcycleDiyEditOverviewView", MotorcycleDiyEditOverviewView_1.MotorcycleDiyEditOverviewView,
                "UiView_MotorcycleDiyOverview"
            ],
            ["MotorcycleDiyStickerPreviewView", MotorcycleDiyStickerPreviewView_1
                .MotorcycleDiyStickerPreviewView, "UiView_MotorcycleDiyStickerPreview"
            ],
            ["MotorcycleDiyDecorationPreviewView", MotorcycleDiyDecorationPreviewView_1
                .MotorcycleDiyDecorationPreviewView, "UiView_MotorcycleDiyDecorationPreview"
            ],
            ["MotorcycleDiyNameInputView", MotorcycleDiyNameInputView_1.MotorcycleDiyNameInputView,
                "UiItem_PopupInputA"
            ],
            ["MotorSkinBuyDetailView", MotorSkinBuyDetailView_1.MotorSkinBuyDetailView,
                "UiView_ShopMotoDetail"
            ],
            ["MotorcycleDiySkinView", MotorcycleDiySkinView_1.MotorcycleDiySkinView,
                "UiView_MotorcycleDiySkin"
            ],
            ["MotorcycleTogetherView", MotorcycleTogetherView_1.MotorcycleTogetherView,
                "UiView_MotorTogether"
            ],
            ["MotorcycleCountDownView", MotorcycleCountDownView_1.MotorcycleCountDownView,
                "UiView_MotorcycleCountdown"
            ],
            ["MotoLinkageRewardView", ActivityMotorLinkageRewardView_1.ActivityMotorLinkageRewardView,
                "UiView_MotoLinkageReward"
            ],
            ["MotorcycleMusicPlayerView", MotorcycleMusicPlayerView_1.MotorcycleMusicPlayerView,
                "UiView_MotorcycleMusicPlayer"
            ],
            ["MotorcycleMusicDetailView", MotorcycleMusicDetailView_1.MotorcycleMusicDetailView,
                "UiView_MusicDetailTips"
            ],
            ["MotorcycleMusicSortView", MotorcycleMusicSortView_1.MotorcycleMusicSortView,
                "UiView_MotorcycleMusicSort"
            ],
            ["MotorMusicNewMusicTips", MotorMusicNewMusicTips_1.MotorMusicNewMusicTips,
                "UiItem_NewMusicTips"
            ],
            ["MotorParkourMainView", MotorParkourMainView_1.MotorParkourMainView,
                "UiView_MotoParkourLevelInfo"
            ],
            ["MotorParkourRewardView", MotorParkourRewardView_1.MotorParkourRewardView,
                "UiView_MotoParkourReward"
            ],
            ["MotorParkourSettleView", MotorParkourSettleView_1.MotorParkourSettleView,
                "UiView_MotoParkourSettlement"
            ],
            ["MotorParkourBattleView", MotorParkourBattleView_1.MotorParkourBattleView,
                "UiView_MotoParkourContestInfo"
            ],
            ["MotorParkourTimerView", MotorParkourTimerView_1.MotorParkourTimerView,
                "UiView_MotorcycleCountdown"
            ],
            ["MotorRaceSettlementView", MotorRaceSettlementView_1.MotorRaceSettlementView,
                "UiView_MotoParkourSettlementB"
            ],
            ["ArtemisActivityRoleChatView", ArtemisActivityRoleChatView_1.ArtemisActivityRoleChatView,
                "UiVIew_RoleChatView"
            ],
            ["ArtemisActivityCertificationView", ArtemisActivityCertificationView_1
                .ArtemisActivityCertificationView, "UiView_CertificationView"
            ],
            ["ArtemisQteView", ArtemisQteView_1.ArtemisQteView, "UiView_ArtemisQte"],
            ["ActivityTagInfoHelpView", ActivityTagInfoHelpView_1.ActivityTagInfoHelpView,
                "UiItem_ComActivityExplanationItem"
            ],
            ["LaHaiLuoCollectView", LaHaiLuoCollectView_1.LaHaiLuoCollectView, "UiView_LahailoSing"],
            ["LaHaiLuoCollectView", LaHaiLuoCollectView_1.LaHaiLuoCollectView, "UiView_LahailoSing"],
            ["RoadBookMainView", RoadBookMainView_1.RoadBookMainView, "UiView_MeteoroMain"],
            ["RoadBookTravelTaskView", RoadBookTravelTaskView_1.RoadBookTravelTaskView,
                "UiView_ThemeMapChange"
            ],
            ["RoadBookPhantomTaskView", RoadBookPhantomTaskView_1.RoadBookPhantomTaskView,
                "UiView_MonsterCollect"
            ],
            ["RoadBookVehicleTaskView", RoadBookVehicleTaskView_1.RoadBookVehicleTaskView,
                "UiView_VehicleChallenge"
            ],
            ["RoadBookLevelTipsView", RoadBookLevelTipsView_1.RoadBookLevelTipsView,
            "UiItem_TravelLevel30"],
            ["ActivityUnlockTipRoadBookView", ActivityGeneralTipView_1.ActivityGeneralTipView,
                "UiView_ThemeOpeningTips30"
            ],
            ["PhoneMsgTipViewA", PhoneMsgTipViewA_1.PhoneMsgTipViewA, "UiItem_PhoneSystemPopA"],
            ["PhoneMsgTipViewB", PhoneMsgTipViewB_1.PhoneMsgTipViewB, "UiItem_PhoneSystemPopB"],
            ["PhoneMsgTipViewC", PhoneMsgTipViewC_1.PhoneMsgTipViewC, "UiItem_PhoneSystemPopC"],
            ["PhoneMsgPanelViewBig", PhoneMsgPanelViewBig_1.PhoneMsgPanelViewBig, "UiView_PhoneSystem"],
            ["PhoneMsgPanelViewSmall", PhoneMsgPanelViewSmall_1.PhoneMsgPanelViewSmall,
                "UiView_PhoneSystemSmall"
            ],
            ["PhoneMsgSettingView", PhoneMsgSettingView_1.PhoneMsgSettingView, "UiView_PhoneSystemSet"],
            ["PhoneViewFilterPanel", PhoneMsgFilters_1.PhoneViewFilterPanel,
            "UiItem_PhoneSystemFilterProp"],
            ["VisionSettlementFloatTips", VisionSettlementTips_1.VisionSettlementTips,
            "UiView_MonsterTips"],
            ["CoopRoleSelectView", CoopRoleSelectView_1.CoopRoleSelectView, "UiView_ActivityRoleCoop"],
            ["CoopEntranceView", CoopEntranceView_1.CoopEntranceView, "UiView_ActivityCoopEntrance"],
            ["CoopSpRewardView", CoopSpRewardView_1.CoopSpRewardView, "UiView_ActivityCoopRewardPopup"],
            ["CoopPhotoPreviewView", CoopPhotoPreviewView_1.CoopPhotoPreviewView,
                "UiView_ActivityCoopPhotoPreview"
            ],
            ["SunSpiritHintView", SunSpiritHintView_1.SunSpiritHintView, "UiItem_LaHaiLuoRiLing"],
            ["SunSpiritLauncherHintView", SunSpiritLauncherHintView_1.SunSpiritLauncherHintView,
                "UiItem_LaHaiLuoRiLing"
            ],
            ["FurnitureDesignView", FurnitureDesignView_1.FurnitureDesignView, "UiView_SpringFestivalDIY"],
            ["FurniturePresetView", FurniturePresetView_1.FurniturePresetView, "UiView_DIYPopup"],
            ["FurnitureHandBookView", FurnitureHandBookView_1.FurnitureHandBookView,
                "UiView_IllustratedFurniture"
            ],
            ["FurnitureGetWayView", FurnitureGetWayView_1.FurnitureGetWayView, "UiView_DIYPopup"],
            ["FurnitureAreaSelectView", FurnitureAreaSelectView_1.FurnitureAreaSelectView,
                "UiView_DIYAreaSelect"
            ],
            ["FurnitureShopView", FurnitureShopView_1.FurnitureShopView, "UiView_SpringFestivalDIYShop"],
            ["WheelTowerRoundSelectView", WheelTowerRoundSelectView_1.WheelTowerRoundSelectView,
                "UiView_WheelTowerRoundSelect"
            ],
            ["WheelTowerBuffSelectView", WheelTowerBuffSelectView_1.WheelTowerBuffSelectView,
                "UiView_WheelTowerBuffSelect"
            ],
            ["WheelTowerTeamSelectView", WheelTowerTeamSelectView_1.WheelTowerTeamSelectView,
                "UiView_WheelTowerTeamSelect"
            ],
            ["WheelTowerModeSelectView", WheelTowerModeSelectView_1.WheelTowerModeSelectView,
                "UiView_ModeSelectMain"
            ],
            ["WheelTowerResultView", WheelTowerResultView_1.WheelTowerResultView,
                "UiView_WheelTowerResultTip"
            ],
            ["WheelTowerRewardView", WheelTowerRewardView_1.ActivityWheelTowerRewardView,
                "UiView_WheelTowerReward"
            ],
            ["WheelTowerRecordPopup", WheelTowerRecordPopupView_1.WheelTowerRecordPopupView,
                "UiView_WheelTowerRecordPopup"
            ],
            ["WheelTowerRoundTipsView", WheelTowerRoundTipsView_1.WheelTowerRoundTipsView,
                "UiItem_TowerDefenseWellen"
            ],
            ["WheelTowerMainView", WheelTowerMainView_1.WheelTowerMainView, "UiView_MowingTowerModeMain"],
            ["WheelTowerModeDetailView", WheelTowerModeDetailView_1.WheelTowerModeDetailView,
                "UiView_BattleTeamRankView"
            ],
            ["WheelTowerPrepareView", WheelTowerPrepareView_1.WheelTowerPrepareView,
                "UiView_MowingTowerModeInfo"
            ],
            ["WheelTowerRecordView", WheelTowerRecordView_1.WheelTowerRecordView,
            "UiView_BattleRecordView"],
            ["WheelTowerEnhanceRoleView", WheelTowerEnhanceRoleView_1.WheelTowerEnhanceRoleView,
                "UiView_StrengthenRole"
            ],
            ["WheelTowerLoadingView", WheelTowerLoadingView_1.WheelTowerLoadingView,
                "UiView_WheelTowerLoading"
            ],
            ["WheelTowerSettlementView", WheelTowerSettlementView_1.WheelTowerSettlementView,
                "UiView_WheelTowerSettlement"
            ],
            ["WheelTowerBossHandBookView", WheelTowerBossHandBookView_1.WheelTowerBossHandBookView,
                "UiView_WheelTowerBossHandBook"
            ],
            ["WheelTowerLimitRewardView", WheelTowerLimitRewardView_1.WheelTowerLimitRewardView,
                "UiView_WheelTowerLimitReward"
            ],
            ["WheelTowerRecommendView", WheelTowerRecommendView_1.WheelTowerRecommendView,
                "UiItem_MowingTower32LineupPopup"
            ],
            ["WheelTowerScoreLevelRuleView", WheelTowerScoreLevelRuleView_1.WheelTowerScoreLevelRuleView,
                "UiView_BattleTargetView"
            ],
            ["WheelTowerBossBuffTip", WheelTowerBossBuffTip_1.WheelTowerBossBuffTip,
                "UiView_MowingTowerBuffCardDetail32"
            ],
            ["WheelTowerSeasonRewardView", WheelTowerSeasonRewardView_1.WheelTowerSeasonRewardView,
                "UiView_WheelTowerSeasonReward"
            ],
            ["WheelTowerCoverRecordPopupView", WheelTowerCoverRecordPopupView_1
                .WheelTowerCoverRecordPopupView, "UiView_WheelTowerCoverRecordPopup"
            ],
            ["WheelTowerReviewView", WheelTowerReviewView_1.WheelTowerReviewView,
                "UiView_HistoryReviewMain"],
            ["RollBlockView", RollBlockView_1.RollBlockView, "UiView_CubeMove"],
            ["CookSchoolMechanismRootView", CookRootView_1.CookRootView, "UiView_CookRoot_Prefab"],
            ["PanoramicPointUnlockTipsView", PanoramicPointUnlockTipsView_1.PanoramicPointUnlockTipsView,
                "UiItem_MstTipsB"
            ],
            ["ActivityNewPlayerSupportTrialRoleView", ActivityNewPlayerSupportTrialRoleView_1
                .ActivityNewPlayerSupportTrialRoleView, "UiView_BeginnerSupportRoleTrial"
            ],
            ["ActivityNewPlayerSupportRewardView", ActivityNewPlayerSupportRewardView_1
                .ActivityNewPlayerSupportRewardView, "UiView_RewardTipBeginnerSupport"
            ],
            ["ActivityNewPlayerSupportStartupView", ActivityNewPlayerSupportStartupView_1
                .ActivityNewPlayerSupportStartupView, "UiView_BeginnerSupportStart"
            ],
            ["NewPlayerAdventureV2View", NewPlayerAdventureV2View_1.NewPlayerAdventureV2View,
                "UiView_NewcomerSupportDevelop"
            ],
            ["RegressBpBuyLevelView", RegressBpBuyLevelView_1.RegressBpBuyLevelView,
                "UiItem_BattlePassBuyPopup"
            ],
            ["RegressBpPayView", RegressBpPayView_1.RegressBpPayView, "UiView_CircumfluenceBPBuyTips"],
            ["RegressBpLevelUpTipsView", RegressBpLevelUpTipsView_1.RegressBpLevelUpTipsView,
                "UiView_LevelUpTips"
            ],
            ["DeviceInfoView", DeviceInfoView_1.DeviceInfoView, "UiView_DeviceInfo"],
            ["Spring26AtmosphereLevelView", SpringManorAtmosphereView_1.SpringManorAtmosphereView,
                "UiView_Spring26AtmosphereLevel"
            ],
            ["Spring26RewardView", SpringMonorRewardView_1.SpringMonorRewardView, "UiView_Spring26Reward"],
            ["Spring26QuestView", SpringManorQuestView_1.SpringManorQuestView, "UiView_Spring26Quest"],
            ["Spring26LoadingView", SpringManorLoadingView_1.SpringManorLoadingView,
                "UiView_Spring26Loading"
            ],
            ["Spring26AtmosphereLevelUpView", SpringManorAtmosphereLevelUpView_1
                .SpringManorAtmosphereLevelUpView, "UiItem_Spring26AtmosphereLevelTips"
            ],
            ["Spring26UnlockView", SpringManorUnlockView_1.SpringManorUnlockView,
                "UiItem_Spring26UnlockTips"
            ],
            ["Spring26GameplayEntryView", SpringManorGameplayEntryView_1.SpringManorGameplayEntryView,
                "UiView_Spring26GameplayEntry"
            ],
            ["Spring26WeaponExhibitView", SpringManorWeaponExhibitView_1.SpringManorWeaponExhibitView,
                "UiView_WeaponDisplayTable"
            ],
            ["Spring26PhantomExhibitView", SpringManorPhantomExhibitView_1.SpringManorPhantomExhibitView,
                "UiView_EchoDisplayTable"
            ],
            ["Spring26ActivityOpenView", SpringManorActivityOpenView_1.SpringManorActivityOpenView,
                "UiItem_Spring26ActivityOpenTips"
            ],
            ["Spring26RoleSelectView", SpringManorRoleSwitchView_1.SpringManorRoleSwitchView,
                "UiView_QuickSelectRole"
            ],
            ["FeedbackRewardMainView", FeedbackRewardMainView_1.FeedbackRewardMainView,
                "UiView_PlayerFeedback"
            ],
            ["FeedbackRewardStartView", FeedbackRewardStartView_1.FeedbackRewardStartView,
                "UiView_FeedbackRewardTips"
            ],
            ["MotorcycleArrowCollectionSelectView", MotorcycleArrowCollectionSelectView_1
                .MotorcycleArrowCollectionSelectView, "UiView_CollectionMain"
            ],
            ["MotorFightMainView", MotorFightMainView_1.MotorFightMainView, "UiItem_MotorFightLevelSelect"],
            ["MotorcycleArrowCollectionTipsView", MotorcycleArrowCollectionTipsView_1
                .MotorcycleArrowCollectionTipsView, "UiView_CollectionTip"
            ],
            ["MotorFightRewardView", MotorFightRewardView_1.MotorFightRewardView,
            "UiView_MotorFightReward"],
            ["MotorFightLevelDetailView", MotorFightLevelDetailView_1.MotorFightLevelDetailView,
                "UiView_MotorFightLevelDetail"
            ],
            ["MotorFightRoleSelectView", MotorFightRoleSelectView_1.MotorFightRoleSelectView,
                "UiView_MotorFightSelectRole"
            ],
            ["MotorFightHandBookView", MotorFightHandBookView_1.MotorFightHandBookView,
                "UiView_MotorFightCollectionList"
            ],
            ["MotorFightTalentTreeView", MotorFightTalentTreeView_1.MotorFightTalentTreeView,
                "UiView_MotorFightSkillTree"
            ],
            ["MotorFightSuccessView", MotorFightSuccessView_1.MotorFightSuccessView,
                "UiView_MotorcycleBattleResult"
            ],
            ["MotorFightFailView", MotorFightFailView_1.MotorFightFailView, "UiView_ResultTip"],
            ["MotorFightArchiveTip", MotorFightArchiveTip_1.MotorFightArchiveTip, "UiItem_MotorcyclePopup"],
            ["MotorFightPauseView", MotorFightPauseView_1.MotorFightPauseView,
                "UiView_MotorcycleBattleStop"],
            ["MotorFightAttrDetailView", MotorFightAttrDetailView_1.MotorFightAttrDetailView,
                "UiView_MotorcycleBattleAttri"
            ],
            ["MotorFightItemTips", MotorFightItemTips_1.MotorFightItemTips, "UiView_CollectionTip"],
            ["MotorFightRankView", MotorFightRankView_1.MotorFightRankView, "UiView_RankList"],
            ["MotorFightRankDetailView", MotorFightRankDetailView_1.MotorFightRankDetailView,
                "UiView_RankDetailInfo1"
            ],
            ["PhantomInteractSummonView", PhantomInteractSummonView_1.PhantomInteractSummonView,
                "UiView_PhantomVisionSummon"
            ],
            ["PhantomInteractEditView", PhantomInteractEditView_1.PhantomInteractEditView,
                "UiView_PhantomVisionEdit"
            ],
            ["FindSunSpiritView", FindSunSpiritView_1.FindSunSpiritView, "UiView_FindSunSpirit"],
            ["TotalTopUpPreviewView", TotalTopUpPreviewView_1.TotalTopUpPreviewView,
                "UiView_RewardPreviewRoot"
            ],
            ["TotalTopUpPickRoleRewardView", TotalTopUpPickRoleRewardView_1.TotalTopUpPickRoleRewardView,
                "UiView_CumulativeRechargeRoleReward"
            ],
            ["RoleGiftSplashView", RoleGiftSplashView_1.RoleGiftSplashView, "UiView_PresentShow"],
            ["KurotatoTabMainView", KurotatoTabMainView_1.KurotatoTabMainView, "UiView_KurotatoTabMain"],
            ["KurotatoAttrSelectMainView", KurotatoAttrSelectMainView_1.KurotatoAttrSelectMainView,
                "UiView_KurotatoAttriSelect"
            ],
            ["KurotatoBoxDropMainView", KurotatoBoxDropMainView_1.KurotatoBoxDropMainView,
                "UiView_KurotatoDropBox"
            ],
            ["KurotatoContentView", KurotatoContentView_1.KurotatoContentView, "UiView_KurotatoDynMain"],
            ["KurotatoShopMainView", KurotatoShopMainView_1.KurotatoShopMainView, "UiView_KurotatoShop"],
            ["KurotatoAttributeDetailView", KurotatoAttributeDetailView_1.KurotatoAttributeDetailView,
                "UiView_KurotatoOvervierAttriDetail"
            ],
            ["KurotatoPopupDetailView", KurotatoPopupDetailView_1.KurotatoPopupDetailView,
                "UiView_KurotatoPopupAttribute"
            ],
            ["KurotatoPopupItemDetailView", KurotatoPopupItemDetailView_1.KurotatoPopupItemDetailView,
                "UiView_KurotatoPopupWeapon"
            ],
            ["KurotatoSettleView", KurotatoSettleView_1.KurotatoSettleView, "UiView_KurotatoSettlement"],
            ["KurotatoEnemyDetailBookMainView", KurotatoEnemyDetailBookMainView_1
                .KurotatoEnemyDetailBookMainView, "UiView_SurvivorEnemyDetail"
            ],
            ["KurotatoRoleSelectView", KurotatoRoleSelectView_1.KurotatoRoleSelectView,
                "UiView_SurvivorMain"
            ],
            ["KurotatoHandBookView", KurotatoHandBookView_1.KurotatoHandBookView, "UiView_KurotatoTabMain"],
            ["KurotatoLevelSelectView", KurotatoLevelSelectView_1.KurotatoLevelSelectView,
                "UiView_SurvivorLevelSelect"
            ],
            ["KurotatoActivityOpenView", KurotatoActivityOpen_1.KurotatoActivityOpen,
                "UiView_SurvivorOpenTips"
            ],
            ["KurotatoMainView", KurotatoMainView_1.KurotatoMainView, "UiView_SurvivorLevelMain"],
            ["KurotatoLimitedTimeRewardView", KurotatoLimitedTimeRewardView_1.KurotatoLimitedTimeRewardView,
                "UiView_SurvivorLimitedReward"
            ],
            ["KurotatoNormalRewardView", KurotatoNormalRewardView_1.KurotatoNormalRewardView,
                "UiView_SurvivorPermReward"
            ],
            ["KurotatoPauseView", KurotatoPauseView_1.KurotatoPauseView, "UiView_KurotatoPause"],
            ["KurotatoPopupWeaponDetailView", KurotatoPopupWeaponDetailView_1.KurotatoPopupWeaponDetailView,
                "UiView_KurotatoItemTips"
            ],
            ["KurotatoPopupUnlockRoleView", KurotatoPopupUnlockRoleView_1.KurotatoPopupUnlockRoleView,
                "UiView_KurotatoRoleTips"
            ],
            ["KurotatoPopupSaveView", KurotatoPopupSaveView_1.KurotatoPopupSaveView,
                "UiItem_KurotatoSavePopup"
            ],
            ["KurotatoShopOpenTipView", KurotatoShopOpenTipView_1.KurotatoShopOpenTipView,
                "UiView_KurotatoShopTips"
            ],
            ["FeiXuePreheatRewardView", FeiXuePreheatRewardView_1.FeiXuePreheatRewardView,
                "UiView_FeixueRewards"
            ],
            ["FeiXuePreheatMainView", FeiXuePreheatMainView_1.FeiXuePreheatMainView,
                "UiView_FeixueEventMain"
            ],
            ["TetrisPlayView", TetrisPlayView_1.TetrisPlayView, "UiView_CubeMain"],
            ["TetrisLevelDetailView", TetrisLevelDetailView_1.TetrisLevelDetailView,
                "UiView_CubeLevelDetail"
            ],
            ["TetrisSelectLevelView", TetrisSelectLevelView_1.TetrisSelectLevelView, "UiView_CubeLevel"],
            ["TetrisTipsWinView", TetrisTipsView_1.TetrisTipsWinView, "UiItem_CubeTipsSuccess"],
            ["TetrisTipsTargetView", TetrisTipsView_1.TetrisTipsTargetView, "UiItem_CubeTipsAim"],
            ["TetrisTipsLoseView", TetrisTipsView_1.TetrisTipsLoseView, "UiItem_CubeTipsNotSpaceA"],
            ["TetrisTipsEndLessEndView", TetrisTipsView_1.TetrisTipsEndLessEndView,
                "UiItem_CubeTipsNotSpaceB"
            ],
            ["TetrisTipsEndLessStartView", TetrisTipsView_1.TetrisTipsEndLessStartView,
                "UiItem_CubeTipsStart"
            ],
            ["TetrisLoadingView", TetrisLoadingView_1.TetrisLoadingView, "UiView_CubeLoading"],
            ["ChatPopView", ChatPopView_1.ChatPopView, "UiItem_CubeChat"],
            ["DropCatchLevelSelectView", DropCatchLevelSelectView_1.DropCatchLevelSelectView,
                "UiView_GoldCatchLevelSelect"
            ],
            ["DropCatchRoleDetailView", DropCatchRoleDetailView_1.DropCatchRoleDetailView,
                "UiView_GoldCatchRoleDetail"
            ],
            ["DropCatchDropItemDetailView", DropCatchDropItemDetailView_1.DropCatchDropItemDetailView,
                "UiView_DropItemDetail"
            ],
            ["DropCatchGameplayView", DropCatchGameplayView_1.DropCatchGameplayView,
            "UiView_GoldCatchGame"],
            ["DropCatchGameplayPauseView", DropCatchGameplayPauseView_1.DropCatchGameplayPauseView,
                "UiView_GoldCatchPause"
            ],
            ["DropCatchGameplayResultView", DropCatchGameplayResultView_1.DropCatchGameplayResultView,
                "UiView_GoldCatchResult"
            ],
            ["DropCatchStartGameView", DropCatchStartGameView_1.DropCatchStartGameView,
                "UiView_GoldCatchGameStart"
            ],
            ["DropCatchChatPopView", ChatPopView_1.ChatPopView, "UiItem_GoldCatchPoltChat"],
            ["FlagChallengeRewardView", FlagChallengeRewardView_1.FlagChallengeRewardView,
                "UiView_FlagChallengeRewards"
            ],
            ["FlagChallengeSelectRoleView", FlagChallengeSelectRoleView_1.FlagChallengeSelectRoleView,
                "UiView_FlagChallengeSelectRole"
            ],
            ["FlagChallengeBuffView", FlagChallengeBuffView_1.FlagChallengeBuffView,
                "UiView_FlagChallengeBuff"
            ],
            ["FlagChallengeOccupiedSuccessView", FlagChallengeOccupiedSuccessView_1
                .FlagChallengeOccupiedSuccessView, "UiView_FlagChallengeOccupiedSuccess"
            ],
            ["FlagChallengeSettleView", FlagChallengeSettleView_1.FlagChallengeSettleView,
                "UiView_ResultTip"
            ],
            ["FlagChallengeReviveView", FlagChallengeReviveView_1.FlagChallengeReviveView,
                "UiView_Revive_Prefab"
            ],
            ["FlagChallengePauseView", FlagChallengePauseView_1.FlagChallengePauseView,
                "UiView_MoralePause"],
            ["FlagChallengeMainView", FlagChallengeMainView_1.FlagChallengeMainView,
                "UiView_Activity32MoraleMap"
            ],
            ["FlagChallengeAreaDetailView", FlagChallengeAreaDetailView_1.FlagChallengeAreaDetailView,
                "UiView_FlagChallengeMapDetail"
            ],
            ["FlagChallengeBuffActiveTips", FlagChallengeBuffActiveTips_1.FlagChallengeBuffActiveTips,
                "UiItem_AcquireForB"
            ],
            ["FlagChallengePrompt", FlagChallengePrompt_1.FlagChallengePrompt, "UiView_MoraleStateTips"],
            ["CoopRoleSelectView", CoopRoleSelectView_1.CoopRoleSelectView, "UiView_ActivityRoleCoop"],
            ["CoopEntranceView", CoopEntranceView_1.CoopEntranceView, "UiView_ActivityCoopEntrance"],
            ["CoopUpGrateView", CoopUpGrateView_1.CoopUpGrateView, "UiView_ActivityCoopUpGrate"],
            ["RhythmShipGameView", RhythmShipGameView_1.RhythmShipGameView, "UiView_RhythmShipGame"],
            ["RhythmShipGameEndTipView", RhythmShipGameEndTipView_1.RhythmShipGameEndTipView,
                "UiView_RhythmShipEndTip"
            ],
            ["RhythmShipCalibrationView", RhythmShipCalibrationView_1.RhythmShipCalibrationView,
                "UiView_RhythmShipCalibration"
            ],
            ["RhythmShipChoseLevelView", RhythmShipChoseLevelView_1.RhythmShipChoseLevelView,
                "UiView_RhythmShipLevel"
            ],
            ["RhythmShipQuickSelectLevelView", RhythmShipQuickSelectLevelView_1
                .RhythmShipQuickSelectLevelView, "UiView_RhythmShipSelectLevel"
            ],
            ["RhythmShipChoseRoleView", RhythmShipChoseRoleView_1.RhythmShipChoseRoleView,
                "UiView_RhythmShipSelectRole"
            ],
            ["RhythmShipRatingView", RhythmShipRatingView_1.RhythmShipRatingView, "UiView_RhythmShipRank"],
            ["RhythmShipTaskView", RhythmShipTaskView_1.RhythmShipTaskView, "UiView_RhythmShipReward"],
            ["RhythmShipLimitTaskView", RhythmShipLimitTaskView_1.RhythmShipLimitTaskView,
                "UiView_RhythmShipRewardLimit"
            ],
            ["RhythmShipSettlementView", RhythmShipSettlementView_1.RhythmShipSettlementView,
                "UiView_RhythmShipSettlement"
            ],
            ["RhythmShipPauseView", RhythmShipPauseView_1.RhythmShipPauseView, "UiView_RhythmShipPause"],
            ["RhythmShipSetView", RhythmShipSetView_1.RhythmShipSetView, "UiView_RhythmShipSet"],
            ["RhythmShipSetTipsView", RhythmShipSetTipsView_1.RhythmShipSetTipsView,
                "UiView_RhythmShipData"],
            ["MenuDetailPopView", MenuDetailPopView_1.MenuDetailPopView, "UiView_MenuDetailPop"],
            ["PhantomFilterPopupView", PhantomFilterPopupView_1.PhantomFilterPopupView,
                "UiView_EchoFilterPopup"
            ],
            ["PhantomBatchConfirmPopupView", PhantomBatchConfirmPopupView_1.PhantomBatchConfirmPopupView,
                "UiItem_EchoDisposePopup"
            ],
            ["PhantomMainPropertyPopupView", PhantomMainPropertyPopupView_1.PhantomMainPropertyPopupView,
                "UiItem_FilterPropertyPopup"
            ],
            ["PhantomSmartDiscardPopupView", PhantomSmartDiscardPopupView_1.PhantomSmartDiscardPopupView,
                "UiItem_EchoSmartDiscardPopup"
            ],
            ["ProjectorPuzzleView", ProjectorPuzzleView_1.ProjectorPuzzleView, "UiView_ProjectorMain"],
            ["WuWuLogisticsMissionView", WuWuLogisticsMissionView_1.WuWuLogisticsMissionView,
                "UiView_WuwuLogisticsMissionMain"
            ],
            ["TetrisGameView", SlidingBlocksView_1.SlidingBlocksView, "UiView_CubeLevel2"],
            ["TetrisSettlementView", SlidingBlocksSettlementView_1.SlidingBlocksSettlementView,
                "UiView_ResultTip"
            ],
            ["TetrisGameLoading", SlidingBlocksLoadingView_1.SlidingBlocksLoadingView,
                "UiView_CubeLoading2"],
            ["PinballPlotView", PinballPlotView_1.PinballPlotView, "UiItem_AVG"],
            ["PinballRoleGainView", PinballRoleGainView_1.PinballRoleGainView, "UiView_RoleGet"],
            ["PinballSettleResultView", PinballSettleResultView_1.PinballSettleResultView,
                "UiView_CatapultStorySettlement"
            ],
            ["PinballMainRootView", PinballMainRootView_1.PinballMainRootView, "UiView_PinballMainRoot"],
            ["PinballWeaponDecomposeView", PinballWeaponDecomposeView_1.PinballWeaponDecomposeView,
                "UiView_PinballWeaponDecompose"
            ],
            ["PinballRoleView", PinballRoleView_1.PinballRoleView, "UiView_RoleRoot"],
            ["PinballRevivePopupView", PinballBattleRevivePopupView_1.PinballBattleRevivePopupView,
                "UiItem_PinballRevivePopup"
            ],
            ["PinballLoadingView", PinballLoadingView_1.PinballLoadingView, "UiView_PinballLoading"],
            ["PinballRankView", PinballRankView_1.PinballRankView, "UiView_CatapultStoryRank"],
            ["PinballPermanentRewardView", PinballPermanentRewardView_1.PinballPermanentRewardView,
                "UiView_PermanentReward"
            ],
            ["PinballLimitedRewardView", PinballLimitedRewardView_1.PinballLimitedRewardView,
                "UiView_LimitedTimeReward"
            ],
            ["PinballShopView", PinballShopView_1.PinballShopView, "UiView_CatapultStoryShop"],
            ["PinballExchangePopView", GameplayExchangePopView_1.GameplayExchangePopView,
                "UiItem_CatapultStoryExchangePopup"
            ],
            ["PinballWeaponEquipView", PinballWeaponEquipView_1.PinballWeaponEquipView,
                "UiView_OutSideWeapon"
            ],
            ["PinballMonsterDetailView", PinballMonsterDetailView_1.PinballMonsterDetailView,
                "UiView_OutSideMonster"
            ],
            ["PinballRoleSelectView", PinballRoleSelectView_1.PinballRoleSelectView,
                "UiView_OutSideRoleList"
            ],
            ["PinballAttributeDetailView", PinballAttributeDetailView_1.PinballAttributeDetailView,
                "UiView_CatapultStoryAttribute"
            ],
            ["PinballFilterView", PinballFilterView_1.PinballFilterView, "UiItem_CatapultStorySortProp"],
            ["PinballWeaponDecomposeResultView", PinballWeaponDecomposeResultView_1
                .PinballWeaponDecomposeResultView, "UiItem_WeaponDecomposeResult"
            ],
            ["PinballBattlePauseView", PinballBattlePauseView_1.PinballBattlePauseView,
                "UiView_PinballBattlePause"
            ],
            ["PinballSuccessTipsView", PinballBattleTipsBase_1.PinballBattleTipsBase,
                "UiItem_PinballSuccessTips"
            ],
            ["PinballFailureTipsView", PinballBattleTipsBase_1.PinballBattleTipsBase,
                "UiItem_PinballFailureTips"
            ],
            ["PinballWaveStartTipsView", PinballBattleLevelStartTips_1.PinballBattleLevelStartTips,
                "UiItem_PinballWaveStartTips"
            ],
            ["PinballBossComingTipsView", PinballBattleBossComingTips_1.PinballBattleBossComingTips,
                "UiItem_PinballBossComingTips"
            ],
            ["PinballRoleSkillReleaseTipsView", PinballBattleRoleSkillReleaseTips_1
                .PinballBattleRoleSkillReleaseTips, "UiItem_PinballRoleSkillReleaseTips"
            ],
            ["PinballRoleSkillMaxTipsView", PinballBattleRoleSkillMaxTips_1.PinballBattleRoleSkillMaxTips,
                "UiItem_PinballRoleSkillMaxTips"
            ],
            ["PinballBossSkillTipsView", PinballBattleBossSkillTips_1.PinballBattleBossSkillTips,
                "UiItem_PinballBossSkillTips"
            ],
            ["PinballMainHelpView", HelpView_1.HelpView, "UiItem_CatapultStoryHelp_Prefab"],
            ["ActivityUnlockTipCatapultStoryView", ActivityGeneralTipView_1.ActivityGeneralTipView,
                "UiView_CatapultStoryOpeningTips"
            ],
            ["PinballBubbleView", PinballBubbleView_1.PinballBubbleView, "UiItem_CutScene_Bubble"],
            ["BossPilingMainView", BossPilingMainView_1.BossPilingMainView, "UiView_BossPilingBossSelect"],
            ["BossPilingLevelView", BossPilingLevelView_1.BossPilingLevelView,
                "UiView_BossPilingChallengeDetail"
            ],
            ["BossPilingBuffView", BossPilingBuffView_1.BossPilingBuffView,
                "UiView_BossPilingCollectionList"
            ],
            ["BossPilingLevelDescView", BossPilingLevelDescView_1.BossPilingLevelDescView,
                "UiView_BossPilingBossDetail"
            ],
            ["BossPilingTaskView", BossPilingTaskView_1.BossPilingTaskView, "UiView_BossrushRewardA"],
            ["BossPilingSettleView", BossPilingSettleView_1.BossPilingSettleView, "UiView_ResultTip"],
            ["BossPilingKeyBuffFloatView", BossPilingKeyBuffFloatView_1.BossPilingKeyBuffFloatView,
                "UiItem_BossPilingGameBuff"
            ],
            ["BossPilingNewBuffTipsView", BossPilingNewBuffTipsView_1.BossPilingNewBuffTipsView,
                "UiView_NewItemTips_Prefab"
            ],
            ["PinballFormationView", PinballFormationView_1.PinballFormationView, "UiView_PinBallTeam"],
            ["PinballFormationSelectRoleView", PinballFormationSelectRoleView_1
                .PinballFormationSelectRoleView, "UiView_PinBallChooseRole"
            ],
            ["RoleSkillBranchPopView", FormationRoleSkillBranchPopView_1.RoleSkillBranchPopView,
                "UiItem_PopupTag"
            ],
            ["CommonComicView", ComicView_1.ComicView, "UiView_PlotManhua"],
            ["MotorDecalLinkRewardView", MotorDecalLinkRewardView_1.MotorDecalLinkRewardView,
                "UiView_MotoLinkageReward33"
            ],
            ["RoleDevelopWorldDropEnoughTips", RoleDevelopWorldDropEnoughTipsView_1
                .RoleDevelopWorldDropEnoughTipsView, "UiItem_RoleDevelopList"
            ],
            ["GachaAccumulateBonusView", GachaAccumulateBonusView_1.GachaAccumulateBonusView,
                "UiView_CumulativeDraw"
            ],
            ["ItemRewardSelectView", ItemRewardSelectView_1.ItemRewardSelectView,
                "UiView_ActivityLuckdrawSelectRole"
            ],
            ["ItemConvertTipsView", ItemConvertTipsView_1.ItemConvertTipsView, "UiItem_ExchangeTipsInfo"],
            ["ItemExpiredAutoConvertTipsView", ItemExpiredAutoConvertTipsView_1
                .ItemExpiredAutoConvertTipsView, "UiItem_ExchangeListTipsInfo"
            ],
            ["GolemHackingGameView", GolemHackingGameView_1.GolemHackingGameView,
            "UiView_GolemHackingMain"],
            ["GolemHackingGameTipsPopView", GolemHackingGameTipsPopView_1.GolemHackingGameTipsPopView,
                "UiView_GolemHackingHelpTips"
            ],
            ["GolemHackingResultPop", GolemHackingResultPop_1.GolemHackingResultPop,
            "UiView_HackingResult"],
            ["GolemHackingLevelMainView", GolemHackingLevelMainView_1.GolemHackingLevelMainView,
                "UiView_GolemHackingLevelMain"
            ],
            ["GolemHackingLevelDetailView", GolemHackingLevelDetailView_1.GolemHackingLevelDetailView,
                "UiView_GolemHackingLevelInfoDetail"
            ],
            ["AdamSmasherSelectView", AdamSmasherSelectView_1.AdamSmasherSelectView,
                "UiView_CyberpunkChallenge"
            ],
            ["AdamSmasherFormationView", AdamSmasherFormationView_1.AdamSmasherFormationView,
                "UiView_ChallengeRoleSelected"
            ],
            ["AdamSmasherChallengeFailView", AdamSmasherChallengeFailView_1.AdamSmasherChallengeFailView,
                "UiView_Revive_Prefab"
            ],
            ["CyberPunkTrialRoleView", CyberPunkTrialRoleView_1.CyberPunkTrialRoleView,
                "UiView_CyberpunkRoleTrial"
            ],
            ["CyberPunkTaskView", CyberPunkTaskView_1.CyberPunkTaskView, "UiView_Reward"],
            ["CyberpunkConfirmBoxView", CyberpunkConfirmBoxView_1.CyberpunkConfirmBoxView,
                "UiView_CyberpunkPopUp"
            ],
            ["CyberpunkLoadingView", CyberpunkLoadingView_1.CyberpunkLoadingView,
            "UiView_CyberpunkLoading"],
            ["CyberpunkCountDownView", SimpleLogicTreeCountDownView_1.SimpleLogicTreeCountDownView,
                "UiItem_CyberpunkCountDown"
            ],
            ["CommonQuickHackView", CommonQuickHackView_1.CommonQuickHackView,
            "UiView_CommonQuickHackView"],
            ["BattleQuickHackView", BattleQuickHackView_1.BattleQuickHackView,
            "UiView_BattleQuickHackView"],
            ["QuickHackCameraControlView", QuickHackCameraControlView_1.QuickHackCameraControlView,
                "UiView_QuickHackCameraControlView"
            ],
            ["ProjectionPhotoView", ProjectionPhotoView_1.ProjectionPhotoView,
                "UiView_LuoselaProjectionMain"
            ],
            ["MenuViewPopView", MenuView_1.MenuView, "UiView_Setting_Prefab"],
            ["SplineConstrainedDrag", SplineConstrainedDragView_1.SplineConstrainedDragView,
                "UiView_ClockworkMansionMain"
            ],
            ["DollGrabMachineView", DollGrabMachineView_1.DollGrabMachineView, "UiView_ClawMachineMain"],
            ["DollGrabShowcaseView", DollGrabShowcaseView_1.DollGrabShowcaseView, "UiView_CubeMove"],
            ["DollGrabMachineCountDownView", DollGrabMachineCountDownView_1.DollGrabMachineCountDownView,
                "UiView_CountDownThreeSeconds"
            ],
            ["DollGrabFloatCountDownView", DollGrabFloatCountDownView_1.DollGrabFloatCountDownView,
                "UiView_CountDown_Prefab"
            ],
            ["DollGrabMachineTimeUpView", DollGrabMachineEndView_1.DollGrabMachineEndView,
                "UiView_ClawMachineTimeUp"
            ],
            ["DollGrabMachineGetAllView", DollGrabMachineEndView_1.DollGrabMachineEndView,
                "UiView_ClawMachineGetAll"
            ],
            ["DollGrabMachineSeltView", DollGrabMachineSeltView_1.DollGrabMachineSeltView,
                "UiView_ClawMachineSelt"
            ],
            ["DollGrabMachinePauseView", DollGrabMachinePauseView_1.DollGrabMachinePauseView,
                "UiView_ClawMachinePause"
            ],
            ["DollGrabMachineHelpInfoView", DollGrabMachineHelpInfoView_1.DollGrabMachineHelpInfoView,
                "UiView_ClawMachineExplanation"
            ],
            ["WriteLetterView", WriteLetterView_1.WriteLetterView, "UiView_WriteLetter"],
            ["QteHourglassView", QteHourglassView_1.QteHourglassView, "UiItem_QTESandglass"],
            ["MultiMotorMainView", MultiMotorMainView_1.MultiMotorMainView,
                "UiView_MotoRaceOnlineContestInfo"
            ],
            ["MultiMotorChoseLevelView", MultiMotorChoseLevelView_1.MultiMotorChoseLevelView,
                "UiView_MotorRaceOnlineLevel"
            ],
            ["MultiMotorSettlementView", MultiMotorSettlementView_1.MultiMotorSettlementView,
                "UiView_MotorRaceOnlineSettlement"
            ],
            ["MultiMotorRewardView", MultiMotorParkourRewardView_1.MultiMotorParkourRewardView,
                "UiView_MotoParkourReward"
            ],
            ["QuestMultiLineView", QuestMultiLineView_1.QuestMultiLineView, "UiView_MissionMap"],
            ["QuestMultiLineTipsView", QuestMultiLineTipsView_1.QuestMultiLineTipsView, "UiItem_MstTipsB"],
            ["MengZhouCollectView", MengZhouCollectView_1.MengZhouCollectView, "UiView_MengZhouSing"],
            ["RoleLangCustomView", RoleLangCustomView_1.RoleLangCustomView,
                "UiView_RolrVoiceActingSettingMain"
            ],
            ["RoleLangRemoveView", RoleLangRemoveView_1.RoleLangRemoveView, "UiView_VoiceActingRemoveView"],
            ["RealmBetweenMainView", RealmBetweenMainView_1.RealmBetweenMainView, "UiView_MeteoroMain35"],
            ["RealmBetweenTravelTaskView", RealmBetweenTravelTaskView_1.RealmBetweenTravelTaskView,
                "UiView_ThemeMapTask"
            ],
            ["RealmBetweenPhantomTaskView", RealmBetweenPhantomTaskView_1.RealmBetweenPhantomTaskView,
                "UiView_MonsterCollectGuide"
            ],
            ["RealmBetweenVehicleTaskView", RealmBetweenVehicleTaskView_1.RealmBetweenVehicleTaskView,
                "UiView_TaskChallenge"
            ],
            ["RealmBetweenLevelTipsView", RealmBetweenLevelTipsView_1.RealmBetweenLevelTipsView,
                "UiItem_ThemeMapTravelLevel35"
            ],
            ["ActivityUnlockTipRealmBetweenView", ActivityGeneralTipView_1.ActivityGeneralTipView,
                "UiView_ThemeOpeningTips35"
            ],
            ["SheriffMainView", SheriffMainView_1.SheriffMainView, "UiView_SkyEyeMain"],
            ["SheriffReportPop", SheriffReportPop_1.SheriffReportPop, "UiView_EventDetailPopup"],
            ["SheriffAnalysisResultPop", SheriffAnalysisResultPop_1.SheriffAnalysisResultPop,
                "UiView_SkyEyeReasoningPopup"
            ],
            ["SheriffShowClueViewPop", SheriffShowClueViewPop_1.SheriffShowClueViewPop,
            "UiView_SkyEyeMain"],
            ["SheriffErrorView", SheriffErrorView_1.SheriffErrorView, "UiView_SkyEyeCertification"],
            ["FirstPersonTurretView", FirstPersonTurretView_1.FirstPersonTurretView,
                "UiView_XFCityDecisiveBattleFight"
            ],
            ["FirstPersonTurretCrosshairView", FirstPersonTurretCrosshairView_1
                .FirstPersonTurretCrosshairView, "UiView_DecisiveBattleCrosshair"
            ],
            ["SheriffShopView", SheriffShopView_1.SheriffShopView, "UiView_SkyEyeShop"],
            ["SheriffStartTrackPopupView", SheriffStartTrackPopupView_1.SheriffStartTrackPopupView,
                "UiItem_SkyEyeTrackPopup"
            ],
            ["SheriffArrestPopupView", SheriffArrestPopupView_1.SheriffArrestPopupView,
                "UiItem_SkyEyeArrestPopup"
            ],
            ["SheriffCriminalIdentityConfirmedView", SheriffCriminalIdentityConfirmedView_1
                .SheriffCriminalIdentityConfirmedView, "UiView_SkeEyeConfirmPopup"
            ],
            ["WuWaGoView", WuWaGoView_1.WuWaGoView, "UiView_WutheringWavesGoMain"],
            ["WuWaGoPauseView", WuWaGoPauseView_1.WuWaGoPauseView, "UiView_WutheringWavesGoPause"],
            ["WuWaGoPopupView", WuWaGoPopupView_1.WuWaGoPopupView, "UiView_WutheringWavesGoPopup"],
            ["WheelTowerMedalDetailView", WheelTowerMedalDetailView_1.WheelTowerMedalDetailView,
                "UiView_MedalsDetailPop"
            ],
            ["WheelTowerSeasonMedalView", WheelTowerSeasonMedalView_1.WheelTowerSeasonMedalView,
                "UiView_MowingTowerMedalsView"
            ],
            ["WheelTowerSeasonOverviewView", WheelTowerSeasonOverviewView_1.WheelTowerSeasonOverviewView,
                "UiView_AllSeasonView"
            ],
            ["WheelTowerSeasonReviewView", WheelTowerSeasonReviewView_1.WheelTowerSeasonReviewView,
                "UiView_SeasonReview"
            ],
            ["WheelTowerMedalRuleView", WheelTowerMedalRuleView_1.WheelTowerMedalRuleView,
                "UiView_BattleTargetView"
            ],
            ["NewcomerJourneyChoseRoleView", NewcomerJourneyChoseRoleView_1.NewcomerJourneyChoseRoleView,
                "UiItem_SelectedRolePopupActivity24"
            ],
            ["NewcomerSplashView", NewcomerSplashView_1.NewcomerSplashView, "UiView_NewcomerSplashView"]
        ])
    }
}
exports.UiViewManager = UiViewManager;
//# sourceMappingURL=UiViewManager.js.map
