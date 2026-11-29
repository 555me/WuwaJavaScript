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
        this.gkM = void 0;
        this.fkM = void 0;
        this.CkM = void 0;
        this.pkM = void 0;
        this.vkM = void 0;
        this.ykM = void 0;
        this.X8u = void 0;
        this.j5M = void 0;
        this.$5M = void 0;
        this.SPe = void 0;
        this.SkM = void 0;
        this.MkM = void 0;
        this.EkM = void 0;
        this.IkM = void 0;
        this.TkM = void 0;
        this.RkM = void 0;
        this.wkM = !1;
        this.LkM = void 0;
        this.PkM = !1;
        this._qM = !1;
        this.uqM = !1;
        this.TgM = !1;
        this.uiE = !1;
        this.J2i = () =>
        {
            ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.GetBattleFsm()?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.RoundSettle ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlGeneral_1028") : UiManager_1.UiManager.OpenView("DangoBrawlPauseView", DangoBrawlPauseView_1.EDangoBrawlPauseViewFrom.BattlePanel)
        };
        this.bkM = () =>
        {};
        this.DkM = () =>
        {};
        this.AkM = () =>
        {};
        this.UkM = () =>
        {};
        this.BkM = t =>
        {
            ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.SetIsPause(1 === t)
        };
        this.xkM = () =>
        {
            var t;
            e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
            return void 0 !== e && (t = e.GetBattleFsm()?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState; e = e.BattleReportPlayer?.IsFightOver() ?? !1, t) && !e
        };
        this.kkM = t =>
        {
            this.pkM?.SetActiveByToggle(1 === t)
        };
        this.GkM = () =>
        {
            this.Ckm()
        };
        this.OkM = (t, e) =>
        {
            this.ykM?.ClearItemSelected();
            this.qkM(t, e)
        };
        this.FkM = (t, e) =>
        {
            this.vkM?.ClearItemSelected();
            this.qkM(t, e)
        };
        this.NkM = (t, e) =>
        {
            t && this.gkM?.RefreshBind(), e && this.fkM?.RefreshBind()
        };
        this.VkM = () =>
        {
            this.GetItem(19)?.SetUIActive(!0);
            this.gkM?.OnBeginFatigue();
            this.fkM?.OnBeginFatigue();
            this.SPe.PlayLevelSequenceByName("TiredTips")
        };
        this.HkM = (t, e) =>
        {
            this.pkM?.RefreshOnEmit(t, e)
        };
        this.jkM = () =>
        {
            var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1);
            void 0 !== t && void 0 === this.RkM && (this.RkM = t.RegisterFightingTickCallback(this.$kM, DangoBrawlMainBattlePanel.MW))
        };
        this.$kM = t =>
        {
            var e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.FightingClock;
            void 0 !== e && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.BattleReportPlayer?.IsFightOver() ? this.WkM() : (e = e.Elapsed; e = Math.floor(e / CommonDefine_1.MILLIONSECOND_PER_SECOND).toString().padStart(2, "0"); this.GetText(2)?.SetText(e)))
        };
        this.KkM = t =>
        {
            this.QkM(t)?.Refresh(t)
        };
        this.XkM = (t, e) =>
        {
            var i, a;
            0 === t.SourceItemUid ? 6 !== t.Source && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnDamageUiText] UI飘字缺少来源道具 UID(SourceItemUid=0)，无法定位 UIItem", ["source", t.Source], ["uiDamageConfigId", e], ["targetFighterUid", t.TargetFighterUid]) : void 0 !== (i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()) && (i = i.GetIsSelfByFighterUid(t.SourceFighterUid); a = 4 === t.Source || 7 === t.Source || 5 === t.Source || 6 === t.Source, (i ? this.vkM : this.ykM)?.ShowItemDamageText(t.SourceItemUid, e, i, t.Value, t.IsCrit, a))
        };
        this.YkM = (t, e) =>
        {
            var i;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnItemCdUpdate]", ["itemUid", t], ["nextReadyMs", e]), DangoBrawlUtil_1.DangoBrawlUtil.IsBagItemByUid(t) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnItemCdUpdate] itemUid 为 Bag UID，跳过 CD 更新", ["itemUid", t]) : this.wkM ? (this.LkM ??= new Map; this.LkM.set(t, e)) : (i = this.vkM?.OnItemCdUpdate(t, e) ?? !1; e = this.ykM?.OnItemCdUpdate(t, e) ?? !1, i || e || Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnItemCdUpdate] 未找到对应道具 UID", ["itemUid", t]))
        };
        this.zkM = (t, e) =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnWeaponStop]", ["itemUid", t], ["stopMs", e]);
            var i = this.vkM?.OnWeaponStop(t, e) ?? !1;
            e = this.ykM?.OnWeaponStop(t, e) ?? !1;
            i || e || Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnWeaponStop] 未找到对应道具 UID", ["itemUid", t])
        };
        this.JkM = t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnItemUIEffectShow]", ["itemUid", t.ItemUId], ["configId", DangoBrawlUtil_1.DangoBrawlUtil.GetConfigIdByItemUid(t.ItemUId)], ["isTriggerLimit", t.IsTriggerLimit]);
            var e = this.vkM?.OnItemEffectShow(t) ?? !1;
            i = this.ykM?.OnItemEffectShow(t) ?? !1;
            e || i || Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnItemUIEffectShow] 未找到对应道具 UID", ["itemUid", t.ItemUId])
        };
        this.ZkM = (t, e) =>
        {
            this.e2M(0, t, e)
        };
        this.t2M = (t, e) =>
        {
            this.e2M(1, t, e)
        };
        this.cqM = t =>
        {
            t || this.dqM();
            this.mqM(!t)
        };
        this.gqM = () =>
        {
            this.mqM(!1)
        };
        this.fqM = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlRoundSettleRecover)
        };
        this.CqM = () =>
        {
            this._qM ? this.pqM() : this.vqM()
        };
        this.yqM = () =>
        {
            this._qM || this.TgM ? this.vqM() : this.BgM()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIButtonComponent], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIText], [15, UE.UIExtendToggle], [16, UE.UIItem], [17, UE.UIExtendToggle], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIButtonComponent], [21, UE.UIItem], [22, UE.UIButtonComponent], [23, UE.UIItem], [24, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.J2i], [4;
this.bkM], [5;
this.DkM], [10;
this.AkM], [11;
this.UkM], [17;
this.kkM], [20;
this.GkM], [22;
this.fqM]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.gkM = new DangoBrawlHpBarItem_1.DangoBrawlHpBarItem(!0);
        this.fkM = new DangoBrawlHpBarItem_1.DangoBrawlHpBarItem(!1);
        this.CkM = new DangoBrawlPlayRateButton_1.DangoBrawlPlayRateButton;
        this.pkM = new DangoBrawlBattleLogPanel_1.DangoBrawlBattleLogPanel;
        this.vkM = new DangoBrawlBattleBackpackPanel_1.DangoBrawlBattleBackpackPanel;
        this.ykM = new DangoBrawlBattleBackpackPanel_1.DangoBrawlBattleBackpackPanel;
        this.X8u = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u.SetMaskAttach(this.GetButton(20));
        this.GetButton(20)?.RootUIComp?.SetUIActive(!1);
        this.vkM.OnItemClick = this.OkM;
        this.ykM.OnItemClick = this.FkM;
        this.SkM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(1);
        this.MkM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(2);
        this.EkM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(1);
        this.IkM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(2);
        this.TkM = new DangoBrawlEventInfoPanel_1.DangoBrawlEventInfoPanel;
        this.j5M = new ButtonItem_1.ButtonItem;
        this.$5M = new ButtonItem_1.ButtonItem, await Promise.all([this.gkM.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
this.fkM.CreateThenShowByActorAsync(this.GetItem(9).GetOwner());
this.CkM.CreateThenShowByActorAsync(this.GetItem(16).GetOwner());
this.pkM.CreateByActorAsync(this.GetItem(18).GetOwner());
this.vkM.CreateThenShowByActorAsync(this.GetItem(7).GetOwner());
this.ykM.CreateThenShowByActorAsync(this.GetItem(13).GetOwner());
this.X8u.CreateThenShowByActorAsync(this.GetItem(21).GetOwner());
this.SkM.CreateThenShowByActorAsync(this.GetButton(4).GetOwner());
this.MkM.CreateThenShowByActorAsync(this.GetButton(5).GetOwner());
this.EkM.CreateThenShowByActorAsync(this.GetButton(10).GetOwner());
this.IkM.CreateThenShowByActorAsync(this.GetButton(11).GetOwner());
this.TkM.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
this.j5M.CreateThenShowByActorAsync(this.GetItem(23).GetOwner());
this.$5M.CreateThenShowByActorAsync(this.GetItem(24).GetOwner())]);
        this.j5M.SetFunction(() =>
        {
            this.CqM()
        });
        this.$5M.SetFunction(() =>
        {
            this.yqM()
        });
        this.$5M.SetLocalTextNew(DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleFinalExit);
        this.pkM.SetUiActive(!1);
        this.X8u.SetTipsVisible(!1);
        this.TkM.SetUiActive(!1);
        this.i2M();
        this.mqM(!1);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var t = this.GetExtendToggle(15);
        void 0 !== t && (t.OnStateChange.Add(this.BkM), t.CanExecuteChange.Bind(this.xkM))
    }
    OnBeforeDestroy()
    {
        void 0 !== this.SPe && (this.SPe = void 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("DangoBrawl", 78, "[DangoBrawlMainBattlePanel] OnBeforeDestroy");
        var t = this.GetExtendToggle(15);
        void 0 !== t && (t.OnStateChange.Remove(this.BkM), t.CanExecuteChange.Unbind()), void 0 !== this.RkM && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.UnregisterFightingTickCallback(this.RkM); this.RkM = void 0)
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.SetIsPause(!1);
        this.GetExtendToggle(15)?.SetToggleState(0, !1)
    }
    OnShowBattleChildViewPanel(t)
    {
        this.RefreshInfoOnShow();
        this.jkM();
        this.GetItem(19)?.SetUIActive(!1);
        this.mqM(!1)
    }
    OnHideBattleChildViewPanel()
    {
        this.r2M();
        this.Ckm();
        this.o2M();
        this.mqM(!1), ModelManager_1.ModelManager.DangoBrawlModel.ResetPlayRate(), void 0 !== this.RkM && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.UnregisterFightingTickCallback(this.RkM); this.RkM = void 0)
    }
    AddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlEntityCreate; this.NkM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFightingTimerInit; this.jkM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFatigueFirstTriggered; this.VkM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBattleLogChanged; this.HkM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBattleBuffVisualCue; this.KkM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDamageUiText; this.XkM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate; this.YkM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow; this.JkM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlWeaponStop; this.zkM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundSettleStateChanged; this.cqM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundSettleClosed; this.gqM)
    }
    RemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlEntityCreate; this.NkM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFightingTimerInit; this.jkM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFatigueFirstTriggered; this.VkM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBattleLogChanged; this.HkM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBattleBuffVisualCue; this.KkM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDamageUiText; this.XkM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate; this.YkM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow; this.JkM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlWeaponStop; this.zkM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundSettleStateChanged; this.cqM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundSettleClosed; this.gqM)
    }
    RefreshInfoOnShow()
    {
        this.Ckm();
        var t, e;
        i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1);
        void 0 !== i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "DangoBrawlGeneral_1008", i.Round); this.gkM?.RefreshBind(); this.fkM?.RefreshBind(); this.CkM?.RefreshPlayRateShow(); t = (i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData)?.BagpackData?.GetCurrentWeight() ?? 0; e = void 0 !== i?.OpponentBackPackServerData ? DangoBrawlUtil_1.DangoBrawlUtil.GetBackpackCurCost(i.OpponentBackPackServerData) : 0; this.GetText(8)?.SetText(this.n2M(t, !0)); this.GetText(14)?.SetText(this.n2M(e, !1)); this.GetExtendToggle(17)?.SetToggleState(0, !1); this.pkM?.OnShowInit(); this.PkM = !1; this.U7M(); this.a2M(i))
    }
    U7M()
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.BattleReportPlayer;
        e = void 0 !== t ? t.BuffManager.GetCurrentBuffs(!0) : [];
        t = void 0 !== t ? t.BuffManager.GetCurrentBuffs(!1) : [];
        this.SkM?.RestoreFromSnapshot(e);
        this.MkM?.RestoreFromSnapshot(e);
        this.EkM?.RestoreFromSnapshot(t);
        this.IkM?.RestoreFromSnapshot(t)
    }
    o2M()
    {
        UiManager_1.UiManager.IsViewOpen("DangoBrawlBuffDetailView") && UiManager_1.UiManager.CloseView("DangoBrawlBuffDetailView")
    }
    WkM()
    {
        this.PkM || (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.BattleReportPlayer?.IsFightOver() ?? !1) && (this.PkM = !0; this.o2M())
    }
    async a2M(t)
    {
        this.wkM = !0, await Promise.all([this.vkM?.RefreshOnShow(t?.BagpackData?.GetItemList()) ?? Promise.resolve();
this.ykM?.RefreshOnShow(t?.OpponentBackPackServerData) ?? Promise.resolve()]);
        this.wkM = !1;
        this.vkM?.RegisterTimerHandle();
        this.ykM?.RegisterTimerHandle();
        this.vkM?.RestoreCdSnapshots();
        this.ykM?.RestoreCdSnapshots();
        this.h2M()
    }
    h2M()
    {
        if (void 0 !== this.LkM)
        {
            for (var [t, e] of this.LkM) this.YkM(t, e);
            this.LkM = void 0
        }
    }
    r2M()
    {
        ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.GetBattleFsm()?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState ? this.wkM || (this.vkM?.CaptureCdSnapshots(); this.ykM?.CaptureCdSnapshots()) : (this.vkM?.ClearCdSnapshots(); this.ykM?.ClearCdSnapshots());
        this.vkM?.UnRegisterTimerHandle();
        this.ykM?.UnRegisterTimerHandle()
    }
    n2M(t, e)
    {
        return t + "/" + (((ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.GetEntity(e))?.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent))?.GetAttribute(Protocol_1.Aki.Protocol.wnv.N2s) ?? 0)
    }
    i2M()
    {
        this.SkM.OnOpenDetailView = this.ZkM;
        this.MkM.OnOpenDetailView = this.ZkM;
        this.EkM.OnOpenDetailView = this.t2M;
        this.IkM.OnOpenDetailView = this.t2M
    }
    e2M(t, e, i)
    {
        t = this.l2M(t, e, i);
        UiManager_1.UiManager.OpenView("DangoBrawlBuffDetailView", t)
    }
    l2M(t, e, i)
    {
        return Object.assign(new DangoBrawlInterface_1.DangoBrawlBuffDetailViewOpenData,
        {
            InitialSide: t,
            JumpBuffType: e,
            SelectedConfigId: i,
            SelfSide: this._2M(0, t, e, i),
            OpponentSide: this._2M(1, t, e, i)
        })
    }
    _2M(t, e, i, a)
    {
        var n = 0 === t;
        s = n ? this.SkM : this.EkM;
        o = n ? this.MkM : this.IkM;
        e = e === t;
        t = e && 2 === i ? a : 0;
        s = s.BuildBuffDetailDataList(e && 1 === i ? a : 0);
        e = o.BuildBuffDetailDataList(t);
        i = [...s.concat(e).sort((t, e) => t.BaseData.SortIndex - e.BaseData.SortIndex)], [a, o] = this.u2M(n);
        return Object.assign(new DangoBrawlInterface_1.DangoBrawlBuffSideDetailData,
        {
            RoleNameKey: a,
            RoleIcon: o,
            BuffDetailDataList: i
        })
    }
    u2M(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        return void 0 === e ? ["", ""] : (e = e.GetDangoId(t), t ? void 0 === (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e)) ? ["", ""] : [t.Name, t.RoleBuffIcon] : void 0 === (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOpponentConfigById(e)) ? ["", ""] : [t.Name, t.RoleBuffIcon])
    }
    QkM(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        if (void 0 !== e)
        {
            var e = e.GetIsSelfByFighterUid(t.TargetFighterUId);
            t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(t.BuffConfigId);
            if (void 0 !== t) return t = 2 === t.BuffType, e ? t ? this.MkM : this.SkM : t ? this.IkM : this.EkM
        }
    }
    qkM(t, e)
    {
        this.X8u?.Refresh(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
        {
            ItemId: e.MyConfigId,
            From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Battle,
            ShowCombine: !1,
            GridItem: t,
            GridSize: DangoBrawlMainBattlePanel.c2M,
            OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected,
            ItemLeftTopPos: e.MyLeftTopPos
        }));
        this.X8u?.SetTipsVisible(!0)
    }
    Ckm()
    {
        this.X8u?.SetTipsVisible(!1);
        this.TkM?.HideTips();
        this.vkM?.ClearItemSelected();
        this.ykM?.ClearItemSelected()
    }
    GetTogDetailItem()
    {
        return this.GetExtendToggle(17)?.RootUIComp
    }
    mqM(t)
    {
        this.GetButton(22)?.RootUIComp?.SetUIActive(t);
        this.j5M?.SetUiActive(t);
        var e = this.uqM || this._qM;
        e = t && e && !this.uiE;
        this.$5M?.SetUiActive(e), t && this.W5M()
    }
    W5M()
    {
        let t = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleNormalEnterNextRound;
        this.TgM ? t = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleFinalExit : this._qM && (t = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleAdditionalEnterNextRound);
        this.j5M?.SetLocalTextNew(t)
    }
    dqM()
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
        h = (this.uqM = h && n, h && !n);
        this._qM = 0 < s && h;
        this.TgM = a && o + s <= r;
        this.uiE = this.TgM || i <= e || (t?.IsFinalRound() ?? !1)
    }
    pqM()
    {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(557);
        t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () =>
        {
            this.vqM(!0)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    BgM()
    {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(570);
        t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () =>
        {
            this.vqM(!1, !0)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    async vqM(t = !1; e = !1)
    {
        var i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        e = (e && i?.SetForceEnterFinalState(!0), await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestFightOver(t));
        e ? (this.mqM(!1); this.MqM()) : i?.SetForceEnterFinalState(!1)
    }
    MqM()
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.IsWin ?? !1;
        UiManager_1.UiManager.CloseView(t ? "DangoBrawlRoundSuccessSettleView" : "DangoBrawlRoundFailureSettleView")
    }
}(exports.DangoBrawlMainBattlePanel = DangoBrawlMainBattlePanel).MW = 20;
DangoBrawlMainBattlePanel.c2M = 88;
//# sourceMappingURL=DangoBrawlMainBattlePanel.js.map
