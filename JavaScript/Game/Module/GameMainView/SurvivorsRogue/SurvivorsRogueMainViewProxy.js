"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueMainViewProxy = void 0;
const puerts_1 = require("puerts"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    SurvivorsWaveByLevel_1 = require("../../../../Core/Define/ConfigQuery/SurvivorsWaveByLevel"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ScreenEffectSystem_1 = require("../../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    GameMainViewProxy_1 = require("../GameMainViewProxy"),
    SurvivorsRogueBossTrackedMarker_1 = require("./ChildPanel/SurvivorsRogueBossTrackedMarker"),
    SurvivorsRogueCountDownTipsPanel_1 = require("./ChildPanel/SurvivorsRogueCountDownTipsPanel"),
    SurvivorsRogueFightInfoPanel_1 = require("./ChildPanel/SurvivorsRogueFightInfoPanel"),
    SurvivorsRoguePlayerTrackerMarker_1 = require("./ChildPanel/SurvivorsRoguePlayerTrackerMarker"),
    SurvivorsRoguePopUpWaveTipsPanel_1 = require("./ChildPanel/SurvivorsRoguePopUpWaveTipsPanel"),
    SurvivorsRogueResidentWaveTipsPanel_1 = require("./ChildPanel/SurvivorsRogueResidentWaveTipsPanel"),
    SurvivorsRogueRoleStatePanel_1 = require("./ChildPanel/SurvivorsRogueRoleStatePanel"),
    SurvivorsRogueSkillPanel_1 = require("./ChildPanel/SurvivorsRogueSkillPanel"),
    SurvivorsRogueTipsPanelBase_1 = require("./ChildPanel/SurvivorsRogueTipsPanelBase"),
    SurvivorsRogueWaveCompleteTipsPanel_1 = require("./ChildPanel/SurvivorsRogueWaveCompleteTipsPanel");
class SurvivorsRogueMainViewProxy extends GameMainViewProxy_1.GameMainViewProxy {
    constructor() {
        super(...arguments), this.SurvivorsRogueChildPanelMap = new Map, this.RoleStatePanel = void 0, this
            .FightInfoPanel = void 0, this.BonusWaveTips = void 0, this.PopUpWaveTips = void 0, this
            .MobileSkillPanel = void 0, this.DesktopSkillPanel = void 0, this.ResidentWaveTips = void 0, this
            .EndlessWaveTips = void 0, this.CountDownTips = void 0, this.WaveCompleteTips = void 0, this.HNd =
            new Map, this.$Nd = void 0, this.Uht = void 0, this.frm = 0, this.jUd = (e, i) => {
                i = MathUtils_1.MathUtils.LongToNumber(i.oTs);
                this.FightInfoPanel.RefreshCurrencyNum(i)
            }, this.HUd = (e, i) => {
                i = MathUtils_1.MathUtils.LongToNumber(i.oTs);
                this.FightInfoPanel.RefreshComboNum(i)
            }, this.$Ud = (e, i) => {
                i = MathUtils_1.MathUtils.LongToNumber(i.oTs);
                this.FightInfoPanel.RefreshChestNum(i)
            }, this.WUd = (e, i) => {
                i = MathUtils_1.MathUtils.LongToNumber(i.oTs);
                this.FightInfoPanel.RefreshPositiveArea(i)
            }, this.rRd = e => {
                this.UpdateWaveTipsByState(e)
            }, this.oRd = () => {
                this.BonusWaveTips.ShowTips()
            }, this.qTm = () => {
                this.EndlessWaveTips.ShowTips()
            }, this.WNd = (e, i) => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 79, "OnBossTrackedMarkerUpdate", [
                    "EntityId", e
                ], ["IsAdd", i]), i ? this.pRd(e) : (i = this.HNd.get(e), this.HNd.delete(e), i
                    ?.DelayRecycle())
            }, this.jNd = () => {
                this.$Nd.ShowTips()
            }
    }
    async OnBeforeStartAsync() {
        this.Oht(), await Promise.all([this._Rd(), this.uRd(), this.QUd(), this.KUd(), this.cRd(), this.dRd(),
            this.rXc(), this.oXc(), this.gRd(), this.CRd(), this.vRd()
        ])
    }
    OnBeforeDestroy() {
        this.kht(), this.bsm()
    }
    OnAfterShow() {
        for (const e of this.SurvivorsRogueChildPanelMap.values()) e.Show();
        for (const i of this.HNd.values()) i.Show();
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(3), this
            .frm !== ModelManager_1.ModelManager.SurvivorsRogueModel.WaveTipsState && this
            .UpdateWaveTipsByState(ModelManager_1.ModelManager.SurvivorsRogueModel.WaveTipsState)
    }
    OnAfterHide() {
        for (const e of this.SurvivorsRogueChildPanelMap.values()) e.Hide();
        for (const i of this.HNd.values()) i.Hide();
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(3)
    }
    OnTick(e) {
        var i = e * (Time_1.Time.TimeDilation ?? 1);
        super.OnTick(i), 2 === this.frm ? this.CountDownTips.OnTick(i) : 1 === this.frm && this.PopUpWaveTips
            .OnTick(i), this.FightInfoPanel.OnTick(i), this.$Nd.OnTick(i), this.RoleStatePanel.OnTick(i);
        for (const t of this.HNd) t[1].OnTick(i)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRogueSwitchWaveTipsState, this.rRd),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRogueShowBonusWaveTips, this.oRd),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRogueShowEndlessWaveTips, this.qTm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRogueBossTrackedMarkerUpdate, this
                .WNd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated,
                this.jNd);
        var e = ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.BehaviorDelegate;
        e.AddTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.Gold, this.jUd), e
            .AddTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.ConsecutiveKillCount, this.HUd), e
            .AddTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.TreasureBoxCount, this.$Ud), e
            .AddTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.GoldGainEfficiency, this.WUd)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRogueSwitchWaveTipsState, this.rRd),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRogueShowBonusWaveTips, this
            .oRd), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRogueShowEndlessWaveTips,
                this.qTm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .SurvivorsRogueBossTrackedMarkerUpdate, this.WNd), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated, this.jNd);
        var e = ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.BehaviorDelegate;
        e.RemoveTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.Gold, this.jUd), e
            .RemoveTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.ConsecutiveKillCount, this.HUd),
            e.RemoveTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.TreasureBoxCount, this.$Ud), e
            .RemoveTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.GoldGainEfficiency, this.WUd)
    }
    async CreateSurvivorsRogueChildPanel(e, i, t, s = !0) {
        var r = new t;
        return s ? await r.CreateThenShowByResourceIdAsync(e, i) : await r.CreateByResourceIdAsync(e, i), this
            .SurvivorsRogueChildPanelMap.set(t, r), this.PanelResIdMap.set(e, r), r
    }
    Oht() {
        var e = (0, puerts_1.$ref)(void 0),
            i = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance();
        i?.IsValid() && (i.GetScreenEffectFightRoot(e), this.Uht = (0, puerts_1.$unref)(e), this.Uht
            ?.K2_AttachRootComponentTo(this.View.GetContentPanel()), ModelManager_1.ModelManager
            .ScreenEffectModel.SetFightRootInited(!0))
    }
    kht() {
        this.Uht?.IsValid() && this.Uht.K2_DetachFromActor(), this.Uht = void 0, ModelManager_1.ModelManager
            .ScreenEffectModel?.SetFightRootInited(!1)
    }
    async KUd() {
        var e = new SurvivorsRogueResidentWaveTipsPanel_1.SurvivorsRogueResidentWaveTipsPanel;
        await e.CreateByResourceIdAsync("DynSurvivorAround", this.View.GetContentPanel()), this
            .ResidentWaveTips = e, this.PanelResIdMap.set("DynSurvivorAround", e)
    }
    async gRd() {
        var e = new SurvivorsRogueCountDownTipsPanel_1.SurvivorsRogueCountDownTipsPanel;
        await e.CreateByResourceIdAsync("UiView_CountDownChallenge", this.View.GetContentPanel()), this
            .CountDownTips = e, this.PanelResIdMap.set("UiView_CountDownChallenge", e)
    }
    async cRd() {
        var e = new SurvivorsRogueTipsPanelBase_1.SurvivorsRogueTipsPanelBase;
        await e.CreateByResourceIdAsync("DynTreasureChestTips", this.View.GetContentPanel()), this
            .BonusWaveTips = e, this.PanelResIdMap.set("DynTreasureChestTips", e)
    }
    async CRd() {
        var e = new SurvivorsRogueTipsPanelBase_1.SurvivorsRogueTipsPanelBase;
        await e.CreateByResourceIdAsync("DynInfinitelyOpenTips", this.View.GetContentPanel()), this
            .EndlessWaveTips = e, this.PanelResIdMap.set("DynInfinitelyOpenTips", e)
    }
    async QUd() {
        var e = new SurvivorsRoguePopUpWaveTipsPanel_1.SurvivorsRoguePopUpWaveTipsPanel;
        await e.CreateByResourceIdAsync("DynSurvivorAround1", this.View.GetContentPanel()), this.PopUpWaveTips =
            e, this.PanelResIdMap.set("DynSurvivorAround1", e)
    }
    async dRd() {
        var e = new SurvivorsRogueWaveCompleteTipsPanel_1.SurvivorsRogueWaveCompleteTipsPanel;
        await e.CreateByResourceIdAsync("UiView_Challenge_Success_Prefab", this.View.GetContentPanel()), this
            .WaveCompleteTips = e, this.PanelResIdMap.set("UiView_Challenge_Success_Prefab", e)
    }
    async vRd() {
        this.$Nd = await this.CreateSurvivorsRogueChildPanel("DynRolePos", UiLayer_1.UiLayer.GetBattleViewUnit(
            1), SurvivorsRoguePlayerTrackerMarker_1.SurvivorsRoguePlayerTrackerMarker, !1)
    }
    async _Rd() {
        this.RoleStatePanel = await this.CreateSurvivorsRogueChildPanel("UiItem_SurvivorFightInfo", this.View
            .GetContentPanel(), SurvivorsRogueRoleStatePanel_1.SurvivorsRogueRoleStatePanel, !1)
    }
    async uRd() {
        this.FightInfoPanel = await this.CreateSurvivorsRogueChildPanel("DynSurvivorInfo", this.View
            .GetContentPanel(), SurvivorsRogueFightInfoPanel_1.SurvivorsRogueFightInfoPanel)
    }
    async rXc() {
        !Info_1.Info.IsInTouch() || this.MobileSkillPanel || await this.nXc()
    }
    async oXc() {
        Info_1.Info.IsInTouch() || this.DesktopSkillPanel || await this.sXc()
    }
    async nXc() {
        this.MobileSkillPanel = await this.CreateChildPanel("DynSurvivorSkill", this.View.GetContentPanel(),
            SurvivorsRogueSkillPanel_1.SurvivorsRogueSkillPanel, !0, !0, 37)
    }
    async sXc() {
        this.DesktopSkillPanel = await this.CreateChildPanel("PC_DynSurvivorSkill", UiLayer_1.UiLayer
            .GetBattleViewUnit(1), SurvivorsRogueSkillPanel_1.SurvivorsRogueSkillPanel, !0, !0, 36)
    }
    async pRd(e) {
        var i = new SurvivorsRogueBossTrackedMarker_1.SurvivorsRogueBossTrackedMarker(e);
        this.HNd.set(e, i), await i.CreateByPoolResourceIdAsync("DynBossPos", UiLayer_1.UiLayer
            .GetBattleViewUnit(1)), this.HNd.has(e) ? await i.ShowAsync() : (Log_1.Log.CheckDebug() && Log_1
            .Log.Debug("SurvivorsRogue", 79, "创建BOSS追踪图标过程中实体就已经销毁, 停止创建图标", ["EntityId", e]), i.Destroy())
    }
    UpdateWaveTipsByState(e) {
        switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 79, "UpdateWaveTipsByState", [
                "CurTipsState", this.frm
            ], ["TargetState", e]), this.frm = e) {
            case 0:
                this.PopUpWaveTips.Hide(), this.ResidentWaveTips.HideTips(), this.CountDownTips.HideTips(), this
                    .WaveCompleteTips.HideTips(), this.BonusWaveTips.HideTips(), this.EndlessWaveTips
                .HideTips();
                break;
            case 1:
                SurvivorsWaveByLevel_1.configSurvivorsWaveByLevel.GetConfigList(ModelManager_1.ModelManager
                    .SurvivorsRogueModel.CurLevelId) && (this.PopUpWaveTips.ShowWaveTips(), this
                    .FightInfoPanel.SetChestActive(ModelManager_1.ModelManager.SurvivorsRogueModel
                        .IsBonusWave), this.ResidentWaveTips.HideTips(), this.CountDownTips.HideTips(), this
                    .WaveCompleteTips.HideTips(), this.BonusWaveTips.HideTips(), this.EndlessWaveTips
                    .HideTips());
                break;
            case 2:
                this.CountDownTips.InitCountDown(ConfigManager_1.ConfigManager.SurvivorsRogueConfig
                        .GetWaveDuration(ModelManager_1.ModelManager.SurvivorsRogueModel.CurLevelId,
                            ModelManager_1.ModelManager.SurvivorsRogueModel.CurWaveNum), ModelManager_1
                        .ModelManager.SurvivorsRogueModel.IsEndlessWave), this.PopUpWaveTips.Hide(), this
                    .ResidentWaveTips.ShowTips(), this.CountDownTips.ShowTips(), this.WaveCompleteTips
                    .HideTips(), this.BonusWaveTips.HideTips(), this.EndlessWaveTips.HideTips();
                break;
            case 3:
                this.bsm(), this.PopUpWaveTips.Hide(), this.ResidentWaveTips.HideTips(), this.CountDownTips
                    .HideTips(), this.WaveCompleteTips.ShowTips(), this.BonusWaveTips.HideTips(), this
                    .EndlessWaveTips.HideTips(), this.FightInfoPanel.ResetFightInfo()
        }
    }
    bsm() {
        if (0 !== this.HNd.size) {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("SurvivorsRogue", 79, "结束战斗阶段时有BOSS追踪图标残留, 强制清除");
            for (const e of this.HNd.values()) e.Recycle();
            this.HNd.clear()
        }
    }
}
exports.SurvivorsRogueMainViewProxy = SurvivorsRogueMainViewProxy;
//# sourceMappingURL=SurvivorsRogueMainViewProxy.js.map
