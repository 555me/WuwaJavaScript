"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonGamePlayPanel = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelPlay_1 = require("../../../LevelPlay/LevelPlay"),
    MapHelper_1 = require("../../../Map/MapHelper"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RewardItemBar_1 = require("../RewardItemBar"),
    SceneGameplayTipGrid_1 = require("../SceneGameplayPanel/SceneGameplayTipGrid"),
    WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA"),
    WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper"),
    MapMoraleLvItem_1 = require("./MapMoraleLvItem"),
    MapMoraleWarnItem_1 = require("./MapMoraleWarnItem");
class CommonGamePlayPanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA {
    constructor() {
        super(...arguments), this.MapMoraleLvItem = void 0, this.MapMoraleWarnItem = void 0, this.RewardsView =
            void 0, this.O2o = void 0, this.k2o = void 0, this.Ymt = void 0, this.F2o = void 0, this.V2o =
            void 0
    }
    GetResourceId() {
        return "UiItem_GeneralPanel_Prefab"
    }
    async OnBeforeShowWorldMapSecondaryUiAsync(e) {
        void 0 !== e.View && void 0 !== e.View.LoadingPromise && await e.View.LoadingPromise, await this.GJ1(
            e) || await this.kmC(e) || this.rmu(), this.UJc(e) || this.BJc();
        var i = e.MarkConfig;
        1 === i.RelativeType && e.IsGameplayHasReward() && await Promise.all([ControllerHolder_1
            .ControllerHolder.LevelPlayReportController.RequestLevelPlayRewardsAsync(i
                .RelativeDungeonId, i.RelativeId), this.CreateRewardItemBar()
        ])
    }
    SetupWorldMapSecondaryUiLayout() {
        super.SetupWorldMapSecondaryUiLayout(), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!1), this.hDu(!1)
    }
    hDu(e) {
        this.GetVerticalLayout(7)
            .RootUIComp.SetUIActive(e)
    }
    OnShowWorldMapSecondaryUi(e) {
        this.LayoutContext.MarkItem = e, this.UpdateEnableFastMoveLayout(), this.UpdateMultiMap(),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateIconAndTitle(this
                .LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateAreaTxtByConfigMarkItem(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateDesc(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateTrackButtonTextWithTrackStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateDownStateIcon(this.LayoutContext), this
            .UpdateTopRightIconActive(), this.UpdateDeliveryPropLayout() || this.UpdateMoraleFlagReward(e),
            1 === e.MarkConfig.RelativeType && this.L3f(e)
    }
    UpdateMoraleFlagReward(e) {
        !e.IsMoraleFlag() || !(e = ModelManager_1.ModelManager.MoraleModel?.GetFlagDataByMarkId(e.MarkId)) || (
            e = e.Config.BoxRewardId) <= 0 || (this.hDu(!0), this.GetItem(8)
            .SetUIActive(!0), this.RewardsView?.RebuildRewardsByData(this.GetItemListByDropId(e)), this
            .RewardsView?.SetTitleNewTxt("Morale_title_18"))
    }
    async GJ1(e) {
        if (!e.IsMoraleFlag()) return !1;
        e = ModelManager_1.ModelManager.MoraleModel?.GetFlagDataByMarkId(e.MarkId);
        if (!e) return !1;
        this.MapMoraleLvItem ? this.MapMoraleLvItem?.SetActive(!0) : (this.MapMoraleLvItem =
            new MapMoraleLvItem_1.MapMoraleLvItem, await this.MapMoraleLvItem.Init(this.GetItem(43)), this
            .MapMoraleWarnItem = new MapMoraleWarnItem_1.MapMoraleWarnItem, await this.MapMoraleWarnItem
            .Init(this.GetItem(44))), this.MapMoraleLvItem.UpdateData(e.GetMapMoraleLvItemData());
        var i = e.IsLowMoraleLv(),
            i = (this.MapMoraleWarnItem.SetActive(i), i && this.MapMoraleWarnItem.UpdateTitle("Morale_title_7"),
                e.HasBoxCanGet()),
            i = (this.GetItem(25)
                .SetUIActive(i), this.GetText(30)
                .ShowTextNew("Morale_title_9"), e.IsHighDifficultyChallenge());
        return this.GetItem(45)
            .SetUIActive(i), this.UiBgItem?.ShowMoraleBg(i), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.SetTitleUseChangeColor(this.LayoutContext, i), await this
            .CreateRewardItemBar(), !0
    }
    rmu() {
        WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.SetTitleUseChangeColor(this
                .LayoutContext, !1), this.GetItem(45)
            .SetUIActive(!1), this.MapMoraleLvItem?.SetActive(!1), this.MapMoraleWarnItem?.SetActive(!1), this
            .UiBgItem?.ShowMoraleBg(!1)
    }
    BJc() {
        this.O2o?.SetUiActive(!1), this.k2o?.SetUiActive(!1), this.hDu(!1)
    }
    UJc(e) {
        return !(!e.IsNightMareFlag() && !e.IsVisionSettlementFlag() || (this.Ymt = ModelManager_1.ModelManager
            .LevelPlayModel.GetLevelPlayInfo(e.MarkConfig.RelativeId), this.Ymt || (this.Ymt =
                new LevelPlay_1.LevelPlayInfo(e.MarkConfig.RelativeId), this.Ymt.InitConfig()), this
            .InitNightMareRewards(e), 0))
    }
    InitNightMareRewards(e) {
        var [i, t, a, r, s] = MapHelper_1.MapHelper.GetDoubleRestAndMaxTimes(e), a = (i ? (LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(20), r, t, a), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(42), s), this.GetText(42)
                .SetUIActive(i)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(42),
                "Double_reward_tips_02"), this.GetItem(19)
            .SetUIActive(i), this.O2o || (r = this.GetItem(8)
                .GetOwner(), t = this.GetVerticalLayout(7)
                .RootUIComp, this.k2o = new SceneGameplayTipGrid_1.SceneGameplayTipGrid, this.k2o
                .Initialize(LguiUtil_1.LguiUtil.DuplicateActor(r, t)), this.O2o = new SceneGameplayTipGrid_1
                .SceneGameplayTipGrid, this.O2o.Initialize(LguiUtil_1.LguiUtil.DuplicateActor(r, t))), this
            .k2o?.SetBtnPreviewVisible(!1), this.F2o = e.MarkConfig?.Reward ? ConfigManager_1.ConfigManager
            .ExchangeRewardConfig.GetExchangeRewardConfig(e.MarkConfig?.Reward) : void 0, this.V2o = this
            .Ymt.FirstRewardId ? ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardConfig(
                this.Ymt.FirstRewardId) : void 0, this.Ymt.IsFirstPass);
        a ? this.kJc(this.k2o, void 0, "") : this.kJc(this.k2o, this.V2o, "FirstReward"), this.kJc(this.O2o,
            this.F2o, "ProbReward", i)
    }
    kJc(e, i, t, a = !1) {
        var r;
        i ? ((r = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetNightMareShowReward(i
            .RewardIdCalabash)) ? (e.Refresh(r, t, !1, !1, a), e.SetUiActive(!0)) : (Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("SceneGameplay", 5, "读取不到奖励配置", ["兑换奖励ID", i.Id]), e
            .SetUiActive(!1)), this.hDu(!0)) : e.SetUiActive(!1)
    }
    async kmC(e) {
        if (!e.IsFlagChallengeFlag()) return !1;
        var i = ModelManager_1.ModelManager.FlagChallengeModel?.GetFlagChallengeData(ModelManager_1.ModelManager
            .FlagChallengeBattleModel?.ActivityId ?? 0);
        if (!i) return !1;
        i = i.GetStrongholdDataByMarkId(e.MarkId);
        if (!i) return !1;
        this.MapMoraleLvItem ? this.MapMoraleLvItem?.SetActive(!0) : (this.MapMoraleLvItem =
            new MapMoraleLvItem_1.MapMoraleLvItem, await this.MapMoraleLvItem.Init(this.GetItem(43),
                "UiItem_MapTipMorale1"), this.MapMoraleWarnItem = new MapMoraleWarnItem_1.MapMoraleWarnItem,
            await this.MapMoraleWarnItem.Init(this.GetItem(44))), this.MapMoraleLvItem.UpdateData(i
            .GetMapFlagChallengeLvItemData());
        e = i.IsLowLevel(), this.MapMoraleWarnItem.SetActive(e), e && this.MapMoraleWarnItem.UpdateTitle(
                "Morale_32_MapIcon_LowLv_Tip"), this.GetItem(25)
            .SetUIActive(!1), this.GetText(30)
            .SetUIActive(!1), e = i.IsBossStronghold();
        return this.GetItem(45)
            .SetUIActive(!1), this.UiBgItem?.ShowMoraleBg(e), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.SetTitleUseChangeColor(this.LayoutContext, e), !0
    }
    async CreateRewardItemBar() {
        var e;
        this.RewardsView || (this.RewardsView = new RewardItemBar_1.RewardItemBar, e = this.GetItem(8)
            .GetOwner(), await this.RewardsView.CreateThenShowByActorAsync(e))
    }
    L3f(i) {
        var t = i.MarkConfig.RelativeId;
        if (ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(t)) {
            t = i.MarkItemEntity.GamePlay.GameplayDropPreviewItemList;
            if (!t || t.length <= 0) this.GetVerticalLayout(7)
                .RootUIComp.SetUIActive(!1);
            else {
                this.GetVerticalLayout(7)
                    .RootUIComp.SetUIActive(!0), this.GetItem(8)
                    .SetUIActive(!0);
                let e = !1;
                e = 0 < i.MarkItemEntity.GamePlay.GameplayCompleteRewardIds.length ? i.MarkItemEntity.GamePlay
                    .IsFinish : i.MarkItemEntity.GamePlay.IsAllRewardReceived, this.RewardsView
                    ?.RebuildRewardsByLevelRewardData({
                        FinishRecord: e,
                        ItemList: t
                    }), this.RewardsView?.SetTitleNewTxt("GameplayMark_Reward_Text")
            }
        } else this.GetVerticalLayout(7)
            .RootUIComp.SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.O2o && (this.AddChild(this.O2o), this.O2o = void 0), this.k2o && (this.AddChild(this.k2o), this
                .k2o = void 0), this.F2o = void 0, this.V2o = void 0, ModelManager_1.ModelManager.CalabashModel
            .ClearOnlyShowData(), super.OnBeforeDestroy()
    }
}
exports.CommonGamePlayPanel = CommonGamePlayPanel;
//# sourceMappingURL=CommonGamePlayPanel.js.map
