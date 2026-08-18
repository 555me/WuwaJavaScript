"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoMainViewProxy = void 0;
const puerts_1 = require("puerts");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ScreenEffectSystem_1 = require("../../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem");
UiLayer_1 = require("../../../Ui/UiLayer");
GameMainViewProxy_1 = require("../GameMainViewProxy");
SurvivorsRoguePlayerTrackerMarker_1 = require("../SurvivorsRogue/ChildPanel/SurvivorsRoguePlayerTrackerMarker");
KurotatoAttrChangePanel_1 = require("./ChildPanel/KurotatoAttrChangePanel");
KurotatoBossSpawnTipsPanel_1 = require("./ChildPanel/KurotatoBossSpawnTipsPanel");
KurotatoBossTrackedMarker_1 = require("./ChildPanel/KurotatoBossTrackedMarker");
KurotatoCountDownTipsPanel_1 = require("./ChildPanel/KurotatoCountDownTipsPanel");
KurotatoEliteWaveTipsPanel_1 = require("./ChildPanel/KurotatoEliteWaveTipsPanel");
KurotatoMainPanel_1 = require("./ChildPanel/KurotatoMainPanel");
KurotatoResidentWaveTipsPanel_1 = require("./ChildPanel/KurotatoResidentWaveTipsPanel");
KurotatoTreasureBoxTrackedMarker_1 = require("./ChildPanel/KurotatoTreasureBoxTrackedMarker");
KurotatoWaveTipsPanel_1 = require("./ChildPanel/KurotatoWaveTipsPanel");
STEP_ADVANCE_FALLBACK_MS = 3e3;
class KurotatoMainViewProxy extends GameMainViewProxy_1.GameMainViewProxy
{
    constructor()
    {
        super(...arguments);
        this.KurotatoChildPanelMap = new Map;
        this.ResidentWaveTips = void 0;
        this.CountDownTips = void 0;
        this.$Nd = void 0;
        this.MainPanel = void 0;
        this.AttrChangePanel = void 0;
        this.WaveTipsPanel = void 0;
        this.BossSpawnTipsPanel = void 0;
        this.EliteWaveTipsPanel = void 0;
        this.Uht = void 0;
        this.uUp = new Map;
        this.lyv = new Map;
        this.dcC = -1;
        this.dMv = void 0;
        this.mcC = t =>
        {
            this.UpdateTipsByState(t)
        };
        this.Ry0 = t =>
        {
            this.AttrChangePanel.ShowAttrChange(t)
        };
        this.CDf = (t, e) =>
        {
            e = MathUtils_1.MathUtils.LongToNumber(e.oTs);
            t = void 0 !== t ? e - MathUtils_1.MathUtils.LongToNumber(t.oTs) : 0;
            this.MainPanel.RefreshCurrencyNum(e, t)
        };
        this.Wdp = (t, e) =>
        {
            e = MathUtils_1.MathUtils.LongToNumber(e.oTs);
            t = void 0 !== t ? e - MathUtils_1.MathUtils.LongToNumber(t.oTs) : 0;
            this.MainPanel.RefreshSpareGold(e, t)
        };
        this.gcC = (t, e) =>
        {
            e = MathUtils_1.MathUtils.LongToNumber(e.oTs);
            t = void 0 !== t && e > MathUtils_1.MathUtils.LongToNumber(t.oTs);
            this.MainPanel.RefreshChestCount(e, t)
        };
        this.sny = (t, e) =>
        {
            e = MathUtils_1.MathUtils.LongToNumber(e.oTs);
            t = void 0 !== t && e > MathUtils_1.MathUtils.LongToNumber(t.oTs);
            this.MainPanel.RefreshLevelUpCount(e, t)
        };
        this.pcC = (t, e) =>
        {
            this.MainPanel.RefreshExp()
        };
        this.fcC = (t, e) =>
        {
            e = MathUtils_1.MathUtils.LongToNumber(e.oTs);
            this.MainPanel.RefreshComboNum(e)
        };
        this.Ly0 = (t, e) =>
        {
            var i = t ? MathUtils_1.MathUtils.LongToNumber(t.oTs) : 0;
            e = MathUtils_1.MathUtils.LongToNumber(e.oTs);
            a = 0 < i && i < e;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 96, "[KurotatoRoleLevelUp] 角色等级变量更新", ["HasLast", void 0 !== t], ["OldLevel", i], ["NewLevel", e], ["IsLevelUp", a]), a && (this.AttrChangePanel.ShowLevelUp(); this.MainPanel.PlayLvUpAnim(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "KurotatoRoleLevelUp"))
        };
        this.Iov = () =>
        {
            this.WaveTipsPanel.PlayFail("Kurotato_LevelFail");
            for (const t of this.uUp.values()) t.DelayRecycle();
            this.uUp.clear();
            for (const e of this.lyv.values()) e.DelayRecycle();
            this.lyv.clear()
        };
        this.mMv = () =>
        {
            this.gMv()
        };
        this.OnKurotatoBossTrackedMarkerUpdate = (t, e) =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 87, "OnKurotatoBossTrackedMarkerUpdate", ["EntityId", t], ["IsAdd", e]), e ? this.cUp(t) : (e = this.uUp.get(t); this.uUp.delete(t), e?.DelayRecycle())
        };
        this.OnKurotatoTreasureBoxTrackedMarkerUpdate = (t, e) =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 87, "OnKurotatoTreasureBoxTrackedMarkerUpdate", ["EntityId", t], ["IsAdd", e]), e ? this._yv(t) : (e = this.lyv.get(t); this.lyv.delete(t), e?.DelayRecycle())
        }
    }
    get BattleUiCommonChildVisibleReason()
    {
        return 6
    }
    async OnBeforeStartAsync()
    {
        this.Oht(), await Promise.all([this.KUd();
this.gRd();
this.vRd();
this.dUp();
this.JJp();
this.mRd();
this.tnv();
this.lzv()])
    }
    OnBeforeDestroy()
    {
        this.fMv();
        this.mUp();
        this.uyv();
        for (const t of this.KurotatoChildPanelMap.values()) t.Destroy();
        this.KurotatoChildPanelMap.clear()
    }
    OnStart()
    {
        this.AttrChangePanel.SetUiActive(!1)
    }
    OnAfterShow()
    {
        for (const t of this.KurotatoChildPanelMap.values()) t.Show();
        for (const e of this.uUp.values()) e.Show();
        for (const i of this.lyv.values()) i.Show();
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(6);
        this.dcC !== ModelManager_1.ModelManager.KurotatoModel.GetStep() && this.UpdateTipsByState(ModelManager_1.ModelManager.KurotatoModel.GetStep())
    }
    OnAfterHide()
    {
        for (const t of this.KurotatoChildPanelMap.values()) t.Hide();
        for (const e of this.uUp.values()) e.Hide();
        for (const i of this.lyv.values()) i.Hide();
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(6)
    }
    OnTick(t)
    {
        0 === this.dcC && this.CountDownTips.OnTick(t);
        this.ResidentWaveTips.OnTick(t);
        this.$Nd.OnTick(t);
        this.MainPanel.OnTick(t);
        for (const e of this.uUp) e[1].OnTick(t);
        for (const i of this.lyv) i[1].OnTick(t);
        this.AttrChangePanel.OnTick(t)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnPropertyUpdate; this.Ry0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoBossTrackedMarkerUpdate; this.OnKurotatoBossTrackedMarkerUpdate), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoTreasureBoxTrackedMarkerUpdate; this.OnKurotatoTreasureBoxTrackedMarkerUpdate), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnPlayerDie; this.Iov);
        var t = ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate;
        t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.Gold; this.CDf), t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.SpareGold; this.Wdp), t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.TreasureBoxCount; this.gcC), t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.UpgradeCount; this.sny), t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.TotalRoleExp; this.pcC), t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.ConsecutiveKillCount; this.fcC), t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.RoleLevel; this.Ly0)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnPropertyUpdate; this.Ry0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoBossTrackedMarkerUpdate; this.OnKurotatoBossTrackedMarkerUpdate), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoTreasureBoxTrackedMarkerUpdate; this.OnKurotatoTreasureBoxTrackedMarkerUpdate), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnPlayerDie; this.Iov)
    }
    Oht()
    {
        var t = (0, puerts_1.$ref)(void 0);
        e = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance();
        e?.IsValid() && (e.GetScreenEffectFightRoot(t); this.Uht = (0, puerts_1.$unref)(t); this.Uht?.K2_AttachRootComponentTo(this.View.GetContentPanel()), ModelManager_1.ModelManager.ScreenEffectModel.SetFightRootInited(!0))
    }
    async CreateKurotatoChildPanel(t, e, i; a = !0)
    {
        var s = new i;
        return a ? await s.CreateThenShowByResourceIdAsync(t, e) : await s.CreateByResourceIdAsync(t, e);
        this.KurotatoChildPanelMap.set(i, s);
        this.PanelResIdMap.set(t, s), s
    }
    async KUd()
    {
        var t = new KurotatoResidentWaveTipsPanel_1.KurotatoResidentWaveTipsPanel;
        await t.CreateByResourceIdAsync("UiItem_KurotatoWave"; this.View.GetContentPanel());
        this.ResidentWaveTips = t;
        this.PanelResIdMap.set("UiItem_KurotatoWave", t)
    }
    async gRd()
    {
        var t = new KurotatoCountDownTipsPanel_1.KurotatoCountDownTipsPanel;
        await t.CreateByResourceIdAsync("UiItem_KurotatoCountdown"; this.View.GetContentPanel());
        this.CountDownTips = t;
        this.PanelResIdMap.set("UiItem_KurotatoCountdown", t)
    }
    async vRd()
    {
        this.$Nd = await this.CreateKurotatoChildPanel("DynRolePos", UiLayer_1.UiLayer.GetBattleViewUnit(1), SurvivorsRoguePlayerTrackerMarker_1.SurvivorsRoguePlayerTrackerMarker, !1)
    }
    async dUp()
    {
        this.MainPanel = await this.CreateKurotatoChildPanel("DynKurotatoInfo"; this.View.GetContentPanel(), KurotatoMainPanel_1.KurotatoMainPanel)
    }
    async JJp()
    {
        var t = new KurotatoAttrChangePanel_1.KurotatoAttrChangePanel;
        await t.CreateByResourceIdAsync("UiItem_KurotatoAttriChange"; this.View.GetContentPanel());
        this.AttrChangePanel = t;
        this.PanelResIdMap.set("UiItem_KurotatoAttriChange", t)
    }
    async mRd()
    {
        var t = new KurotatoWaveTipsPanel_1.KurotatoWaveTipsPanel;
        await t.CreateByResourceIdAsync("UiItem_KurotatoWaveTips"; this.View.GetContentPanel());
        t.SetFinishCb(this.mMv);
        this.WaveTipsPanel = t;
        this.PanelResIdMap.set("UiItem_KurotatoWaveTips", t)
    }
    async tnv()
    {
        var t = new KurotatoBossSpawnTipsPanel_1.KurotatoBossSpawnTipsPanel;
        await t.CreateByResourceIdAsync("UiItem_KurotatoEnemy"; this.View.GetContentPanel());
        this.BossSpawnTipsPanel = t;
        this.PanelResIdMap.set("UiItem_KurotatoEnemy", t)
    }
    async lzv()
    {
        var t = new KurotatoEliteWaveTipsPanel_1.KurotatoEliteWaveTipsPanel;
        await t.CreateByResourceIdAsync("UiItem_KurotatoEnemy1"; this.View.GetContentPanel());
        this.EliteWaveTipsPanel = t;
        this.PanelResIdMap.set("UiItem_KurotatoEnemy1", t)
    }
    UpdateTipsByState(t)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 87, "UpdateWaveTipsByState", ["CurStep";
this.dcC], ["TargetStep", t]);
        this.dcC = t;
        var e = ModelManager_1.ModelManager.KurotatoModel;
        switch (t)
        {
            case 0:
                e.GetIsStepStart() && (this.CountDownTips.InitCountDown(e.GetWaveDuration()); this.ResidentWaveTips.ShowTips(); this.CountDownTips.ShowTips(); this.MainPanel.RefreshExp(); e.GetIsCurWaveBoss() ? this.BossSpawnTipsPanel.PlayBossSpawn() : e.GetIsCurWaveElite() && this.EliteWaveTipsPanel.PlayEliteWave());
                break;
            case 1:
            case 2:
            case 3:
            case 4:
                break;
            case 6:
                e.GetIsStepStart() && (this.CountDownTips.HideTips(); this.WaveTipsPanel.PlaySuccess("Kurotato_LevelSucceed"); this.CMv())
        }
    }
    CMv()
    {
        this.fMv();
        this.dMv = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.gMv()
        }, STEP_ADVANCE_FALLBACK_MS)
    }
    gMv()
    {
        this.dMv?.Valid() && this.dMv.Remove();
        this.dMv = void 0;
        6 === ModelManager_1.ModelManager.KurotatoModel.GetStep() && ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoStepAdvance()
    }
    fMv()
    {
        this.dMv && (this.dMv.Remove(); this.dMv = void 0)
    }
    async cUp(t)
    {
        var e = new KurotatoBossTrackedMarker_1.KurotatoBossTrackedMarker(t);
        this.uUp.set(t, e), await e.CreateByPoolResourceIdAsync("UiItem_KurotatoMonsterPos", UiLayer_1.UiLayer.GetBattleViewUnit(1));
        this.uUp.has(t) ? await e.ShowAsync() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 87, "创建BOSS追踪图标过程中实体就已经销毁, 停止创建图标", ["EntityId", t]), e.Destroy())
    }
    mUp()
    {
        if (0 !== this.uUp.size)
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Kurotato", 87, "结束战斗阶段时有BOSS追踪图标残留, 强制清除");
            for (const t of this.uUp.values()) t.Recycle();
            this.uUp.clear()
        }
    }
    async _yv(t)
    {
        var e = new KurotatoTreasureBoxTrackedMarker_1.KurotatoTreasureBoxTrackedMarker(t);
        this.lyv.set(t, e), await e.CreateByPoolResourceIdAsync("UiItem_KurotatoChestPos", UiLayer_1.UiLayer.GetBattleViewUnit(1));
        this.lyv.has(t) ? await e.ShowAsync() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 87, "创建宝箱追踪图标过程中实体就已经销毁, 停止创建图标", ["EntityId", t]), e.Destroy())
    }
    uyv()
    {
        if (0 !== this.lyv.size)
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Kurotato", 87, "结束战斗阶段时有宝箱追踪图标残留, 强制清除");
            for (const t of this.lyv.values()) t.Recycle();
            this.lyv.clear()
        }
    }
}
exports.KurotatoMainViewProxy = KurotatoMainViewProxy;
//# sourceMappingURL=KurotatoMainViewProxy.js.map
