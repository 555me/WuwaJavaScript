"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventOpenSystem = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    OpenSystemActivity_1 = require("./OpenSystem/OpenSystemActivity"),
    OpenSystemActivityFunPlay_1 = require("./OpenSystem/OpenSystemActivityFunPlay"),
    OpenSystemActivitySubView_1 = require("./OpenSystem/OpenSystemActivitySubView"),
    OpenSystemAdmissionStudentCard_1 = require("./OpenSystem/OpenSystemAdmissionStudentCard"),
    OpenSystemBossRushBuff_1 = require("./OpenSystem/OpenSystemBossRushBuff"),
    OpenSystemChangePhantomExhibitView_1 = require("./OpenSystem/OpenSystemChangePhantomExhibitView"),
    OpenSystemChangeWeaponExhibitView_1 = require("./OpenSystem/OpenSystemChangeWeaponExhibitView"),
    OpenSystemChasingMoonMain_1 = require("./OpenSystem/OpenSystemChasingMoonMain"),
    OpenSystemCiacconaChapterEntry_1 = require("./OpenSystem/OpenSystemCiacconaChapterEntry"),
    OpenSystemCiacconaChapterView_1 = require("./OpenSystem/OpenSystemCiacconaChapterView"),
    OpenSystemConfirmBox_1 = require("./OpenSystem/OpenSystemConfirmBox"),
    OpenSystemContributionLevel_1 = require("./OpenSystem/OpenSystemContributionLevel"),
    OpenSystemCook_1 = require("./OpenSystem/OpenSystemCook"),
    OpenSystemCyberpunkCollaborationVehicleShare_1 = require(
        "./OpenSystem/OpenSystemCyberpunkCollaborationVehicleShare"),
    OpenSystemCyberpunkCollaborationVehicleShareInProgress_1 = require(
        "./OpenSystem/OpenSystemCyberpunkCollaborationVehicleShareInProgress"),
    OpenSystemDangoAbyssView_1 = require("./OpenSystem/OpenSystemDangoAbyssView"),
    OpenSystemDigitalScreen_1 = require("./OpenSystem/OpenSystemDigitalScreen"),
    OpenSystemDreamLinkLevel_1 = require("./OpenSystem/OpenSystemDreamLinkLevel"),
    OpenSystemDrinksGamePlayView_1 = require("./OpenSystem/OpenSystemDrinksGamePlayView"),
    OpenSystemDrinksSelectRoleView_1 = require("./OpenSystem/OpenSystemDrinksSelectRoleView"),
    OpenSystemDropCatchInMainStory_1 = require("./OpenSystem/OpenSystemDropCatchInMainStory"),
    OpenSystemExploreLevel_1 = require("./OpenSystem/OpenSystemExploreLevel"),
    OpenSystemExpostulation_1 = require("./OpenSystem/OpenSystemExpostulation"),
    OpenSystemFeed_1 = require("./OpenSystem/OpenSystemFeed"),
    OpenSystemFishingCage_1 = require("./OpenSystem/OpenSystemFishingCage"),
    OpenSystemFishingDock_1 = require("./OpenSystem/OpenSystemFishingDock"),
    OpenSystemFixCook_1 = require("./OpenSystem/OpenSystemFixCook"),
    OpenSystemForging_1 = require("./OpenSystem/OpenSystemForging"),
    OpenSystemFragmentMemory_1 = require("./OpenSystem/OpenSystemFragmentMemory"),
    OpenSystemFurnitureShopView_1 = require("./OpenSystem/OpenSystemFurnitureShopView"),
    OpenSystemGameSysOpen_1 = require("./OpenSystem/OpenSystemGameSysOpen"),
    OpenSystemGreatSwordSelectView_1 = require("./OpenSystem/OpenSystemGreatSwordSelectView"),
    OpenSystemGuessJokerGamePlayView_1 = require("./OpenSystem/OpenSystemGuessJokerGamePlayView"),
    OpenSystemGuessJokerSelectRoleView_1 = require("./OpenSystem/OpenSystemGuessJokerSelectRoleView"),
    OpenSystemHiddenBossWindow_1 = require("./OpenSystem/OpenSystemHiddenBossWindow"),
    OpenSystemHonamiChooseLevelView_1 = require("./OpenSystem/OpenSystemHonamiChooseLevelView"),
    OpenSystemHonamiInventoryView_1 = require("./OpenSystem/OpenSystemHonamiInventoryView"),
    OpenSystemHonamiMainView_1 = require("./OpenSystem/OpenSystemHonamiMainView"),
    OpenSystemHonamiMascotView_1 = require("./OpenSystem/OpenSystemHonamiMascotView"),
    OpenSystemHonamiShop_1 = require("./OpenSystem/OpenSystemHonamiShop"),
    OpenSystemHonamiTalentTreeView_1 = require("./OpenSystem/OpenSystemHonamiTalentTreeView"),
    OpenSystemInformationView_1 = require("./OpenSystem/OpenSystemInformationView"),
    OpenSystemInfrBuildSuccessView_1 = require("./OpenSystem/OpenSystemInfrBuildSuccessView"),
    OpenSystemInstanceEntrance_1 = require("./OpenSystem/OpenSystemInstanceEntrance"),
    OpenSystemInstanceFailure_1 = require("./OpenSystem/OpenSystemInstanceFailure"),
    OpenSystemInteractiveComic_1 = require("./OpenSystem/OpenSystemInteractiveComic"),
    OpenSystemLifePointDraw_1 = require("./OpenSystem/OpenSystemLifePointDraw"),
    OpenSystemLordGym_1 = require("./OpenSystem/OpenSystemLordGym"),
    OpenSystemLordGymLordEntranceSelectView_1 = require("./OpenSystem/OpenSystemLordGymLordEntranceSelectView"),
    OpenSystemMingSuTi_1 = require("./OpenSystem/OpenSystemMingSuTi"),
    OpenSystemMoraleAreaSum_1 = require("./OpenSystem/OpenSystemMoraleAreaSum"),
    OpenSystemMotorcycleDevelop_1 = require("./OpenSystem/OpenSystemMotorcycleDevelop"),
    OpenSystemMotorcycleDiy_1 = require("./OpenSystem/OpenSystemMotorcycleDiy"),
    OpenSystemMowBuffDistribute_1 = require("./OpenSystem/OpenSystemMowBuffDistribute"),
    OpenSystemMowingTower_1 = require("./OpenSystem/OpenSystemMowingTower"),
    OpenSystemPhantomArenaChallengeView_1 = require("./OpenSystem/OpenSystemPhantomArenaChallengeView"),
    OpenSystemPhonograph_1 = require("./OpenSystem/OpenSystemPhonograph"),
    OpenSystemPhotographView_1 = require("./OpenSystem/OpenSystemPhotographView"),
    OpenSystemPunishReportSettlement_1 = require("./OpenSystem/OpenSystemPunishReportSettlement"),
    OpenSystemQuestMultiLineTipsView_1 = require("./OpenSystem/OpenSystemQuestMultiLineTipsView"),
    OpenSystemQuestMultiLineView_1 = require("./OpenSystem/OpenSystemQuestMultiLineView"),
    OpenSystemQuestReview_1 = require("./OpenSystem/OpenSystemQuestReview"),
    OpenSystemRegionalTerminal_1 = require("./OpenSystem/OpenSystemRegionalTerminal"),
    OpenSystemRegionQuest_1 = require("./OpenSystem/OpenSystemRegionQuest"),
    OpenSystemRogueAbilitySelect_1 = require("./OpenSystem/OpenSystemRogueAbilitySelect"),
    OpenSystemRogueBattle_1 = require("./OpenSystem/OpenSystemRogueBattle"),
    OpenSystemRoguelikeActivity_1 = require("./OpenSystem/OpenSystemRoguelikeActivity"),
    OpenSystemRogueSettlement_1 = require("./OpenSystem/OpenSystemRogueSettlement"),
    OpenSystemRogueShop_1 = require("./OpenSystem/OpenSystemRogueShop"),
    OpenSystemRogueTowerTrial_1 = require("./OpenSystem/OpenSystemRogueTowerTrial"),
    OpenSystemRoleDescription_1 = require("./OpenSystem/OpenSystemRoleDescription"),
    OpenSystemScratchTicketMain_1 = require("./OpenSystem/OpenSystemScratchTicketMain"),
    OpenSystemSheriffAnomaly_1 = require("./OpenSystem/OpenSystemSheriffAnomaly"),
    OpenSystemSheriffCriminalIdentityConfirmed_1 = require("./OpenSystem/OpenSystemSheriffCriminalIdentityConfirmed"),
    OpenSystemSheriffMainStoryError_1 = require("./OpenSystem/OpenSystemSheriffMainStoryError"),
    OpenSystemShipTower_1 = require("./OpenSystem/OpenSystemShipTower"),
    OpenSystemShopView_1 = require("./OpenSystem/OpenSystemShopView"),
    OpenSystemShower_1 = require("./OpenSystem/OpenSystemShower"),
    OpenSystemShowerRhythmSpaceshipInMainStory_1 = require("./OpenSystem/OpenSystemShowerRhythmSpaceshipInMainStory"),
    OpenSystemSoundAreaPlayInfo_1 = require("./OpenSystem/OpenSystemSoundAreaPlayInfo"),
    OpenSystemSpringFestivalBrochureView_1 = require("./OpenSystem/OpenSystemSpringFestivalBrochureView"),
    OpenSystemSpringFestivalPictureAlbumView_1 = require("./OpenSystem/OpenSystemSpringFestivalPictureAlbumView"),
    OpenSystemSynthetic_1 = require("./OpenSystem/OpenSystemSynthetic"),
    OpenSystemTakePhotoView_1 = require("./OpenSystem/OpenSystemTakePhotoView"),
    OpenSystemTetrisBoardGameEndlessLevel_1 = require("./OpenSystem/OpenSystemTetrisBoardGameEndlessLevel"),
    OpenSystemTransitionPopupView_1 = require("./OpenSystem/OpenSystemTransitionPopupView"),
    OpenSystemTrapDefenseMapChange_1 = require("./OpenSystem/OpenSystemTrapDefenseMapChange"),
    OpenSystemTrialRoleDescription_1 = require("./OpenSystem/OpenSystemTrialRoleDescription"),
    OpenSystemTurntableControl_1 = require("./OpenSystem/OpenSystemTurntableControl"),
    OpenSystemVersionPreheat_1 = require("./OpenSystem/OpenSystemVersionPreheat"),
    OpenSystemVideoPromptView_1 = require("./OpenSystem/OpenSystemVideoPromptView"),
    OpenSystemVillageInfrBuildSuccessView_1 = require("./OpenSystem/OpenSystemVillageInfrBuildSuccessView"),
    OpenSystemVillageInfrDelivery_1 = require("./OpenSystem/OpenSystemVillageInfrDelivery"),
    OpenSystemWeeklyRogueTokenSelect_1 = require("./OpenSystem/OpenSystemWeeklyRogueTokenSelect"),
    OpenSystemWorldMap_1 = require("./OpenSystem/OpenSystemWorldMap"),
    OpenVillageInfrMainView_1 = require("./OpenSystem/OpenVillageInfrMainView");
class LevelEventOpenSystem extends LevelGeneralBase_1.LevelEventBase {
    constructor(e) {
        super(e), this.WDe = void 0, this.KDe = new Map, this.Sjl = void 0, this.FWe = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 87,
                    "[LevelEventOpenSystem]设置LoadingPromise结果"), this.Sjl?.SetResult()
            }, this.QDe = e => {
                e === this.WDe && (this.FinishExecute(!0), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.CloseView, this.QDe))
            }, this.oov = () => {
                this.FinishExecute(!0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .ClosePlotCaptionImageView, this.oov)
            }, this.SBf = e => {
                e === this.WDe && ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0,
                    "OpenSystem")
            }, this.KDe = new Map, this.KDe.set("Shop", new OpenSystemShopView_1.OpenSystemShopView(this)), this
            .KDe.set("InformationView", new OpenSystemInformationView_1.OpenSystemInformationView(this)), this
            .KDe.set("InstanceEntrance", new OpenSystemInstanceEntrance_1.OpenSystemInstanceEntrance(this)),
            this.KDe.set("MingSuTi", new OpenSystemMingSuTi_1.OpenSystemMingSuTi(this)), this.KDe.set("Cook",
                new OpenSystemCook_1.OpenSystemCook(this)), this.KDe.set("FixCook", new OpenSystemFixCook_1
                .OpenSystemFixCook(this)), this.KDe.set("Synthetic", new OpenSystemSynthetic_1
                .OpenSystemSynthetic(this)), this.KDe.set("Forging", new OpenSystemForging_1.OpenSystemForging(
                this)), this.KDe.set("Expostulation", new OpenSystemExpostulation_1.OpenSystemExpostulation(
                this)), this.KDe.set("RoleDescription", new OpenSystemRoleDescription_1
                .OpenSystemRoleDescription(this)), this.KDe.set("TrialRoleDescription",
                new OpenSystemTrialRoleDescription_1.OpenSystemTrialRoleDescription(this)), this.KDe.set(
                "RogueAbilitySelect", new OpenSystemRogueAbilitySelect_1.OpenSystemRogueAbilitySelect(this)),
            this.KDe.set("TurntableControl", new OpenSystemTurntableControl_1.OpenSystemTurntableControl(this)),
            this.KDe.set("GameSysOpen", new OpenSystemGameSysOpen_1.OpenSystemGameSysOpen(this)), this.KDe.set(
                "InstanceFailure", new OpenSystemInstanceFailure_1.OpenSystemInstanceFailure(this)), this.KDe
            .set("FeedingPets", new OpenSystemFeed_1.OpenSystemFeed(this)), this.KDe.set("SoundAreaPlayInfo",
                new OpenSystemSoundAreaPlayInfo_1.OpenSystemSoundAreaPlayInfo(this)), this.KDe.set("RogueShop",
                new OpenSystemRogueShop_1.OpenSystemRogueShop(this)), this.KDe.set(
                "PermanentRogueAbilitySelect", new OpenSystemRogueBattle_1.OpenSystemRogueBattleAbilitySelect(
                    this)), this.KDe.set("PermanentRogueShop", new OpenSystemRogueBattle_1
                .OpenSystemRogueBattleShop(this)), this.KDe.set("ContributionLevel",
                new OpenSystemContributionLevel_1.OpenSystemContributionLevel(this)), this.KDe.set(
                "RegionQuest", new OpenSystemRegionQuest_1.OpenSystemRegionQuest(this)), this.KDe.set(
                "LordChallenge", new OpenSystemLordGym_1.OpenSystemLordGym(this)), this.KDe.set(
                "LordGymEntrance", new OpenSystemLordGymLordEntranceSelectView_1
                .OpenSystemLordGymLordEntranceSelectView(this)), this.KDe.set("ExploreLevelView",
                new OpenSystemExploreLevel_1.OpenSystemExploreLevel(this)), this.KDe.set(
                "RogueActivityIntroduce", new OpenSystemRoguelikeActivity_1.OpenSystemRoguelikeActivity(this)),
            this.KDe.set("RogueRandomEvent", new OpenSystemRogueAbilitySelect_1.OpenSystemRogueEventSelect(
                this)), this.KDe.set("ConfirmBox", new OpenSystemConfirmBox_1.OpenSystemConfirmBox(this)), this
            .KDe.set("ConfirmBox2", new OpenSystemConfirmBox_1.OpenSystemConfirmBox(this)), this.KDe.set(
                "ActivityIntroduce", new OpenSystemActivity_1.OpenSystemActivity(this)), this.KDe.set(
                "ActivitySubInterface", new OpenSystemActivitySubView_1.OpenSystemActivitySubView(this)), this
            .KDe.set("Photograph", new OpenSystemPhotographView_1.OpenSystemPhotographView(this)), this.KDe.set(
                "RogueSettlement", new OpenSystemRogueSettlement_1.OpenSystemRogueSettlement(this)), this.KDe
            .set("RogueTowerTrial", new OpenSystemRogueTowerTrial_1.OpenSystemRogueTowerTrial(this)), this.KDe
            .set("DigitalScreen", new OpenSystemDigitalScreen_1.OpenSystemDigitalScreen(this)), this.KDe.set(
                "ChasingMoonMain", new OpenSystemChasingMoonMain_1.OpenSystemChasingMoonMain(this)), this.KDe
            .set("DreamLink", new OpenSystemDreamLinkLevel_1.OpenSystemDreamLinkLevel(this)), this.KDe.set(
                "Gramophone", new OpenSystemPhonograph_1.OpenSystemPhonograph(this)), this.KDe.set(
                "ScratchTicket", new OpenSystemScratchTicketMain_1.OpenSystemScratchTicketMain(this)), this.KDe
            .set("MowBuffDistribute", new OpenSystemMowBuffDistribute_1.OpenSystemMowBuffDistribute(this)), this
            .KDe.set("PreheatingCheckIn", new OpenSystemVersionPreheat_1.OpenSystemVersionPreheat(this)), this
            .KDe.set("MowingTowerActivity", new OpenSystemMowingTower_1.OpenSystemMowingTower(this)), this.KDe
            .set("RaidReportSettlement", new OpenSystemPunishReportSettlement_1
                .OpenSystemPunishReportSettlement(this)), this.KDe.set("PhotoMemoryTopic",
                new OpenSystemFragmentMemory_1.OpenSystemFragmentMemory(this)), this.KDe.set("HideLordOpen",
                new OpenSystemHiddenBossWindow_1.OpenSystemHiddenBossWindow(this)), this.KDe.set("FishingDock",
                new OpenSystemFishingDock_1.OpenSystemFishingDock(this)), this.KDe.set("FishingCage",
                new OpenSystemFishingCage_1.OpenSystemFishingCage(this)), this.KDe.set("SlashAndTower",
                new OpenSystemShipTower_1.OpenSystemShipTower(this)), this.KDe.set("RogueTokenSelect",
                new OpenSystemWeeklyRogueTokenSelect_1.OpenSystemWeeklyRogueToken(this)), this.KDe.set(
                "PermanentRogueTokenSelect", new OpenSystemRogueBattle_1.OpenSystemRogueBattleAbilitySelect(
                    this)), this.KDe.set("BossRushPlayInfo", new OpenSystemBossRushBuff_1
                .OpenSystemBossRushBuff(this)), this.KDe.set("CiacconaAvgSystemBoard",
                new OpenSystemCiacconaChapterEntry_1.OpenSystemCiacconaChapterEntry(this)), this.KDe.set(
                "CiacconaAvgChapterBoard", new OpenSystemCiacconaChapterView_1.OpenSystemCiacconaChapterView(
                    this)), this.KDe.set("DangoAbyssActivity", new OpenSystemDangoAbyssView_1
                .OpenSystemDangoAbyssView(this)), this.KDe.set("PhantomBattleChallenge",
                new OpenSystemPhantomArenaChallengeView_1.OpenSystemPhantomArenaChallengeView(this)), this.KDe
            .set("CoBathing", new OpenSystemShower_1.OpenSystemShower(this)), this.KDe.set("PlotReview",
                new OpenSystemQuestReview_1.OpenSystemQuestReviewMainView(this)), this.KDe.set(
                "PlotReviewJumpTips", new OpenSystemQuestReview_1.OpenSystemQuestReviewTipsView(this)), this.KDe
            .set("MoraleSystem", new OpenSystemMoraleAreaSum_1.OpenSystemMoraleAreaSum(this)), this.KDe.set(
                "LifePointChallenge", new OpenSystemLifePointDraw_1.OpenSystemLifePointDraw(this)), this.KDe
            .set("GreatSwordChallenge", new OpenSystemGreatSwordSelectView_1.OpenSystemGreatSwordSelectView(
                this)), this.KDe.set("TrapDefenseMapChange", new OpenSystemTrapDefenseMapChange_1
                .OpenSystemTrapDefenseMapChange(this)), this.KDe.set("FindBug", new OpenSystemActivityFunPlay_1
                .OpenSystemActivityFunPlay(this)), this.KDe.set("HonamiStoryResourceStation",
                new OpenSystemHonamiShop_1.OpenSystemHonamiShopView(this)), this.KDe.set(
                "HonamiStoryFightPreparation", new OpenSystemHonamiMainView_1.OpenSystemHonamiMainView(this)),
            this.KDe.set("HonamiStoryWareHouse", new OpenSystemHonamiInventoryView_1
                .OpenSystemHonamiInventoryView(this)), this.KDe.set("HonamiStoryMascot",
                new OpenSystemHonamiMascotView_1.OpenSystemHonamiMascotView(this)), this.KDe.set(
                "HonamiStoryTalentTree", new OpenSystemHonamiTalentTreeView_1.OpenSystemHonamiTalentTreeView(
                    this)), this.KDe.set("HonamiStoryChooseLevel", new OpenSystemHonamiChooseLevelView_1
                .OpenSystemHonamiChooseLevelView(this)), this.KDe.set("Enrollment",
                new OpenSystemAdmissionStudentCard_1.OpenSystemAdmissionStudentCard(this)), this.KDe.set(
                "TransitionPopup", new OpenSystemTransitionPopupView_1.OpenSystemTransitionPopupView(this)),
            this.KDe.set("InfrActivityFinishInfrastructure", new OpenSystemInfrBuildSuccessView_1
                .OpenSystemInfrBuildSuccessView(this)), this.KDe.set("VillageInfrMainView",
                new OpenVillageInfrMainView_1.OpenVillageInfrMainView(this)), this.KDe.set(
                "VillageInfrDelivery", new OpenSystemVillageInfrDelivery_1.OpenSystemVillageInfrDelivery(this)),
            this.KDe.set("VillageInfrFinishConstruction", new OpenSystemVillageInfrBuildSuccessView_1
                .OpenSystemVillageInfrBuildSuccessView(this)), this.KDe.set("Map", new OpenSystemWorldMap_1
                .OpenSystemWorldMap(this)), this.KDe.set("AreaTerminalGamePlay",
                new OpenSystemRegionalTerminal_1.OpenSystemRegionalTerminal(this)), this.KDe.set("Motorcycle",
                new OpenSystemMotorcycleDevelop_1.OpenSystemMotorcycleDevelop(this)), this.KDe.set(
                "MotorcycleDiy", new OpenSystemMotorcycleDiy_1.OpenSystemMotorcycleDiy(this)), this.KDe.set(
                "GuessCardGamePlayView", new OpenSystemGuessJokerGamePlayView_1
                .OpenSystemGuessJokerGamePlayView(this)), this.KDe.set("GuessJokerSelectRoleView",
                new OpenSystemGuessJokerSelectRoleView_1.OpenSystemGuessJokerSelectRoleView(this)), this.KDe
            .set("DrinksMixDrinksView", new OpenSystemDrinksGamePlayView_1.OpenSystemDrinksGamePlayView(this)),
            this.KDe.set("DrinksSelectRoleView", new OpenSystemDrinksSelectRoleView_1
                .OpenSystemDrinksSelectRoleView(this)), this.KDe.set("FurnitureDiyShop",
                new OpenSystemFurnitureShopView_1.OpenSystemFurnitureShopView(this)), this.KDe.set(
                "ChangeWeaponExhibitView", new OpenSystemChangeWeaponExhibitView_1
                .OpenSystemChangeWeaponExhibitView(this)), this.KDe.set("ChangePhantomExhibitView",
                new OpenSystemChangePhantomExhibitView_1.OpenSystemChangePhantomExhibitView(this)), this.KDe
            .set("TakePhoto", new OpenSystemTakePhotoView_1.OpenSystemTakePhotoView(this)), this.KDe.set(
                "SpringFestivalBrochure", new OpenSystemSpringFestivalBrochureView_1
                .OpenSystemSpringFestivalBrochureView(this)), this.KDe.set("SpringFestivalPictureAlbum",
                new OpenSystemSpringFestivalPictureAlbumView_1.OpenSystemSpringFestivalPictureAlbumView(this)),
            this.KDe.set("PictureCaption", new OpenSystemVideoPromptView_1.OpenSystemVideoPromptView(this)),
            this.KDe.set("RhythmSpaceshipInMainStory", new OpenSystemShowerRhythmSpaceshipInMainStory_1
                .OpenSystemShowerRhythmSpaceshipInMainStory(this)), this.KDe.set("DropCatchInMainStory",
                new OpenSystemDropCatchInMainStory_1.OpenSystemDropCatchInMainStory(this)), this.KDe.set(
                "TetrisBoardGameEndlessLevel", new OpenSystemTetrisBoardGameEndlessLevel_1
                .OpenSystemTetrisBoardGameEndlessLevel(this)), this.KDe.set("InteractiveComic",
                new OpenSystemInteractiveComic_1.OpenSystemInteractiveComic(this)), this.KDe.set(
                "CyberpunkCollaborationVehicleShare", new OpenSystemCyberpunkCollaborationVehicleShare_1
                .OpenSystemCyberpunkCollaborationVehicleShare(this)), this.KDe.set(
                "CyberpunkCollaborationVehicleShareInProgress",
                new OpenSystemCyberpunkCollaborationVehicleShareInProgress_1
                .OpenSystemCyberpunkCollaborationVehicleShareInProgress(this)), this.KDe.set("QuestBranch",
                new OpenSystemQuestMultiLineView_1.OpenSystemQuestMultiLineView(this)), this.KDe.set(
                "QuestBranchTips", new OpenSystemQuestMultiLineTipsView_1.OpenSystemQuestMultiLineTipsView(this)
                ), this.KDe.set("SheriffCriminalIdentityConfirmed",
                new OpenSystemSheriffCriminalIdentityConfirmed_1.OpenSystemSheriffCriminalIdentityConfirmed(
                    this)), this.KDe.set("SheriffAnomaly", new OpenSystemSheriffAnomaly_1
                .OpenSystemSheriffAnomaly(this)), this.KDe.set("SheriffMainStoryError",
                new OpenSystemSheriffMainStoryError_1.OpenSystemSheriffMainStoryError(this))
    }
    OnReset() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView, this.QDe) && EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.CloseView, this.QDe), EventSystem_1.EventSystem.Has(EventDefine_1
                .EEventName.WorldDoneAndCloseLoading, this.FWe) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe), this.Sjl = void 0
    }
    async d2n(t, n) {
        var i = this.KDe.get(t.SystemType);
        if (i) {
            if (!ModelManager_1.ModelManager.GameModeModel.WorldDoneAndLoadingClosed) {
                if (!t.WaitLoading) return Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 36,
                    "[LevelEventOpenSystem] 还未WorldDoneAndLoadingClosed算直接完成", ["OpenSystemType", t
                        .SystemType
                    ]), void this.FinishExecute(!0);
                this.pbd(), await this.Sjl.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 87,
                    "[LevelEventOpenSystem]Loading完成继续往下执行")
            }
            var s = i.GetViewName(t, n);
            this.WDe = s;
            let e = !1;
            var r = n;
            if (r?.EntityId && s && (EntitySystem_1.EntitySystem.GetComponent(r.EntityId, 213)
                    ?.CanInteraction || (TsInteractionUtils_1.TsInteractionUtils.RegisterWaitOpenViewName(s),
                        e = !0)), this.IsAsync) EventSystem_1.EventSystem.Once(EventDefine_1.EEventName
                    .OpenView, this.SBf), i.ExecuteOpenView(t, n)
                .then(e => {
                    e || ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0,
                        "OpenSystem")
                }), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 36, "[LevelEventOpenSystem]行为打开界面,异步",
                    ["SystemType", t.SystemType]);
            else {
                r = await i.ExecuteOpenView(t, n);
                if (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 36, "[LevelEventOpenSystem]行为打开界面,同步",
                        ["SystemType", t.SystemType], ["IsSuccess", r]), !r) return Log_1.Log.CheckInfo() &&
                    Log_1.Log.Info("LevelEvent", 36, "[LevelEventOpenSystem] 执行打开界面失败算直接完成", [
                        "OpenSystemType", t.SystemType
                    ]), e && TsInteractionUtils_1.TsInteractionUtils.ClearCurrentOpenViewName(),
                    ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0,
                    "OpenSystem"), void this.FinishExecute(!0)
            }
            this.WDe ? (this.XDe(t, i, n), this.IsAsync ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent",
                    36, "[LevelEventOpenSystem] 节点行为配置为异步算直接完成", ["OpenSystemType", t.SystemType]), e &&
                TsInteractionUtils_1.TsInteractionUtils.ClearCurrentOpenViewName(), this.FinishExecute(!
                    0)) : (ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0,
                    "OpenSystem"), "OpenFinished" === t.SyncOpenSystemBoardFinishTiming ? this
                .FinishExecute(!0) : (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView,
                    this.QDe), "PlotCaptionImageView" === this.WDe && EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.ClosePlotCaptionImageView, this.oov)))) : (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("LevelEvent", 36, "[LevelEventOpenSystem] 没有对应界面名算直接完成", [
                    "OpenSystemType", t.SystemType
                ]), e && TsInteractionUtils_1.TsInteractionUtils.ClearCurrentOpenViewName(),
                ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0, "OpenSystem"),
                this.FinishExecute(!0))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("UiCommon", 10, "系统类型对应的处理方法未注册", ["OpenSystemType", t
            .SystemType
        ])
    }
    ExecuteInGm(e, t) {
        this.FinishExecute(!0)
    }
    ExecuteNew(e, t) {
        e ? this.d2n(e, t) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 36,
            "[LevelEventOpenSystem]参数类型出错")
    }
    pbd() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 87, "[LevelEventOpenSystem]创建LoadingPromise"),
            this.Sjl = new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .WorldDoneAndCloseLoading, this.FWe) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .WorldDoneAndCloseLoading, this.FWe)
    }
    XDe(t, n, i) {
        n = n.GetViewName(t, i);
        if (n)
            if ("Photograph" === t.SystemType) TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(n);
            else {
                let e = void 0;
                i = i?.EntityId;
                (e = i ? EntitySystem_1.EntitySystem.Get(i)
                    ?.GetComponent(203) : e) && (TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName(
                    n), e.SetUiOpenPerformance(n, t.BoardId))
            }
    }
}
exports.LevelEventOpenSystem = LevelEventOpenSystem;
//# sourceMappingURL=LevelEventOpenSystem.js.map
