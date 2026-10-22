"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlMainBattlePanel = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
DangoBrawlDefine_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlInterface");
DangoAttributeComponent_1 = require("../../Activity/ActivityContent/DangoBrawl/Entity/Component/DangoAttributeComponent");
DangoBrawlUtil_1 = require("../../Activity/ActivityContent/DangoBrawl/Util/DangoBrawlUtil");
DangoBrawlEventInfoPanel_1 = require("../../Activity/ActivityContent/DangoBrawl/Views/ItemTips/DangoBrawlEventInfoPanel");
DangoBrawlItemTipsBase_1 = require("../../Activity/ActivityContent/DangoBrawl/Views/ItemTips/DangoBrawlItemTipsBase");
DangoBrawlPauseView_1 = require("../../Activity/ActivityContent/DangoBrawl/Views/Pause/DangoBrawlPauseView");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
BattleChildViewPanel_1 = require("../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
LguiUtil_1 = require("../../Util/LguiUtil");
DangoBrawlBattleBackpackPanel_1 = require("./Item/DangoBrawlBattleBackpackPanel");
DangoBrawlBattleBuffListItem_1 = require("./Item/DangoBrawlBattleBuffListItem");
DangoBrawlBattleLogPanel_1 = require("./Item/DangoBrawlBattleLogPanel");
DangoBrawlHpBarItem_1 = require("./Item/DangoBrawlHpBarItem");
DangoBrawlPlayRateButton_1 = require("./Item/DangoBrawlPlayRateButton");
class DangoBrawlMainBattlePanel extends BattleChildViewPanel_1.BattleChildViewPanel
{
    constructor()
    {
        super(...arguments);
        this.uSM = void 0;
        this.cSM = void 0;
        this.dSM = void 0;
        this.mSM = void 0;
        this.gSM = void 0;
        this.fSM = void 0;
        this.X8u = void 0;
        this.SbM = void 0;
        this.MbM = void 0;
        this.SPe = void 0;
        this.CSM = void 0;
        this.pSM = void 0;
        this.vSM = void 0;
        this.ySM = void 0;
        this.SSM = void 0;
        this.MSM = void 0;
        this.ESM = !1;
        this.ISM = void 0;
        this.TSM = !1;
        this.lTM = !1;
        this._TM = !1;
        this.MtM = !1;
        this.K3M = !1;
        this.J2i = () =>
        {
            ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.GetBattleFsm()?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.RoundSettle ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlGeneral_1028") : UiManager_1.UiManager.OpenView("DangoBrawlPauseView", DangoBrawlPauseView_1.EDangoBrawlPauseViewFrom.BattlePanel)
        };
        this.RSM = () =>
        {};
        this.wSM = () =>
        {};
        this.LSM = () =>
        {};
        this.PSM = () =>
        {};
        this.bSM = t =>
        {
            ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.SetIsPause(1 === t)
        };
        this.DSM = () =>
        {
            var t;
            e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
            return void 0 !== e && (t = e.GetBattleFsm()?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState; e = e.BattleReportPlayer?.IsFightOver() ?? !1, t) && !e
        };
        this.ASM = t =>
        {
            this.mSM?.SetActiveByToggle(1 === t)
        };
        this.USM = () =>
        {
            this.Ckm()
        };
        this.BSM = (t, e) =>
        {
            this.fSM?.ClearItemSelected();
            this.xSM(t, e)
        };
        this.kSM = (t, e) =>
        {
            this.gSM?.ClearItemSelected();
            this.xSM(t, e)
        };
        this.GSM = (t, e) =>
        {
            t && this.uSM?.RefreshBind(), e && this.cSM?.RefreshBind()
        };
        this.OSM = () =>
        {
            this.GetItem(19)?.SetUIActive(!0);
            this.uSM?.OnBeginFatigue();
            this.cSM?.OnBeginFatigue();
            this.SPe.PlayLevelSequenceByName("TiredTips")
        };
        this.qSM = (t, e) =>
        {
            this.mSM?.RefreshOnEmit(t, e)
        };
        this.FSM = () =>
        {
            var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1);
            void 0 !== t && void 0 === this.MSM && (this.MSM = t.RegisterFightingTickCallback(this.NSM, DangoBrawlMainBattlePanel.MW))
        };
        this.NSM = t =>
        {
            var e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.FightingClock;
            void 0 !== e && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.BattleReportPlayer?.IsFightOver() ? this.VSM() : (e = e.Elapsed; e = Math.floor(e / CommonDefine_1.MILLIONSECOND_PER_SECOND).toString().padStart(2, "0"); this.GetText(2)?.SetText(e)))
        };
        this.HSM = t =>
        {
            this.jSM(t)?.Refresh(t)
        };
        this.$SM = (t, e) =>
        {
            var i, a;
            0 === t.SourceItemUid ? 6 !== t.Source && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnDamageUiText] UI飘字缺少来源道具 UID(SourceItemUid=0)，无法定位 UIItem", ["source", t.Source], ["uiDamageConfigId", e], ["targetFighterUid", t.TargetFighterUid]) : void 0 !== (i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()) && (i = i.GetIsSelfByFighterUid(t.SourceFighterUid); a = 4 === t.Source || 7 === t.Source || 5 === t.Source || 6 === t.Source, (i ? this.gSM : this.fSM)?.ShowItemDamageText(t.SourceItemUid, e, i, t.Value, t.IsCrit, a))
        };
        this.WSM = (t, e) =>
        {
            var i;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnItemCdUpdate]", ["itemUid", t], ["nextReadyMs", e]), DangoBrawlUtil_1.DangoBrawlUtil.IsBagItemByUid(t) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnItemCdUpdate] itemUid 为 Bag UID，跳过 CD 更新", ["itemUid", t]) : this.ESM ? (this.ISM ??= new Map; this.ISM.set(t, e)) : (i = this.gSM?.OnItemCdUpdate(t, e) ?? !1; e = this.fSM?.OnItemCdUpdate(t, e) ?? !1, i || e || Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnItemCdUpdate] 未找到对应道具 UID", ["itemUid", t]))
        };
        this.KSM = (t, e) =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnWeaponStop]", ["itemUid", t], ["stopMs", e]);
            var i = this.gSM?.OnWeaponStop(t, e) ?? !1;
            e = this.fSM?.OnWeaponStop(t, e) ?? !1;
            i || e || Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnWeaponStop] 未找到对应道具 UID", ["itemUid", t])
        };
        this.QSM = t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnItemUIEffectShow]", ["itemUid", t.ItemUId], ["configId", DangoBrawlUtil_1.DangoBrawlUtil.GetConfigIdByItemUid(t.ItemUId)], ["isTriggerLimit", t.IsTriggerLimit]);
            var e = this.gSM?.OnItemEffectShow(t) ?? !1;
            i = this.fSM?.OnItemEffectShow(t) ?? !1;
            e || i || Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnItemUIEffectShow] 未找到对应道具 UID", ["itemUid", t.ItemUId])
        };
        this.XSM = (t, e) =>
        {
            this.YSM(0, t, e)
        };
        this.zSM = (t, e) =>
        {
            this.YSM(1, t, e)
        };
        this.uTM = t =>
        {
            t || this.cTM();
            this.dTM(!t)
        };
        this.mTM = () =>
        {
            this.dTM(!1)
        };
        this.gTM = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlRoundSettleRecover)
        };
        this.fTM = () =>
        {
            this.lTM ? this.CTM() : this.pTM()
        };
        this.vTM = () =>
        {
            this.lTM || this.MtM ? this.pTM() : this.DtM()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIButtonComponent], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIText], [15, UE.UIExtendToggle], [16, UE.UIItem], [17, UE.UIExtendToggle], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIButtonComponent], [21, UE.UIItem], [22, UE.UIButtonComponent], [23, UE.UIItem], [24, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.J2i], [4;
this.RSM], [5;
this.wSM], [10;
this.LSM], [11;
this.PSM], [17;
this.ASM], [20;
this.USM], [22;
this.gTM]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.uSM = new DangoBrawlHpBarItem_1.DangoBrawlHpBarItem(!0);
        this.cSM = new DangoBrawlHpBarItem_1.DangoBrawlHpBarItem(!1);
        this.dSM = new DangoBrawlPlayRateButton_1.DangoBrawlPlayRateButton;
        this.mSM = new DangoBrawlBattleLogPanel_1.DangoBrawlBattleLogPanel;
        this.gSM = new DangoBrawlBattleBackpackPanel_1.DangoBrawlBattleBackpackPanel;
        this.fSM = new DangoBrawlBattleBackpackPanel_1.DangoBrawlBattleBackpackPanel;
        this.X8u = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u.SetMaskAttach(this.GetButton(20));
        this.GetButton(20)?.RootUIComp?.SetUIActive(!1);
        this.gSM.OnItemClick = this.BSM;
        this.fSM.OnItemClick = this.kSM;
        this.CSM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(1);
        this.pSM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(2);
        this.vSM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(1);
        this.ySM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(2);
        this.SSM = new DangoBrawlEventInfoPanel_1.DangoBrawlEventInfoPanel;
        this.SbM = new ButtonItem_1.ButtonItem;
        this.MbM = new ButtonItem_1.ButtonItem, await Promise.all([this.uSM.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
this.cSM.CreateThenShowByActorAsync(this.GetItem(9).GetOwner());
this.dSM.CreateThenShowByActorAsync(this.GetItem(16).GetOwner());
this.mSM.CreateByActorAsync(this.GetItem(18).GetOwner());
this.gSM.CreateThenShowByActorAsync(this.GetItem(7).GetOwner());
this.fSM.CreateThenShowByActorAsync(this.GetItem(13).GetOwner());
this.X8u.CreateThenShowByActorAsync(this.GetItem(21).GetOwner());
this.CSM.CreateThenShowByActorAsync(this.GetButton(4).GetOwner());
this.pSM.CreateThenShowByActorAsync(this.GetButton(5).GetOwner());
this.vSM.CreateThenShowByActorAsync(this.GetButton(10).GetOwner());
this.ySM.CreateThenShowByActorAsync(this.GetButton(11).GetOwner());
this.SSM.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
this.SbM.CreateThenShowByActorAsync(this.GetItem(23).GetOwner());
this.MbM.CreateThenShowByActorAsync(this.GetItem(24).GetOwner())]);
        this.SbM.SetFunction(() =>
        {
            this.fTM()
        });
        this.MbM.SetFunction(() =>
        {
            this.vTM()
        });
        this.MbM.SetLocalTextNew(DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleFinalExit);
        this.mSM.SetUiActive(!1);
        this.X8u.SetTipsVisible(!1);
        this.SSM.SetUiActive(!1);
        this.JSM();
        this.dTM(!1);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var t = this.GetExtendToggle(15);
        void 0 !== t && (t.OnStateChange.Add(this.bSM), t.CanExecuteChange.Bind(this.DSM))
    }
    OnBeforeDestroy()
    {
        void 0 !== this.SPe && (this.SPe = void 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("DangoBrawl", 78, "[DangoBrawlMainBattlePanel] OnBeforeDestroy");
        var t = this.GetExtendToggle(15);
        void 0 !== t && (t.OnStateChange.Remove(this.bSM), t.CanExecuteChange.Unbind()), void 0 !== this.MSM && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.UnregisterFightingTickCallback(this.MSM); this.MSM = void 0)
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.SetIsPause(!1);
        this.GetExtendToggle(15)?.SetToggleState(0, !1)
    }
    OnShowBattleChildViewPanel(t)
    {
        this.RefreshInfoOnShow();
        this.FSM();
        this.GetItem(19)?.SetUIActive(!1);
        this.dTM(!1)
    }
    OnHideBattleChildViewPanel()
    {
        this.ZSM();
        this.Ckm();
        this.eMM();
        this.dTM(!1), ModelManager_1.ModelManager.DangoBrawlModel.ResetPlayRate(), void 0 !== this.MSM && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.UnregisterFightingTickCallback(this.MSM); this.MSM = void 0)
    }
    AddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlEntityCreate; this.GSM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFightingTimerInit; this.FSM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFatigueFirstTriggered; this.OSM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBattleLogChanged; this.qSM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBattleBuffVisualCue; this.HSM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDamageUiText; this.$SM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate; this.WSM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow; this.QSM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlWeaponStop; this.KSM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundSettleStateChanged; this.uTM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundSettleClosed; this.mTM)
    }
    RemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlEntityCreate; this.GSM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFightingTimerInit; this.FSM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFatigueFirstTriggered; this.OSM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBattleLogChanged; this.qSM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBattleBuffVisualCue; this.HSM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDamageUiText; this.$SM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate; this.WSM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow; this.QSM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlWeaponStop; this.KSM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundSettleStateChanged; this.uTM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundSettleClosed; this.mTM)
    }
    RefreshInfoOnShow()
    {
        this.Ckm();
        var t, e;
        i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1);
        void 0 !== i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "DangoBrawlGeneral_1008", i.Round); this.uSM?.RefreshBind(); this.cSM?.RefreshBind(); this.dSM?.RefreshPlayRateShow(); t = (i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData)?.BagpackData?.GetCurrentWeight() ?? 0; e = void 0 !== i?.OpponentBackPackServerData ? DangoBrawlUtil_1.DangoBrawlUtil.GetBackpackCurCost(i.OpponentBackPackServerData) : 0; this.GetText(8)?.SetText(this.tMM(t, !0)); this.GetText(14)?.SetText(this.tMM(e, !1)); this.GetExtendToggle(17)?.SetToggleState(0, !1); this.mSM?.OnShowInit(); this.TSM = !1; this.JDM(); this.rMM(i))
    }
    JDM()
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.BattleReportPlayer;
        e = void 0 !== t ? t.BuffManager.GetCurrentBuffs(!0) : [];
        t = void 0 !== t ? t.BuffManager.GetCurrentBuffs(!1) : [];
        this.CSM?.RestoreFromSnapshot(e);
        this.pSM?.RestoreFromSnapshot(e);
        this.vSM?.RestoreFromSnapshot(t);
        this.ySM?.RestoreFromSnapshot(t)
    }
    eMM()
    {
        UiManager_1.UiManager.IsViewOpen("DangoBrawlBuffDetailView") && UiManager_1.UiManager.CloseView("DangoBrawlBuffDetailView")
    }
    VSM()
    {
        this.TSM || (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.BattleReportPlayer?.IsFightOver() ?? !1) && (this.TSM = !0; this.eMM())
    }
    async rMM(t)
    {
        this.ESM = !0, await Promise.all([this.gSM?.RefreshOnShow(t?.BagpackData?.GetItemList()) ?? Promise.resolve();
this.fSM?.RefreshOnShow(t?.OpponentBackPackServerData) ?? Promise.resolve()]);
        this.ESM = !1;
        this.gSM?.RegisterTimerHandle();
        this.fSM?.RegisterTimerHandle();
        this.gSM?.RestoreCdSnapshots();
        this.fSM?.RestoreCdSnapshots();
        this.oMM()
    }
    oMM()
    {
        if (void 0 !== this.ISM)
        {
            for (var [t, e] of this.ISM) this.WSM(t, e);
            this.ISM = void 0
        }
    }
    ZSM()
    {
        ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.GetBattleFsm()?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState ? this.ESM || (this.gSM?.CaptureCdSnapshots(); this.fSM?.CaptureCdSnapshots()) : (this.gSM?.ClearCdSnapshots(); this.fSM?.ClearCdSnapshots());
        this.gSM?.UnRegisterTimerHandle();
        this.fSM?.UnRegisterTimerHandle()
    }
    tMM(t, e)
    {
        return t + "/" + (((ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.GetEntity(e))?.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent))?.GetAttribute(Protocol_1.Aki.Protocol.wnv.N2s) ?? 0)
    }
    JSM()
    {
        this.CSM.OnOpenDetailView = this.XSM;
        this.pSM.OnOpenDetailView = this.XSM;
        this.vSM.OnOpenDetailView = this.zSM;
        this.ySM.OnOpenDetailView = this.zSM
    }
    YSM(t, e, i)
    {
        t = this.nMM(t, e, i);
        UiManager_1.UiManager.OpenView("DangoBrawlBuffDetailView", t)
    }
    nMM(t, e, i)
    {
        return Object.assign(new DangoBrawlInterface_1.DangoBrawlBuffDetailViewOpenData,
        {
            InitialSide: t,
            JumpBuffType: e,
            SelectedConfigId: i,
            SelfSide: this.sMM(0, t, e, i),
            OpponentSide: this.sMM(1, t, e, i)
        })
    }
    sMM(t, e, i, a)
    {
        var n = 0 === t;
        s = n ? this.CSM : this.vSM;
        o = n ? this.pSM : this.ySM;
        e = e === t;
        t = e && 2 === i ? a : 0;
        s = s.BuildBuffDetailDataList(e && 1 === i ? a : 0);
        e = o.BuildBuffDetailDataList(t);
        i = [...s.concat(e).sort((t, e) => t.BaseData.SortIndex - e.BaseData.SortIndex)], [a, o] = this.aMM(n);
        return Object.assign(new DangoBrawlInterface_1.DangoBrawlBuffSideDetailData,
        {
            RoleNameKey: a,
            RoleIcon: o,
            BuffDetailDataList: i
        })
    }
    aMM(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        return void 0 === e ? ["", ""] : (e = e.GetDangoId(t), t ? void 0 === (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e)) ? ["", ""] : [t.Name, t.RoleBuffIcon] : void 0 === (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOpponentConfigById(e)) ? ["", ""] : [t.Name, t.RoleBuffIcon])
    }
    jSM(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        if (void 0 !== e)
        {
            var e = e.GetIsSelfByFighterUid(t.TargetFighterUId);
            t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(t.BuffConfigId);
            if (void 0 !== t) return t = 2 === t.BuffType, e ? t ? this.pSM : this.CSM : t ? this.ySM : this.vSM
        }
    }
    xSM(t, e)
    {
        this.X8u?.Refresh(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
        {
            ItemId: e.MyConfigId,
            From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Battle,
            ShowCombine: !1,
            GridItem: t,
            GridSize: DangoBrawlMainBattlePanel.hMM,
            OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected,
            ItemLeftTopPos: e.MyLeftTopPos
        }));
        this.X8u?.SetTipsVisible(!0)
    }
    Ckm()
    {
        this.X8u?.SetTipsVisible(!1);
        this.SSM?.HideTips();
        this.gSM?.ClearItemSelected();
        this.fSM?.ClearItemSelected()
    }
    GetTogDetailItem()
    {
        return this.GetExtendToggle(17)?.RootUIComp
    }
    dTM(t)
    {
        this.GetButton(22)?.RootUIComp?.SetUIActive(t);
        this.SbM?.SetUiActive(t);
        var e = this._TM || this.lTM;
        e = t && e && !this.K3M;
        this.MbM?.SetUiActive(e), t && this.EbM()
    }
    EbM()
    {
        let t = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleNormalEnterNextRound;
        this.MtM ? t = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleFinalExit : this.lTM && (t = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleAdditionalEnterNextRound);
        this.SbM?.SetLocalTextNew(t)
    }
    cTM()
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData?.InstBase;
        i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(e?.e8n ?? 0);
        a = t?.IsWin ?? !1;
        n = e?.sz0 ?? 0;
        e = e?.nz0 ?? 0;
        s = i?.AdditionRound ?? 0;
        o = i?.WinCount ?? 0;
        i = i?.HpCount ?? 0;
        r = a ? n + 1 : n;
        e = a ? e : e + 1;
        h = o <= r;
        n = o <= n && 0 < s;
        h = (this._TM = h && n, h && !n);
        this.lTM = 0 < s && h;
        this.MtM = a && o + s <= r;
        this.K3M = this.MtM || i <= e || (t?.IsFinalRound() ?? !1)
    }
    CTM()
    {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(557);
        t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () =>
        {
            this.pTM(!0)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    DtM()
    {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(570);
        t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () =>
        {
            this.pTM(!1, !0)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    async pTM(t = !1; e = !1)
    {
        var i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        e = (e && i?.SetForceEnterFinalState(!0), await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestFightOver(t));
        e ? (this.dTM(!1); this.STM()) : i?.SetForceEnterFinalState(!1)
    }
    STM()
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.IsWin ?? !1;
        UiManager_1.UiManager.CloseView(t ? "DangoBrawlRoundSuccessSettleView" : "DangoBrawlRoundFailureSettleView")
    }
}(exports.DangoBrawlMainBattlePanel = DangoBrawlMainBattlePanel).MW = 20;
DangoBrawlMainBattlePanel.hMM = 88;
//# sourceMappingURL=DangoBrawlMainBattlePanel.js.map
