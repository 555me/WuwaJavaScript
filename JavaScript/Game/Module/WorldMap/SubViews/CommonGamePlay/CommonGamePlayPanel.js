"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonGamePlayPanel = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
LevelPlay_1 = require("../../../LevelPlay/LevelPlay");
MapDefine_1 = require("../../../Map/MapDefine");
MapHelper_1 = require("../../../Map/MapHelper");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
MapProgressItem_1 = require("../MapProgressItem");
MapVerticalLayoutItem_1 = require("../MapVerticalLayoutItem");
RewardItemBar_1 = require("../RewardItemBar");
SceneGameplayTipGrid_1 = require("../SceneGameplayPanel/SceneGameplayTipGrid");
WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA");
WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
MapMoraleLvItem_1 = require("./MapMoraleLvItem");
MapMoraleWarnItem_1 = require("./MapMoraleWarnItem");
class CommonGamePlayPanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA
{
    constructor()
    {
        super(...arguments);
        this.MapMoraleLvItem = void 0;
        this.MapMoraleWarnItem = void 0;
        this.RewardsView = void 0;
        this.O2o = void 0;
        this.k2o = void 0;
        this.Ymt = void 0;
        this.F2o = void 0;
        this.V2o = void 0;
        this.cT1 = void 0;
        this.ZGl = void 0
    }
    GetResourceId()
    {
        return "UiItem_GeneralPanel_Prefab"
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.cT1 = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(5), () => new MapVerticalLayoutItem_1.MapVerticalLayoutItem);
        this.ZGl = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(16), () => new MapProgressItem_1.MapProgressItem)
    }
    async OnBeforeShowWorldMapSecondaryUiAsync(e)
    {
        void 0 !== e.View && void 0 !== e.View.LoadingPromise && await e.View.LoadingPromise, await this.GJ1(e) || await this.kmC(e) || this.rmu();
        this.UJc(e) || this.BJc();
        var t = e.MarkConfig;
        1 === t.RelativeType && e.IsGameplayHasReward() && await Promise.all([ControllerHolder_1.ControllerHolder.LevelPlayReportController.RequestLevelPlayRewardsAsync(t.RelativeDungeonId, t.RelativeId);
this.CreateRewardItemBar()])
    }
    SetupWorldMapSecondaryUiLayout()
    {
        super.SetupWorldMapSecondaryUiLayout();
        this.GetItem(6).SetUIActive(!1);
        this.GetItem(14).SetUIActive(!1);
        this.hDu(!1)
    }
    hDu(e)
    {
        this.GetVerticalLayout(7).RootUIComp.SetUIActive(e)
    }
    OnShowWorldMapSecondaryUi(e)
    {
        this.LayoutContext.MarkItem = e;
        this.UpdateEnableFastMoveLayout();
        this.UpdateMultiMap(), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateIconAndTitle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateAreaTxtByConfigMarkItem(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateDesc(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateTrackButtonTextWithTrackStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateDownStateIcon(this.LayoutContext);
        this.UpdateTopRightIconActive();
        this.UpdateDeliveryPropLayout() || this.UpdateMoraleFlagReward(e);
        1 === e.MarkConfig.RelativeType && this.L3f(e);
        this._hM(e)
    }
    _hM(e)
    {
        var t = e.IsRedNameProGameplay();
        i = t ? this.PiM() : [];
        t = t ? [] : this.uhM(e.MarkConfig);
        this.GetItem(14)?.SetUIActive(0 < i.length || 0 < t.length);
        this.GetVerticalLayout(5)?.RootUIComp.SetUIActive(0 < i.length);
        this.GetVerticalLayout(16)?.RootUIComp.SetUIActive(0 < t.length);
        this.cT1?.RefreshByData(i);
        this.ZGl?.RefreshByData(t)
    }
    uhM(e)
    {
        e = e.TreasureChestCountTarget;
        if (e.length < 2) return [];
        var t = e[0];
        i = new Map;
        for (const o of e.slice(1))
            for (const s of ModelManager_1.ModelManager.MapModel.GetTreasureChestCountList(t, o))
            {
                var a = s.KtS;
                r = i.get(a) ??
                {
                    CurrentCount: 0,
                    TotalCount: 0
                };
                r.CurrentCount += s.QtS, r.TotalCount += s.dvs, i.set(a, r)
            }
        return [...i.entries()].map(([e, t]) => (
        {
            TitleTextId: MapDefine_1.treasureChestTitleTextId.get(e),
            CountText: t.CurrentCount + "/" + t.TotalCount,
            Completed: t.CurrentCount >= t.TotalCount,
            IconPath: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(MapDefine_1.treasureChestIconResourceId.get(e))
        }))
    }
    PiM()
    {
        var e = ConfigManager_1.ConfigManager.WorldMapConfig.GetCommonValue("RedNameStartTimestamp");
        e = Math.max(0, TimeUtil_1.TimeUtil.GetServerTime() - e);
        return [
        {
            LeftTextId: "MapMark_3750004_RedNameProDefeatsNum",
            RightText: this.biM(e).toString(),
            ShowBtnHelp: !1,
            ShowIcon: !1,
            ShowSprite: !1,
            ShowScaleIcon: !1
        }]
    }
    biM(e)
    {
        var t = ConfigManager_1.ConfigManager.WorldMapConfig.GetCommonValue("RedNameProBase");
        i = ConfigManager_1.ConfigManager.WorldMapConfig.GetCommonValue("RedNameProPerMinute");
        a = ConfigManager_1.ConfigManager.WorldMapConfig.GetCommonValue("RedNameProInterval");
        r = ConfigManager_1.ConfigManager.WorldMapConfig.GetCommonIntArray("RedNameProBuckets");
        if (!r || 0 === r.length) return t;
        var o = Math.floor(e / 60);
        e = Math.floor(e % 60);
        let s = Math.floor(e / a);
        h = (s >= r.length && (s = r.length - 1), 0);
        for (let e = 0; e <= s; e++) h += r[e];
        return Math.min(t + o * i + h, CommonGamePlayPanel.YpM)
    }
    UpdateMoraleFlagReward(e)
    {
        !e.IsMoraleFlag() || !(e = ModelManager_1.ModelManager.MoraleModel?.GetFlagDataByMarkId(e.MarkId)) || (e = e.Config.BoxRewardId) <= 0 || (this.hDu(!0); this.GetItem(8).SetUIActive(!0); this.RewardsView?.RebuildRewardsByData(this.GetItemListByDropId(e)); this.RewardsView?.SetTitleNewTxt("Morale_title_18"))
    }
    async GJ1(e)
    {
        if (!e.IsMoraleFlag()) return !1;
        e = ModelManager_1.ModelManager.MoraleModel?.GetFlagDataByMarkId(e.MarkId);
        if (!e) return !1;
        this.MapMoraleLvItem ? this.MapMoraleLvItem?.SetActive(!0) : (this.MapMoraleLvItem = new MapMoraleLvItem_1.MapMoraleLvItem, await this.MapMoraleLvItem.Init(this.GetItem(43)); this.MapMoraleWarnItem = new MapMoraleWarnItem_1.MapMoraleWarnItem, await this.MapMoraleWarnItem.Init(this.GetItem(44)));
        this.MapMoraleLvItem.UpdateData(e.GetMapMoraleLvItemData());
        var t = e.IsLowMoraleLv();
        t = (this.MapMoraleWarnItem.SetActive(t), t && this.MapMoraleWarnItem.UpdateTitle("Morale_title_7"), e.HasBoxCanGet());
        t = (this.GetItem(25).SetUIActive(t); this.GetText(30).ShowTextNew("Morale_title_9"), e.IsHighDifficultyChallenge());
        return this.GetItem(45).SetUIActive(t);
        this.UiBgItem?.ShowMoraleBg(t), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.SetTitleUseChangeColor(this.LayoutContext, t), await this.CreateRewardItemBar(), !0
    }
    rmu()
    {
        WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.SetTitleUseChangeColor(this.LayoutContext, !1);
        this.GetItem(45).SetUIActive(!1);
        this.MapMoraleLvItem?.SetActive(!1);
        this.MapMoraleWarnItem?.SetActive(!1);
        this.UiBgItem?.ShowMoraleBg(!1)
    }
    BJc()
    {
        this.O2o?.SetUiActive(!1);
        this.k2o?.SetUiActive(!1);
        this.hDu(!1)
    }
    UJc(e)
    {
        return !(!e.IsNightMareFlag() && !e.IsVisionSettlementFlag() || (this.Ymt = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(e.MarkConfig.RelativeId); this.Ymt || (this.Ymt = new LevelPlay_1.LevelPlayInfo(e.MarkConfig.RelativeId); this.Ymt.InitConfig()); this.InitNightMareRewards(e), 0))
    }
    InitNightMareRewards(e)
    {
        var [t, i, a, r, o] = MapHelper_1.MapHelper.GetDoubleRestAndMaxTimes(e);
        a = (t ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(20), r, i, a), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(42), o); this.GetText(42).SetUIActive(t)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(42), "Double_reward_tips_02"); this.GetItem(19).SetUIActive(t); this.O2o || (r = this.GetItem(8).GetOwner(); i = this.GetVerticalLayout(7).RootUIComp; this.k2o = new SceneGameplayTipGrid_1.SceneGameplayTipGrid; this.k2o.Initialize(LguiUtil_1.LguiUtil.DuplicateActor(r, i)); this.O2o = new SceneGameplayTipGrid_1.SceneGameplayTipGrid; this.O2o.Initialize(LguiUtil_1.LguiUtil.DuplicateActor(r, i))); this.k2o?.SetBtnPreviewVisible(!1); this.F2o = e.MarkConfig?.Reward ? ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardConfig(e.MarkConfig?.Reward) : void 0; this.V2o = this.Ymt.FirstRewardId ? ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardConfig(this.Ymt.FirstRewardId) : void 0; this.Ymt.IsFirstPass);
        a ? this.kJc(this.k2o, void 0, "") : this.kJc(this.k2o; this.V2o, "FirstReward");
        this.kJc(this.O2o; this.F2o, "ProbReward", t)
    }
    kJc(e, t, i; a = !1)
    {
        var r;
        t ? ((r = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetNightMareShowReward(t.RewardIdCalabash)) ? (e.Refresh(r, i, !1, !1, a); e.SetUiActive(!0)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneGameplay", 5, "读取不到奖励配置", ["兑换奖励ID", t.Id]); e.SetUiActive(!1)); this.hDu(!0)) : e.SetUiActive(!1)
    }
    async kmC(e)
    {
        if (!e.IsFlagChallengeFlag()) return !1;
        var t = ModelManager_1.ModelManager.FlagChallengeModel?.GetFlagChallengeData(ModelManager_1.ModelManager.FlagChallengeBattleModel?.ActivityId ?? 0);
        if (!t) return !1;
        t = t.GetStrongholdDataByMarkId(e.MarkId);
        if (!t) return !1;
        this.MapMoraleLvItem ? this.MapMoraleLvItem?.SetActive(!0) : (this.MapMoraleLvItem = new MapMoraleLvItem_1.MapMoraleLvItem, await this.MapMoraleLvItem.Init(this.GetItem(43), "UiItem_MapTipMorale1"); this.MapMoraleWarnItem = new MapMoraleWarnItem_1.MapMoraleWarnItem, await this.MapMoraleWarnItem.Init(this.GetItem(44)));
        this.MapMoraleLvItem.UpdateData(t.GetMapFlagChallengeLvItemData());
        e = t.IsLowLevel();
        this.MapMoraleWarnItem.SetActive(e), e && this.MapMoraleWarnItem.UpdateTitle("Morale_32_MapIcon_LowLv_Tip");
        this.GetItem(25).SetUIActive(!1);
        this.GetText(30).SetUIActive(!1);
        e = t.IsBossStronghold();
        return this.GetItem(45).SetUIActive(!1);
        this.UiBgItem?.ShowMoraleBg(e), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.SetTitleUseChangeColor(this.LayoutContext, e), !0
    }
    async CreateRewardItemBar()
    {
        var e;
        this.RewardsView || (this.RewardsView = new RewardItemBar_1.RewardItemBar; e = this.GetItem(8).GetOwner(), await this.RewardsView.CreateThenShowByActorAsync(e))
    }
    L3f(t)
    {
        var i = t.MarkConfig.RelativeId;
        if (ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(i))
        {
            i = t.MarkItemEntity.GamePlay.GameplayDropPreviewItemList;
            if (!i || i.length <= 0) this.GetVerticalLayout(7).RootUIComp.SetUIActive(!1);
            else
            {
                this.GetVerticalLayout(7).RootUIComp.SetUIActive(!0);
                this.GetItem(8).SetUIActive(!0);
                let e = !1;
                e = 0 < t.MarkItemEntity.GamePlay.GameplayCompleteRewardIds.length ? t.MarkItemEntity.GamePlay.IsFinish : t.MarkItemEntity.GamePlay.IsAllRewardReceived;
                this.RewardsView?.RebuildRewardsByLevelRewardData(
                {
                    FinishRecord: e,
                    ItemList: i
                });
                this.RewardsView?.SetTitleNewTxt("GameplayMark_Reward_Text")
            }
        }
        else this.GetVerticalLayout(7).RootUIComp.SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        this.O2o && (this.AddChild(this.O2o); this.O2o = void 0);
        this.k2o && (this.AddChild(this.k2o); this.k2o = void 0);
        this.F2o = void 0;
        this.V2o = void 0, ModelManager_1.ModelManager.CalabashModel.ClearOnlyShowData(), super.OnBeforeDestroy()
    }
}(exports.CommonGamePlayPanel = CommonGamePlayPanel).YpM = 999999;
//# sourceMappingURL=CommonGamePlayPanel.js.map
