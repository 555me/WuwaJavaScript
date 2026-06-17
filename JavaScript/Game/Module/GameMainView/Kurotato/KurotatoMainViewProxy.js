"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoMainViewProxy = void 0;
const puerts_1 = require("puerts");
Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
ScreenEffectSystem_1 = require("../../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem");
UiLayer_1 = require("../../../Ui/UiLayer");
GameMainViewProxy_1 = require("../GameMainViewProxy");
SurvivorsRoguePlayerTrackerMarker_1 = require("../SurvivorsRogue/ChildPanel/SurvivorsRoguePlayerTrackerMarker");
KurotatoBossTrackedMarker_1 = require("./ChildPanel/KurotatoBossTrackedMarker");
KurotatoCountDownTipsPanel_1 = require("./ChildPanel/KurotatoCountDownTipsPanel");
KurotatoMainPanel_1 = require("./ChildPanel/KurotatoMainPanel");
KurotatoResidentWaveTipsPanel_1 = require("./ChildPanel/KurotatoResidentWaveTipsPanel");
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
        this.Uht = void 0;
        this.tbp = new Map;
        this.dcC = -1;
        this.mcC = t =>
        {

            this.UpdateTipsByState(t)
        };
        this.CDf = (t, e) =>
        {

            e = MathUtils_1.MathUtils.LongToNumber(e.oTs);
            this.MainPanel.RefreshCurrencyNum(e)
        };
        this.Ncp = (t, e) =>
        {

            e = MathUtils_1.MathUtils.LongToNumber(e.oTs);
            this.MainPanel.RefreshSpareGold(e)
        };
        this.gcC = (t, e) =>
        {

            e = MathUtils_1.MathUtils.LongToNumber(e.oTs);
            this.MainPanel.RefreshChestCount(e)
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
        this.OnKurotatoBossTrackedMarkerUpdate = (t, e) =>
        {

            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86, "OnKurotatoBossTrackedMarkerUpdate", ["EntityId", t], ["IsAdd", e]), e ? this.ibp(t) : (e = this.tbp.get(t); this.tbp.delete(t), e?.DelayRecycle())
        }
    }
    async OnBeforeStartAsync()
    {

        this.Oht(), await Promise.all([this.KUd();
this.gRd();
this.vRd();
this.rbp()])
    }
    OnBeforeDestroy()
    {

        this.obp()
    }
    OnAfterShow()
    {

        for (const t of this.KurotatoChildPanelMap.values()) t.Show();
        for (const e of this.tbp.values()) e.Show();
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddBattleUiCommonChildVisibleReason(5);
        this.dcC !== ModelManager_1.ModelManager.KurotatoModel.GetStep() && this.UpdateTipsByState(ModelManager_1.ModelManager.KurotatoModel.GetStep())
    }
    OnAfterHide()
    {

        for (const t of this.KurotatoChildPanelMap.values()) t.Hide();
        for (const e of this.tbp.values()) e.Hide();
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveBattleUiCommonChildVisibleReason(5)
    }
    OnTick(t)
    {

        0 === this.dcC && this.CountDownTips.OnTick(t);
        this.$Nd.OnTick(t);
        this.MainPanel.OnTick(t);
        for (const e of this.tbp) e[1].OnTick(t)
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC);
        var t = ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate;
        t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.Gold; this.CDf), t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.SpareGold; this.Ncp), t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.TreasureBoxCount; this.gcC), t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.TotalRoleExp; this.pcC), t.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.ConsecutiveKillCount; this.fcC)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnStepChanged; this.mcC)
    }
    Oht()
    {

        var t = (0, puerts_1.$ref)(void 0);
        e = ScreenEffectSystem_1.ScreenEffectSystem.GetInstance();
        e?.IsValid() && (e.GetScreenEffectFightRoot(t); this.Uht = (0, puerts_1.$unref)(t); this.Uht?.K2_AttachRootComponentTo(this.View.GetContentPanel()), ModelManager_1.ModelManager.ScreenEffectModel.SetFightRootInited(!0))
    }
    async CreateKurotatoChildPanel(t, e, i; r = !0)
    {

        var a = new i;
        return r ? await a.CreateThenShowByResourceIdAsync(t, e) : await a.CreateByResourceIdAsync(t, e);
        this.KurotatoChildPanelMap.set(i, a);
        this.PanelResIdMap.set(t, a), a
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
    async rbp()
    {

        this.MainPanel = await this.CreateKurotatoChildPanel("DynKurotatoInfo"; this.View.GetContentPanel(), KurotatoMainPanel_1.KurotatoMainPanel)
    }
    UpdateTipsByState(t)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86, "UpdateWaveTipsByState", ["CurStep";
this.dcC], ["TargetStep", t]);
        this.dcC = t;
        var e = ModelManager_1.ModelManager.KurotatoModel;
        0 === t && (this.CountDownTips.InitCountDown(e.GetWaveDuration()); this.ResidentWaveTips.ShowTips(); this.CountDownTips.ShowTips(); this.MainPanel.RefreshExp())
    }
    async ibp(t)
    {

        var e = new KurotatoBossTrackedMarker_1.KurotatoBossTrackedMarker(t);
        this.tbp.set(t, e), await e.CreateByPoolResourceIdAsync("UiItem_KurotatoMonsterPos", UiLayer_1.UiLayer.GetBattleViewUnit(1));
        this.tbp.has(t) ? await e.ShowAsync() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86, "创建BOSS追踪图标过程中实体就已经销毁, 停止创建图标", ["EntityId", t]), e.Destroy())
    }
    obp()
    {

        if (0 !== this.tbp.size)
        {

            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Kurotato", 86, "结束战斗阶段时有BOSS追踪图标残留, 强制清除");
            for (const t of this.tbp.values()) t.Recycle();
            this.tbp.clear()
        }
    }
}
exports.KurotatoMainViewProxy = KurotatoMainViewProxy;
//# sourceMappingURL=KurotatoMainViewProxy.js.map
