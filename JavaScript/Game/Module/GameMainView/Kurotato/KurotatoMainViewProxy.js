"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.KurotatoMainViewProxy = void 0;
const puerts_1 = require("puerts"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ScreenEffectSystem_1 = require("../../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    GameMainViewProxy_1 = require("../GameMainViewProxy"),
    SurvivorsRoguePlayerTrackerMarker_1 = require("../SurvivorsRogue/ChildPanel/SurvivorsRoguePlayerTrackerMarker"),
    KurotatoAttrChangePanel_1 = require("./ChildPanel/KurotatoAttrChangePanel"),
    KurotatoBossSpawnTipsPanel_1 = require("./ChildPanel/KurotatoBossSpawnTipsPanel"),
    KurotatoBossTrackedMarker_1 = require("./ChildPanel/KurotatoBossTrackedMarker"),
    KurotatoCountDownTipsPanel_1 = require("./ChildPanel/KurotatoCountDownTipsPanel"),
    KurotatoMainPanel_1 = require("./ChildPanel/KurotatoMainPanel"),
    KurotatoResidentWaveTipsPanel_1 = require("./ChildPanel/KurotatoResidentWaveTipsPanel"),
    KurotatoTreasureBoxTrackedMarker_1 = require("./ChildPanel/KurotatoTreasureBoxTrackedMarker"),
    KurotatoWaveTipsPanel_1 = require("./ChildPanel/KurotatoWaveTipsPanel"),
    STEP_ADVANCE_FALLBACK_MS = 3e3;
class KurotatoMainViewProxy extends GameMainViewProxy_1.GameMainViewProxy { constructor() { super(...arguments), this
            .KurotatoChildPanelMap = new Map, this.ResidentWaveTips = void 0, this.CountDownTips = void 0, this
            .$Nd = void 0, this.MainPanel = void 0, this.AttrChangePanel = void 0, this.WaveTipsPanel = void 0,
            this.BossSpawnTipsPanel = void 0, this.Uht = void 0, this.uUp = new Map, this.shv = new Map, this
            .dcC = -1, this.ahv = void 0, this.mcC = t => { this.UpdateTipsByState(t) }, this.py0 = t => { this
                    .AttrChangePanel.ShowAttrChange(t) }, this.CDf = (t, e) => { e = MathUtils_1.MathUtils
                    .LongToNumber(e.oTs), t = void 0 !== t ? e - MathUtils_1.MathUtils.LongToNumber(t.oTs) : 0;
                this.MainPanel.RefreshCurrencyNum(e, t) }, this.Wdp = (t, e) => { e = MathUtils_1.MathUtils
                    .LongToNumber(e.oTs), t = void 0 !== t ? e - MathUtils_1.MathUtils.LongToNumber(t.oTs) : 0;
                this.MainPanel.RefreshSpareGold(e, t) }, this.gcC = (t, e) => { e = MathUtils_1.MathUtils
                    .LongToNumber(e.oTs), t = void 0 !== t && e > MathUtils_1.MathUtils.LongToNumber(t.oTs);
                this.MainPanel.RefreshChestCount(e, t) }, this.pcC = (t, e) => { this.MainPanel.RefreshExp() },
            this.fcC = (t, e) => { e = MathUtils_1.MathUtils.LongToNumber(e.oTs);
                this.MainPanel.RefreshComboNum(e) }, this.vy0 = (t, e) => { t && MathUtils_1.MathUtils
                    .LongToNumber(t.oTs) < MathUtils_1.MathUtils.LongToNumber(e.oTs) && (this.AttrChangePanel
                        .ShowLevelUp(), this.MainPanel.PlayLvUpAnim(), this.MainPanel
                        .PlayLevelUpCountAcquireAnim(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .OnGuideTriggerEvent, "KurotatoRoleLevelUp")) }, this.wtv = () => { this
                    .WaveTipsPanel.PlayFail("Kurotato_LevelFail"); for (const t of this.uUp.values()) t
                    .DelayRecycle();
                this.uUp.clear(); for (const e of this.shv.values()) e.DelayRecycle();
                this.shv.clear() }, this.hhv = () => { this.lhv() }, this.OnKurotatoBossTrackedMarkerUpdate = (
                t, e) => { Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86,
                    "OnKurotatoBossTrackedMarkerUpdate", ["EntityId", t], ["IsAdd", e]), e ? (this
                    .BossSpawnTipsPanel.PlayBossSpawn(), this.cUp(t)) : (e = this.uUp.get(t), this.uUp
                    .delete(t), e?.DelayRecycle()) }, this.OnKurotatoTreasureBoxTrackedMarkerUpdate = (t,
            e) => { Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86,
                        "OnKurotatoTreasureBoxTrackedMarkerUpdate", ["EntityId", t], ["IsAdd", e]), e ? this
                    ._hv(t) : (e = this.shv.get(t), this.shv.delete(t), e
                ?.DelayRecycle()) } } async OnBeforeStartAsync() { this.Oht(), await Promise.all([this.KUd(),
                this.gRd(), this.vRd(), this.dUp(), this.QJp(), this.mRd(), this._ov()
            ]) } OnBeforeDestroy() { this.uhv(), this.mUp(), this.chv() } OnStart() { this.AttrChangePanel
                .SetUiActive(!1) } OnAfterShow() { for (const t of this.KurotatoChildPanelMap.values()) t
        .Show(); for (const e of this.uUp.values()) e.Show(); for (const i of this.shv.values()) i.Show();
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(5), this
                .dcC !== ModelManager_1.ModelManager.KurotatoModel.GetStep() && this.UpdateTipsByState(
                    ModelManager_1.ModelManager.KurotatoModel.GetStep()) } OnAfterHide() { for (const t of this
                    .KurotatoChildPanelMap.values()) t.Hide(); for (const e of this.uUp.values()) e
        .Hide(); for (const i of this.shv.values()) i.Hide();
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(
            5) } OnTick(t) { 0 === this.dcC && this.CountDownTips.OnTick(t), this.ResidentWaveTips.OnTick(t),
                this.$Nd.OnTick(t), this.MainPanel.OnTick(t); for (const e of this.uUp) e[1].OnTick(t); for (
                const i of this.shv) i[1].OnTick(t);
            this.AttrChangePanel.OnTick(t) } OnAddEventListener() { EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.KurotatoOnStepChanged, this.mcC), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.KurotatoOnPropertyUpdate, this.py0), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.KurotatoBossTrackedMarkerUpdate, this.OnKurotatoBossTrackedMarkerUpdate),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoTreasureBoxTrackedMarkerUpdate,
                    this.OnKurotatoTreasureBoxTrackedMarkerUpdate), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.KurotatoOnPlayerDie, this.wtv); var t = ModelManager_1.ModelManager
                .KurotatoModel.BattleData.BehaviorDelegate;
            t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.Gold, this.CDf), t
                .AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.SpareGold, this.Wdp), t
                .AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.TreasureBoxCount, this.gcC), t
                .AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.TotalRoleExp, this.pcC), t
                .AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.ConsecutiveKillCount, this.fcC), t
                .AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.RoleLevel, this
                .vy0) } OnRemoveEventListener() { EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .KurotatoOnStepChanged, this.mcC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .KurotatoOnPropertyUpdate, this.py0), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.KurotatoBossTrackedMarkerUpdate, this.OnKurotatoBossTrackedMarkerUpdate),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .KurotatoTreasureBoxTrackedMarkerUpdate, this.OnKurotatoTreasureBoxTrackedMarkerUpdate),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnPlayerDie, this
            .wtv) } Oht() { var t = (0, puerts_1.$ref)(void 0),
                e = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance();
            e?.IsValid() && (e.GetScreenEffectFightRoot(t), this.Uht = (0, puerts_1.$unref)(t), this.Uht
                ?.K2_AttachRootComponentTo(this.View.GetContentPanel()), ModelManager_1.ModelManager
                .ScreenEffectModel.SetFightRootInited(!0)) } async CreateKurotatoChildPanel(t, e, i, a = !
        0) { var r = new i; return a ? await r.CreateThenShowByResourceIdAsync(t, e) : await r
                .CreateByResourceIdAsync(t, e), this.KurotatoChildPanelMap.set(i, r), this.PanelResIdMap
                .set(t, r), r } async KUd() { var t = new KurotatoResidentWaveTipsPanel_1
                .KurotatoResidentWaveTipsPanel;
            await t.CreateByResourceIdAsync("UiItem_KurotatoWave", this.View.GetContentPanel()), this
                .ResidentWaveTips = t, this.PanelResIdMap.set("UiItem_KurotatoWave",
        t) } async gRd() { var t = new KurotatoCountDownTipsPanel_1.KurotatoCountDownTipsPanel;
            await t.CreateByResourceIdAsync("UiItem_KurotatoCountdown", this.View
            .GetContentPanel()), this.CountDownTips = t, this.PanelResIdMap.set(
                    "UiItem_KurotatoCountdown", t) } async vRd() { this.$Nd = await this
                    .CreateKurotatoChildPanel("DynRolePos", UiLayer_1.UiLayer.GetBattleViewUnit(1),
                        SurvivorsRoguePlayerTrackerMarker_1.SurvivorsRoguePlayerTrackerMarker, !1
                        ) } async dUp() { this.MainPanel = await this.CreateKurotatoChildPanel(
                    "DynKurotatoInfo", this.View.GetContentPanel(), KurotatoMainPanel_1
                    .KurotatoMainPanel) } async QJp() { var t = new KurotatoAttrChangePanel_1
                    .KurotatoAttrChangePanel;
                await t.CreateByResourceIdAsync("UiItem_KurotatoAttriChange", this.View
                        .GetContentPanel()), this.AttrChangePanel = t, this.PanelResIdMap
                    .set("UiItem_KurotatoAttriChange", t) } async mRd() { var t =
                    new KurotatoWaveTipsPanel_1.KurotatoWaveTipsPanel;
                await t.CreateByResourceIdAsync("UiItem_KurotatoWaveTips", this.View
                        .GetContentPanel()), t.SetFinishCb(this.hhv), this
                    .WaveTipsPanel = t, this.PanelResIdMap.set(
                        "UiItem_KurotatoWaveTips", t) } async _ov() { var t =
                        new KurotatoBossSpawnTipsPanel_1.KurotatoBossSpawnTipsPanel;
                    await t.CreateByResourceIdAsync("UiItem_KurotatoEnemy", this.View
                            .GetContentPanel()), this.BossSpawnTipsPanel = t, this
                        .PanelResIdMap.set("UiItem_KurotatoEnemy",
                        t) } UpdateTipsByState(t) { Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("Kurotato", 86, "UpdateWaveTipsByState", ["CurStep", this
                            .dcC
                        ], ["TargetStep", t]), this.dcC = t; var e = ModelManager_1
                        .ModelManager.KurotatoModel; switch (t) {
                        case 0:
                            e.GetIsStepStart() && (this.CountDownTips.InitCountDown(e
                                    .GetWaveDuration()), this.ResidentWaveTips
                                .ShowTips(), this.CountDownTips.ShowTips(), this
                                .MainPanel.RefreshExp()); break;
                        case 1:
                        case 2:
                        case 3:
                        case 4:
                            break;
                        case 6:
                            e.GetIsStepStart() && (this.CountDownTips.HideTips(), this
                                .WaveTipsPanel.PlaySuccess("Kurotato_LevelSucceed"),
                                this.dhv()) } } dhv() { this.uhv(), this.ahv =
                        TimerSystem_1.TimerSystem.Delay(() => { this.lhv() },
                            STEP_ADVANCE_FALLBACK_MS) } lhv() { 6 === ModelManager_1
                        .ModelManager.KurotatoModel.GetStep() && (this.uhv(),
                            ControllerHolder_1.ControllerHolder.KurotatoController
                            .RequestKurotatoStepAdvance()) } uhv() { this.ahv && (this
                        .ahv.Remove(), this.ahv = void 0) } async cUp(t) { var e =
                        new KurotatoBossTrackedMarker_1.KurotatoBossTrackedMarker(
                        t);
                    this.uUp.set(t, e), await e.CreateByPoolResourceIdAsync(
                            "UiItem_KurotatoMonsterPos", UiLayer_1.UiLayer
                            .GetBattleViewUnit(1)), this.uUp.has(t) ? await e
                        .ShowAsync() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                            "Kurotato", 86, "创建BOSS追踪图标过程中实体就已经销毁, 停止创建图标", [
                                "EntityId", t
                            ]), e.Destroy()) } mUp() { if (0 !== this.uUp
                        .size) { Log_1.Log.CheckWarn() && Log_1.Log.Warn("Kurotato",
                            86, "结束战斗阶段时有BOSS追踪图标残留, 强制清除"); for (const t of this
                                .uUp.values()) t.Recycle();
                        this.uUp.clear() } } async _hv(t) { var e =
                        new KurotatoTreasureBoxTrackedMarker_1
                        .KurotatoTreasureBoxTrackedMarker(t);
                    this.shv.set(t, e), await e.CreateByPoolResourceIdAsync(
                            "UiItem_KurotatoChestPos", UiLayer_1.UiLayer
                            .GetBattleViewUnit(1)), this.shv.has(t) ? await e
                        .ShowAsync() : (Log_1.Log.CheckDebug() && Log_1.Log
                            .Debug("Kurotato", 86, "创建宝箱追踪图标过程中实体就已经销毁, 停止创建图标",
                                ["EntityId", t]), e.Destroy()) } chv() { if (
                        0 !== this.shv.size) { Log_1.Log.CheckWarn() && Log_1
                            .Log.Warn("Kurotato", 86,
                            "结束战斗阶段时有宝箱追踪图标残留, 强制清除"); for (const t of this.shv
                                .values()) t.Recycle();
                        this.shv.clear() } } } exports.KurotatoMainViewProxy = KurotatoMainViewProxy;
//# sourceMappingURL=KurotatoMainViewProxy.js.map
