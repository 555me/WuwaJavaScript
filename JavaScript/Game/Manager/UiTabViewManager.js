"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiTabViewManager = void 0;
const AdvanceNoticeNewActivityTabView_1 = require(
        "../Module/Activity/ActivityContent/AdvanceNotice/AdvanceNoticeNewActivityTabView"),
    AdvanceNoticeNewAreaTabView_1 = require(
        "../Module/Activity/ActivityContent/AdvanceNotice/AdvanceNoticeNewAreaTabView"),
    AdvanceNoticeNewEnemyTabView_1 = require(
        "../Module/Activity/ActivityContent/AdvanceNotice/AdvanceNoticeNewEnemyTabView"),
    AdvanceNoticeNewJourneyTabView_1 = require(
        "../Module/Activity/ActivityContent/AdvanceNotice/AdvanceNoticeNewJourneyTabView"),
    AdvanceNoticeNewRoleTabView_1 = require(
        "../Module/Activity/ActivityContent/AdvanceNotice/AdvanceNoticeNewRoleTabView"),
    AdvanceNoticeNewSkinTabView_1 = require(
        "../Module/Activity/ActivityContent/AdvanceNotice/AdvanceNoticeNewSkinTabView"),
    AdvanceNoticeNewSystemOptimizeTabView_1 = require(
        "../Module/Activity/ActivityContent/AdvanceNotice/AdvanceNoticeNewSystemOptimizeTabView"),
    BossRushBuffSelectView_1 = require("../Module/Activity/ActivityContent/BossRush/BossRushBuffSelectView"),
    BossRushLevelDetailView_1 = require("../Module/Activity/ActivityContent/BossRush/BossRushLevelDetailView"),
    BossRushRewardView_1 = require("../Module/Activity/ActivityContent/BossRush/BossRushRewardView"),
    BossRushSelectView_1 = require("../Module/Activity/ActivityContent/BossRush/BossRushSelectView"),
    FishingTimeLimitRewardTabView_1 = require(
        "../Module/Activity/ActivityContent/Fishing/Activity/View/FishingTimeLimitRewardTabView"),
    FishingTimeLimitShopTabView_1 = require(
        "../Module/Activity/ActivityContent/Fishing/Activity/View/FishingTimeLimitShopTabView"),
    DockyardBuyTabView_1 = require("../Module/Activity/ActivityContent/Fishing/Dockyard/Shop/DockyardBuyTabView"),
    DockyardSellTabView_1 = require("../Module/Activity/ActivityContent/Fishing/Dockyard/Shop/DockyardSellTabView"),
    FishingNormalTechView_1 = require("../Module/Activity/ActivityContent/Fishing/FishingTech/FishingNormalTechView"),
    FishingRoleTechView_1 = require("../Module/Activity/ActivityContent/Fishing/FishingTech/FishingRoleTechView"),
    RewardShopTabView_1 = require("../Module/Activity/ActivityContent/MoonChasing/Main/Reward/Shop/RewardShopTabView"),
    RewardTargetTabView_1 = require(
        "../Module/Activity/ActivityContent/MoonChasing/Main/Reward/Target/RewardTargetTabView"),
    PinballRoleAttributeTabView_1 = require(
        "../Module/Activity/ActivityContent/Pinball/View/Role/PinballRoleAttributeTabView"),
    PinballRoleWeaponTabView_1 = require(
        "../Module/Activity/ActivityContent/Pinball/View/Role/PinballRoleWeaponTabView"),
    RegressBpRewardTabView_1 = require("../Module/Activity/ActivityContent/Regress/BPView/RegressBpRewardTabView"),
    RegressBpTaskTabView_1 = require("../Module/Activity/ActivityContent/Regress/BPView/RegressBpTaskTabView"),
    AdventureTargetView_1 = require("../Module/AdventureGuide/Views/AdventureTargetView"),
    MonsterDetectView_1 = require("../Module/AdventureGuide/Views/MonsterDetectView"),
    NewSoundAreaView_1 = require("../Module/AdventureGuide/Views/NewSoundAreaView"),
    PeriodicityChallengeView_1 = require("../Module/AdventureGuide/Views/PeriodicityChallengeView"),
    CalabashCollectTabView_1 = require("../Module/Calabash/New/CalabashCollect/CalabashCollectTabView"),
    CalabashLevelUpTabView_1 = require("../Module/Calabash/New/CalabashLevelUp/CalabashLevelUpTabView"),
    PhantomBattleFettersTabView_1 = require("../Module/Calabash/New/PhantomBattleFetters/PhantomBattleFettersTabView"),
    VisionRecoveryTabView_1 = require("../Module/Calabash/New/VisionRecovery/VisionRecoveryTabView"),
    VisionRefineTabView_1 = require("../Module/Calabash/New/VisionRefine/VisionRefineTabView"),
    DailyActivityView_1 = require("../Module/DailyActivity/View/DailyActivityView"),
    RolePreviewDescribeTabView_1 = require("../Module/Gacha/PreviewView/RolePreviewDescribeTabView"),
    RolePreviewResonanceTabView_1 = require("../Module/Gacha/PreviewView/RolePreviewResonanceTabView"),
    RolePreviewSkillTabView_1 = require("../Module/Gacha/PreviewView/RolePreviewSkillTabView"),
    HonamiStoryEquipTabView_1 = require("../Module/HonamiStory/View/HonamiStoryEquipTabView"),
    PhantomManageConfigView_1 = require("../Module/Inventory/Views/PhantomManageConfigView"),
    KurotatoHandBookRoleTabView_1 = require("../Module/Kurotato/View/HandBook/KurotatoHandBookRoleTabView"),
    KurotatoHandBookWeaponTabView_1 = require("../Module/Kurotato/View/HandBook/KurotatoHandBookWeaponTabView"),
    KurotatoRoleOverviewTabView_1 = require("../Module/Kurotato/View/Overview/KurotatoRoleOverviewTabView"),
    KurotatoWeaponOverviewTabView_1 = require("../Module/Kurotato/View/Overview/KurotatoWeaponOverviewTabView"),
    MotorcycleLevelInfoTabView_1 = require("../Module/Motorcycle/Develop/View/MotorcycleLevelInfoTabView"),
    MotorcycleTaskTabView_1 = require("../Module/Motorcycle/Develop/View/MotorcycleTaskTabView"),
    MotorcycleTechTreeTabView_1 = require("../Module/Motorcycle/Develop/View/MotorcycleTechTreeTabView"),
    MotorcycleDiyEditDecorationTabView_1 = require(
        "../Module/Motorcycle/DIY/View/EditTabView/MotorcycleDiyEditDecorationTabView"),
    MotorcycleDiyEditFrameTabView_1 = require(
    "../Module/Motorcycle/DIY/View/EditTabView/MotorcycleDiyEditFrameTabView"),
    MotorcycleDiyEditStickerTabView_1 = require(
        "../Module/Motorcycle/DIY/View/EditTabView/MotorcycleDiyEditStickerTabView"),
    MotorcycleDiyDecorationTabView_1 = require("../Module/Motorcycle/DIY/View/TabView/MotorcycleDiyDecorationTabView"),
    MotorcycleDiyFrameTabView_1 = require("../Module/Motorcycle/DIY/View/TabView/MotorcycleDiyFrameTabView"),
    MotorcycleDiyStickerTabView_1 = require("../Module/Motorcycle/DIY/View/TabView/MotorcycleDiyStickerTabView"),
    MotorcycleDiyMainView_1 = require("../Module/Motorcycle/DIY/View/View/MotorcycleDiyMainView"),
    BattlePassRewardView_1 = require("../Module/PayShop/BattlePass/BattlePassTabView/BattlePassRewardView"),
    BattlePassTaskView_1 = require("../Module/PayShop/BattlePass/BattlePassTabView/BattlePassTaskView"),
    BattlePassWeaponView_1 = require("../Module/PayShop/BattlePass/BattlePassTabView/BattlePassWeaponView"),
    MonthCardView_1 = require("../Module/PayShop/MonthCard/MonthCardView"),
    BabelTowerShopView_1 = require("../Module/PayShop/PayShopTab/BabelTowerShopView"),
    DiscountShopView_1 = require("../Module/PayShop/PayShopTab/DiscountShopView"),
    MotorSkinTabView_1 = require("../Module/PayShop/PayShopTab/MotorSkinTabView"),
    PayPackageShopView_1 = require("../Module/PayShop/PayShopTab/PayPackageShopView"),
    PayShopNewPlayerView_1 = require("../Module/PayShop/PayShopTab/PayShopNewPlayerView"),
    PayShopRechargeView_1 = require("../Module/PayShop/PayShopTab/PayShopRechargeView"),
    PayShopRecommendView_1 = require("../Module/PayShop/PayShopTab/PayShopRecommendView"),
    PayShopSkinView_1 = require("../Module/PayShop/PayShopTab/PayShopSkinView"),
    RogueShopTabView_1 = require("../Module/PayShop/PayShopTab/RogueShopTabView"),
    RoleSkinTabView_1 = require("../Module/PayShop/PayShopTab/RoleSkinTabView"),
    ShopFlySkinTabView_1 = require("../Module/PayShop/PayShopTab/ShopFlySkinTabView"),
    ShopRoleOrnamentTabView_1 = require("../Module/PayShop/PayShopTab/ShopRoleOrnamentTabView"),
    WeekCardView_1 = require("../Module/PayShop/WeekCard/WeekCardView"),
    RogueIllustratedEventTabView_1 = require("../Module/PermanentRogue/View/RogueIllustratedEventTabView"),
    RogueIllustratedTokenTabView_1 = require("../Module/PermanentRogue/View/RogueIllustratedTokenTabView"),
    PhantomManagerConfigNewView_1 = require("../Module/Phantom/PhantomBattle/View/PhantomManagerConfigNewView"),
    VisionIdentifyView_1 = require("../Module/Phantom/Vision/View/VisionIdentifyView"),
    VisionLevelUpView_1 = require("../Module/Phantom/Vision/View/VisionLevelUpView"),
    PhantomArenaCollectBadgeTabView_1 = require(
        "../Module/PhantomArena/Prepare/Collect/PhantomArenaCollectBadgeTabView"),
    PhantomArenaCollectCardTabView_1 = require("../Module/PhantomArena/Prepare/Collect/PhantomArenaCollectCardTabView"),
    PhantomArenaEntranceShopTabView_1 = require(
        "../Module/PhantomArena/Prepare/Entrance/PhantomArenaEntranceShopTabView"),
    PhantomArenaEntranceTaskTabView_1 = require(
        "../Module/PhantomArena/Prepare/Entrance/PhantomArenaEntranceTaskTabView"),
    RogueBattleMapSummaryFetterTabView_1 = require("../Module/RogueBattle/View/RogueBattleMapSummaryFetterTabView"),
    RogueBattleMapSummaryGridEffectTabView_1 = require(
        "../Module/RogueBattle/View/RogueBattleMapSummaryGridEffectTabView"),
    RogueBattleMapSummaryTeamTabView_1 = require("../Module/RogueBattle/View/RogueBattleMapSummaryTeamTabView"),
    RogueBattleSummaryTeamTabView_1 = require("../Module/RogueBattle/View/RogueBattleSummaryTeamTabView"),
    RogueBattleSummaryTokenTabView_1 = require("../Module/RogueBattle/View/RogueBattleSummaryTokenTabView"),
    RoleHandBookPreviewView_1 = require("../Module/RoleHandBook/RoleHandBookPreviewView"),
    RoleFavorTabView_1 = require("../Module/RoleUi/RoleFavor/RoleFavorTabView"),
    ResonanceChainView_1 = require("../Module/RoleUi/RoleResonance/ResonanceChainView"),
    RoleSkillTreeView_1 = require("../Module/RoleUi/RoleSkill/RoleSkillTreeView"),
    RoleAttributeTabView_1 = require("../Module/RoleUi/TabView/RoleAttributeTabView"),
    RolePreviewAttributeTabView_1 = require("../Module/RoleUi/TabView/RolePreviewAttributeTabView"),
    RoleVisionTabView_1 = require("../Module/RoleUi/TabView/RoleVisionTabView"),
    RoleWeaponTabView_1 = require("../Module/RoleUi/TabView/RoleWeaponTabView"),
    SheriffMainAnalysisCluePanel_1 = require("../Module/Sheriff/View/Item/SheriffMainAnalysisCluePanel"),
    SheriffMainClueDetailPanel_1 = require("../Module/Sheriff/View/Item/SheriffMainClueDetailPanel"),
    SheriffMainConclusionPanel_1 = require("../Module/Sheriff/View/Item/SheriffMainConclusionPanel"),
    SheriffMainSelectCluePanel_1 = require("../Module/Sheriff/View/Item/SheriffMainSelectCluePanel"),
    SheriffReportDetailItem_1 = require("../Module/Sheriff/View/Item/SheriffReportDetailItem"),
    SheriffReportRecordItem_1 = require("../Module/Sheriff/View/Item/SheriffReportRecordItem"),
    RoleSkinTabView_2 = require("../Module/Skin/Role/View/RoleSkinTabView"),
    CalabashSkinTabView_1 = require("../Module/Skin/Tab/Calabash/CalabashSkinTabView"),
    FlySkinTabView_1 = require("../Module/Skin/Tab/Fly/FlySkinTabView"),
    MotorSkinRecommendView_1 = require("../Module/Skin/Tab/Motor/MotorSkinRecommendView"),
    RoleOrnamentTabView_1 = require("../Module/Skin/Tab/Ornament/RoleOrnamentTabView"),
    RoleSkinRecommendView_1 = require("../Module/Skin/Tab/Role/RoleSkinRecommendView"),
    WeaponSkinTabView_1 = require("../Module/Skin/Tab/Weapon/WeaponSkinTabView"),
    SurvivorsItemTabView_1 = require("../Module/SurvivorsRogue/External/TabView/SurvivorsItemTabView"),
    SurvivorsRoleTabView_1 = require("../Module/SurvivorsRogue/External/TabView/SurvivorsRoleTabView"),
    SurvivorsWeaponTabView_1 = require("../Module/SurvivorsRogue/External/TabView/SurvivorsWeaponTabView"),
    WeaponBreachView_1 = require("../Module/Weapon/Breach/WeaponBreachView"),
    WeaponLevelUpView_1 = require("../Module/Weapon/LevelUp/WeaponLevelUpView"),
    WeaponResonanceView_1 = require("../Module/Weapon/Reasonance/WeaponResonanceView"),
    UiTabViewStorage_1 = require("../Ui/UiTabViewStorage");
class UiTabViewManager {
    static Init() {
        UiTabViewStorage_1.UiTabViewStorage.AddUiTabViewBase([
            ["RoleAttributeTabView", RoleAttributeTabView_1.RoleAttributeTabView,
                "UiTabView_RoleAttribute_Prefab"
            ],
            ["RoleSkillTabView", RoleSkillTreeView_1.RoleSkillTreeView, "UiTabView_RoleSkillTree_Prefab"],
            ["RoleWeaponTabView", RoleWeaponTabView_1.RoleWeaponTabView, "UiTabView_RoleWeapon_Prefab"],
            ["RoleFavorTabView", RoleFavorTabView_1.RoleFavorTabView, "UiView_Tab_RoleDangan_Prefab"],
            ["RolePreviewAttributeTabView", RolePreviewAttributeTabView_1.RolePreviewAttributeTabView,
                "UiTabView_RoleAttributePreview_Prefab"
            ],
            ["WeaponLevelUpView", WeaponLevelUpView_1.WeaponLevelUpView, "UiTabView_WeaponLevelUp_Prefab"],
            ["WeaponBreachView", WeaponBreachView_1.WeaponBreachView, "UiTabView_WeaponBreach_Prefab"],
            ["WeaponResonanceView", WeaponResonanceView_1.WeaponResonanceView,
                "UiTabView_WeaponResonance_Prefab"
            ],
            ["RolePhantomTabView", RoleVisionTabView_1.RoleVisionTabView, "UiItem_VisionIMain_New"],
            ["PayShopGiftBagView", DiscountShopView_1.DiscountShopView, "UiItem_Exchange1"],
            ["RogueShopTabView", RogueShopTabView_1.RogueShopTabView, "UiItem_Exchange1"],
            ["BabelTowerShopTabView", BabelTowerShopView_1.BabelTowerShopTabView, "UiItem_Exchange1"],
            ["PayItemTabView", PayShopRechargeView_1.PayShopRechargeView, "UiItem_Exchange1"],
            ["PayShopRecommendView", PayShopRecommendView_1.PayShopRecommendView, "UiItem_ExchangeSkin"],
            ["PayShopExchangeEntryView", DiscountShopView_1.DiscountShopView, "UiItem_Exchange1"],
            ["PayPackageShopView", PayPackageShopView_1.PayPackageShopView, "UiItem_Exchange1"],
            ["PayShopSkinView", PayShopSkinView_1.PayShopSkinView, "UiItem_Exchange1"],
            ["RoleShopSkinTabView", RoleSkinTabView_1.RoleShopSkinTabView, "UiItem_ShopSkinList"],
            ["RoleShopOrnamentTabView", ShopRoleOrnamentTabView_1.ShopRoleOrnamentTabView,
                "UiItem_ShopSkinList"
            ],
            ["ShopFlySkinTabView", ShopFlySkinTabView_1.ShopFlySkinTabView, "UiItem_ShopSkinList"],
            ["PayShopNewPlayerView", PayShopNewPlayerView_1.PayShopNewPlayerView, "UiItem_Exchange1"],
            ["RolePreviewDescribeTabView", RolePreviewDescribeTabView_1.RolePreviewDescribeTabView,
                "UiTabView_RoleDescribe_Prefab"
            ],
            ["RolePreviewSkillTabView", RolePreviewSkillTabView_1.RolePreviewSkillTabView,
                "UiTabView_RoleSkill_Prefab"
            ],
            ["RolePreviewResonanceTabView", RolePreviewResonanceTabView_1.RolePreviewResonanceTabView,
                "UiTabView_RoleResonance_Prefab"
            ],
            ["MonthCardView", MonthCardView_1.MonthCardView, "UiItem_MonthlyCard_Prefab"],
            ["WeekCardView", WeekCardView_1.WeekCardView, "UiItem_WeeklyCardStore"],
            ["NewPlayerWeekCardView", WeekCardView_1.WeekCardView, "UiItem_WeeklyCardStore"],
            ["RoleSkinRecommendView", RoleSkinRecommendView_1.RoleSkinRecommendView, "UiItem_ShopSkin"],
            ["MotorSkinRecommendView", MotorSkinRecommendView_1.MotorSkinRecommendView, "UiItem_ShopSkin"],
            ["RoleResonanceTabNewView", ResonanceChainView_1.ResonanceChainView,
                "UiTabView_RoleResonance_New_Prefab"
            ],
            ["RoleHandBookPreviewView", RoleHandBookPreviewView_1.RoleHandBookPreviewView,
                "UiTabView_RoleDescribe_Prefab"
            ],
            ["AdventureTargetView", AdventureTargetView_1.AdventureTargetView, "UiView_Completion"],
            ["MonsterDetectView", MonsterDetectView_1.MonsterDetectView, "UiView_Survey"],
            ["DisposableChallengeView", NewSoundAreaView_1.NewSoundAreaView, "UiView_NewSoundArea"],
            ["NewSoundAreaView", NewSoundAreaView_1.NewSoundAreaView, "UiView_NewSoundArea"],
            ["DailyActivityTabView", DailyActivityView_1.DailyActivityView, "UiItem_Active"],
            ["PeriodicityChallengeView", PeriodicityChallengeView_1.PeriodicityChallengeView,
                "UiItem_DevelopmentPeriodPage"
            ],
            ["VisionLevelUpView", VisionLevelUpView_1.VisionLevelUpView, "UiView_VisionLevelUp"],
            ["VisionIdentifyView", VisionIdentifyView_1.VisionIdentifyView, "UiView_VisionIdentify"],
            ["CalabashLevelUpTabView", CalabashLevelUpTabView_1.CalabashLevelUpTabView,
                "UiItem_VisionUpgrade"
            ],
            ["CalabashCollectTabView", CalabashCollectTabView_1.CalabashCollectTabView,
            "UiItem_VisionlMap"],
            ["PhantomBattleFettersTabView", PhantomBattleFettersTabView_1.PhantomBattleFettersTabView,
                "UiItem_VisionFetter"
            ],
            ["VisionRecoveryTabView", VisionRecoveryTabView_1.VisionRecoveryTabView,
                "UiView_VisionRecovery"],
            ["VisionRefineTabView", VisionRefineTabView_1.VisionRefineTabView, "UiView_VisionRefining"],
            ["PhantomManageConfigView", PhantomManageConfigView_1.PhantomManageConfigView,
                "UiView_Inventory_EchoPlanSet_Prefab"
            ],
            ["PhantomManageConfigNewView", PhantomManagerConfigNewView_1.PhantomManageConfigNewView,
                "UiView_Inventory_EchoPlanSet_CostSet"
            ],
            ["WeaponSkinTabView", WeaponSkinTabView_1.WeaponSkinTabView, "UiItem_RoleWeaponSkin"],
            ["RoleSkinTabView", RoleSkinTabView_2.RoleSkinTabView, "UiItem_RoleSkin"],
            ["FlySkinTabView", FlySkinTabView_1.FlySkinTabView, "UiItem_FlySkin"],
            ["CalabashSkinTabView", CalabashSkinTabView_1.CalabashSkinTabView, "UiItem_RoleDataDockSkin"],
            ["RoleOrnamentTabView", RoleOrnamentTabView_1.RoleOrnamentTabView,
            "UiItem_RoleAccessoriesSkin"],
            ["BattlePassRewardView", BattlePassRewardView_1.BattlePassRewardView,
            "UiItem_BattlePassReward"],
            ["BattlePassTaskView", BattlePassTaskView_1.BattlePassTaskView, "UiItem_BattlePassMission"],
            ["BattlePassWeaponView", BattlePassWeaponView_1.BattlePassWeaponView, "UiItem_WeaponPreview"],
            ["BossRushBuffSelectView", BossRushBuffSelectView_1.BossRushBuffSelectView,
                "UiItem_BossRushEntryCard"
            ],
            ["BossRushLevelDetailView", BossRushLevelDetailView_1.BossRushLevelDetailView,
                "UiItem_BossrushLevelInfo"
            ],
            ["BossRushSelectView", BossRushSelectView_1.BossRushSelectView, "UiItem_BossrushSleLevel"],
            ["BossRushRewardView", BossRushRewardView_1.BossRushRewardView, "UiItem_BossrushReward"],
            ["RewardTargetTabView", RewardTargetTabView_1.RewardTargetTabView, "UiItem_ShopMission"],
            ["RewardShopTabView", RewardShopTabView_1.RewardShopTabView, "MoonChasing_UiItem_ShopItem"],
            ["DockyardSellTabView", DockyardSellTabView_1.DockyardSellTabView, "UiItem_ShopSell"],
            ["DockyardBuyTabView", DockyardBuyTabView_1.DockyardBuyTabView, "UiItem_ShopList"],
            ["FishingNormalTechView", FishingNormalTechView_1.FishingNormalTechView,
                "UiItem_NavigationUpgradeSkill"
            ],
            ["FishingRoleTechView", FishingRoleTechView_1.FishingRoleTechView, "UiItem_RoleUpgrade"],
            ["FishingTimeLimitRewardTabView", FishingTimeLimitRewardTabView_1.FishingTimeLimitRewardTabView,
                "UiItem_LimitTimeReward"
            ],
            ["FishingTimeLimitShopTabView", FishingTimeLimitShopTabView_1.FishingTimeLimitShopTabView,
                "UiItem_LimitTimeShop"
            ],
            ["RogueIllustratedTokenTabView", RogueIllustratedTokenTabView_1.RogueIllustratedTokenTabView,
                "UiItem_IllustratedTokenItem"
            ],
            ["RogueIllustratedEventTabView", RogueIllustratedEventTabView_1.RogueIllustratedEventTabView,
                "UiItem_RogueHandbook"
            ],
            ["RogueBattleMapSummaryTeamTabView", RogueBattleMapSummaryTeamTabView_1
                .RogueBattleMapSummaryTeamTabView, "UiItem_RogueTeamView"
            ],
            ["RogueBattleMapSummaryFettersTabView", RogueBattleMapSummaryFetterTabView_1
                .RogueBattleMapSummaryFettersTabView, "UiItem_RogueFettersBuff"
            ],
            ["RogueBattleSummaryTeamTabView", RogueBattleSummaryTeamTabView_1.RogueBattleSummaryTeamTabView,
                "UiItem_RogueRoleInfo"
            ],
            ["RogueBattleMapSummaryGridEffectTabView", RogueBattleMapSummaryGridEffectTabView_1
                .RogueBattleMapSummaryGridEffectTabView, "UiItem_BattleAddtionView"
            ],
            ["RogueBattleSummaryTokenTabView", RogueBattleSummaryTokenTabView_1
                .RogueBattleSummaryTokenTabView, "UiItem_RogueTokenInfo"
            ],
            ["SurvivorsRoleTabView", SurvivorsRoleTabView_1.SurvivorsRoleTabView,
                "UiView_SurvivorsHandbookRole"
            ],
            ["SurvivorsItemTabView", SurvivorsItemTabView_1.SurvivorsItemTabView,
                "UiView_SurvivorsHandbookItem"
            ],
            ["SurvivorsWeaponTabView", SurvivorsWeaponTabView_1.SurvivorsWeaponTabView,
                "UiView_SurvivorsHandbookWeapon"
            ],
            ["PhantomArenaCollectCardTabView", PhantomArenaCollectCardTabView_1
                .PhantomArenaCollectCardTabView, "UiItem_SoundRemnantArenaCollectCard"
            ],
            ["PhantomArenaCollectCardTabViewNew", PhantomArenaCollectCardTabView_1
                .PhantomArenaCollectCardTabView, "UiItem_SoundRemnantArenaCollectCardNew"
            ],
            ["PhantomArenaCollectBadgeTabView", PhantomArenaCollectBadgeTabView_1
                .PhantomArenaCollectBadgeTabView, "UiItem_SoundRemnantArenaCollectBadge"
            ],
            ["PhantomArenaEntranceTaskTabView", PhantomArenaEntranceTaskTabView_1
                .PhantomArenaEntranceTaskTabView, "UiItem_SoundRemnantArenaMission"
            ],
            ["PhantomArenaEntranceShopTabView", PhantomArenaEntranceShopTabView_1
                .PhantomArenaEntranceShopTabView, "UiItem_SoundRemnantArenaShop"
            ],
            ["HonamiStoryEquipTabView", HonamiStoryEquipTabView_1.HonamiStoryEquipTabView,
                "UiItem_HonamiStoryBackpack"
            ],
            ["AdvanceNoticeNewRoleTabView", AdvanceNoticeNewRoleTabView_1.AdvanceNoticeNewRoleTabView,
                "UiItem_RolePreview"
            ],
            ["AdvanceNoticeNewJourneyTabView", AdvanceNoticeNewJourneyTabView_1
                .AdvanceNoticeNewJourneyTabView, "UiItem_JourneyPreview"
            ],
            ["AdvanceNoticeNewAreaTabView", AdvanceNoticeNewAreaTabView_1.AdvanceNoticeNewAreaTabView,
                "UiItem_MapPreview"
            ],
            ["AdvanceNoticeNewSkinTabView", AdvanceNoticeNewSkinTabView_1.AdvanceNoticeNewSkinTabView,
                "UiItem_BusinessPreview"
            ],
            ["AdvanceNoticeNewEnemyTabView", AdvanceNoticeNewEnemyTabView_1.AdvanceNoticeNewEnemyTabView,
                "UiItem_MonsterPreview"
            ],
            ["AdvanceNoticeNewActivityTabView", AdvanceNoticeNewActivityTabView_1
                .AdvanceNoticeNewActivityTabView, "UiItem_ActivityPreview"
            ],
            ["AdvanceNoticeNewSystemOptimizeTabView", AdvanceNoticeNewSystemOptimizeTabView_1
                .AdvanceNoticeNewSystemOptimizeTabView, "UiItem_OptimizePreview"
            ],
            ["MotorcycleLevelInfoTabView", MotorcycleLevelInfoTabView_1.MotorcycleLevelInfoTabView,
                "UiView_MotorcycleDevelopment"
            ],
            ["MotorcycleTechTreeTabView", MotorcycleTechTreeTabView_1.MotorcycleTechTreeTabView,
                "UiView_MotorcycleTechTree"
            ],
            ["MotorcycleTaskTabView", MotorcycleTaskTabView_1.MotorcycleTaskTabView,
                "UiView_MotorcycleTask"],
            ["MotorcycleDiyMainView", MotorcycleDiyMainView_1.MotorcycleDiyMainView,
            "UiView_MotorcycleDiy"],
            ["MotorcycleDiyFrameTabView", MotorcycleDiyFrameTabView_1.MotorcycleDiyFrameTabView,
                "UiView_MotorcycleDiyFrame"
            ],
            ["MotorcycleDiyStickerTabView", MotorcycleDiyStickerTabView_1.MotorcycleDiyStickerTabView,
                "UiView_MotorcycleDiySticker"
            ],
            ["MotorcycleDiyDecorationTabView", MotorcycleDiyDecorationTabView_1
                .MotorcycleDiyDecorationTabView, "UiView_MotorcycleDiySticker"
            ],
            ["MotorcycleDiyEditFrameTabView", MotorcycleDiyEditFrameTabView_1.MotorcycleDiyEditFrameTabView,
                "UiView_MotorcycleDiyFrame"
            ],
            ["MotorcycleDiyEditStickerTabView", MotorcycleDiyEditStickerTabView_1
                .MotorcycleDiyEditStickerTabView, "UiView_MotorcycleDiySticker"
            ],
            ["MotorcycleDiyEditDecorationTabView", MotorcycleDiyEditDecorationTabView_1
                .MotorcycleDiyEditDecorationTabView, "UiView_MotorcycleDiySticker"
            ],
            ["MotorSkinTabView", MotorSkinTabView_1.MotorSkinTabView, "UiItem_ShopMotoList"],
            ["PinballRoleAttributeTabView", PinballRoleAttributeTabView_1.PinballRoleAttributeTabView,
                "UiItem_RoleAttribute"
            ],
            ["PinballRoleWeaponTabView", PinballRoleWeaponTabView_1.PinballRoleWeaponTabView,
                "UiItem_WeaponAttribute"
            ],
            ["RegressBpTaskTabView", RegressBpTaskTabView_1.RegressBpTaskTabView,
                "UiItem_CircumfluenceMissionList"
            ],
            ["RegressBpRewardTabView", RegressBpRewardTabView_1.RegressBpRewardTabView,
                "UiItem_CircumfluenceCertificate"
            ],
            ["KurotatoRoleOverviewTabView", KurotatoRoleOverviewTabView_1.KurotatoRoleOverviewTabView,
                "UiItem_KurotatoRoleOverview"
            ],
            ["KurotatoWeaponOverviewTabView", KurotatoWeaponOverviewTabView_1.KurotatoWeaponOverviewTabView,
                "UiItem_KurotatoWeaponOverview"
            ],
            ["KurotatoHandBookRoleTabView", KurotatoHandBookRoleTabView_1.KurotatoHandBookRoleTabView,
                "UiItem_SurvivorSelectRoleOffset"
            ],
            ["KurotatoHandBookWeaponTabView", KurotatoHandBookWeaponTabView_1.KurotatoHandBookWeaponTabView,
                "UiItem_SurvivorPageProp"
            ],
            ["SheriffMainAnalysisCluePanel", SheriffMainAnalysisCluePanel_1.SheriffMainAnalysisCluePanel,
                "UiItem_AnalysisClue"
            ],
            ["SheriffMainSelectCluePanel", SheriffMainSelectCluePanel_1.SheriffMainSelectCluePanel,
                "UiItem_SelectClue"
            ],
            ["SheriffMainClueDetailPanel", SheriffMainClueDetailPanel_1.SheriffMainClueDetailPanel,
                "UiItem_ClueItemDetail"
            ],
            ["SheriffMainConclusionPanel", SheriffMainConclusionPanel_1.SheriffMainConclusionPanel,
                "UiItem_SkyEyeConclusion"
            ],
            ["SheriffReportDetailItem", SheriffReportDetailItem_1.SheriffReportDetailItem,
                "UiItem_SkyEyeEventDetail"
            ],
            ["SheriffReportRecordItem", SheriffReportRecordItem_1.SheriffReportRecordItem,
                "UiItem_SkyEyeRecord"
            ]
        ])
    }
}
exports.UiTabViewManager = UiTabViewManager;
//# sourceMappingURL=UiTabViewManager.js.map
