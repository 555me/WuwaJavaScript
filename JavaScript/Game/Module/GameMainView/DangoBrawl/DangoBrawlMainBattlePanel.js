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
        this.HoM = void 0;
        this.joM = void 0;
        this.$oM = void 0;
        this.WoM = void 0;
        this.KoM = void 0;
        this.QoM = void 0;
        this.X8u = void 0;
        this.HuM = void 0;
        this.juM = void 0;
        this.SPe = void 0;
        this.XoM = void 0;
        this.YoM = void 0;
        this.zoM = void 0;
        this.JoM = void 0;
        this.ZoM = void 0;
        this.enM = void 0;
        this.tnM = !1;
        this.inM = void 0;
        this.rnM = !1;
        this.VhM = !1;
        this.HhM = !1;
        this.Y4S = !1;
        this.YMM = !1;
        this.J2i = () =>
        {
            ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.GetBattleFsm()?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.RoundSettle ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlGeneral_1028") : UiManager_1.UiManager.OpenView("DangoBrawlPauseView", DangoBrawlPauseView_1.EDangoBrawlPauseViewFrom.BattlePanel)
        };
        this.onM = () =>
        {};
        this.nnM = () =>
        {};
        this.snM = () =>
        {};
        this.anM = () =>
        {};
        this.hnM = t =>
        {
            ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.SetIsPause(1 === t)
        };
        this.lnM = () =>
        {
            var t;
            e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
            return void 0 !== e && (t = e.GetBattleFsm()?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState; e = e.BattleReportPlayer?.IsFightOver() ?? !1, t) && !e
        };
        this._nM = t =>
        {
            this.WoM?.SetActiveByToggle(1 === t)
        };
        this.unM = () =>
        {
            this.Ckm()
        };
        this.cnM = (t, e) =>
        {
            this.QoM?.ClearItemSelected();
            this.dnM(t, e)
        };
        this.mnM = (t, e) =>
        {
            this.KoM?.ClearItemSelected();
            this.dnM(t, e)
        };
        this.gnM = (t, e) =>
        {
            t && this.HoM?.RefreshBind(), e && this.joM?.RefreshBind()
        };
        this.fnM = () =>
        {
            this.GetItem(19)?.SetUIActive(!0);
            this.HoM?.OnBeginFatigue();
            this.joM?.OnBeginFatigue();
            this.SPe.PlayLevelSequenceByName("TiredTips")
        };
        this.CnM = (t, e) =>
        {
            this.WoM?.RefreshOnEmit(t, e)
        };
        this.pnM = () =>
        {
            var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1);
            void 0 !== t && void 0 === this.enM && (this.enM = t.RegisterFightingTickCallback(this.vnM, DangoBrawlMainBattlePanel.MW))
        };
        this.vnM = t =>
        {
            var e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.FightingClock;
            void 0 !== e && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.BattleReportPlayer?.IsFightOver() ? this.ynM() : (e = e.Elapsed; e = Math.floor(e / CommonDefine_1.MILLIONSECOND_PER_SECOND).toString().padStart(2, "0"); this.GetText(2)?.SetText(e)))
        };
        this.SnM = t =>
        {
            this.MnM(t)?.Refresh(t)
        };
        this.EnM = (t, e) =>
        {
            var i, a;
            0 === t.SourceItemUid ? 6 !== t.Source && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnDamageUiText] UI飘字缺少来源道具 UID(SourceItemUid=0)，无法定位 UIItem", ["source", t.Source], ["uiDamageConfigId", e], ["targetFighterUid", t.TargetFighterUid]) : void 0 !== (i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()) && (i = i.GetIsSelfByFighterUid(t.SourceFighterUid); a = 4 === t.Source || 7 === t.Source || 5 === t.Source || 6 === t.Source, (i ? this.KoM : this.QoM)?.ShowItemDamageText(t.SourceItemUid, e, i, t.Value, t.IsCrit, a))
        };
        this.InM = (t, e) =>
        {
            var i;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnItemCdUpdate]", ["itemUid", t], ["nextReadyMs", e]), DangoBrawlUtil_1.DangoBrawlUtil.IsBagItemByUid(t) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnItemCdUpdate] itemUid 为 Bag UID，跳过 CD 更新", ["itemUid", t]) : this.tnM ? (this.inM ??= new Map; this.inM.set(t, e)) : (i = this.KoM?.OnItemCdUpdate(t, e) ?? !1; e = this.QoM?.OnItemCdUpdate(t, e) ?? !1, i || e || Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnItemCdUpdate] 未找到对应道具 UID", ["itemUid", t]))
        };
        this.TnM = (t, e) =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnWeaponStop]", ["itemUid", t], ["stopMs", e]);
            var i = this.KoM?.OnWeaponStop(t, e) ?? !1;
            e = this.QoM?.OnWeaponStop(t, e) ?? !1;
            i || e || Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnWeaponStop] 未找到对应道具 UID", ["itemUid", t])
        };
        this.wnM = t =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[OnItemUIEffectShow]", ["itemUid", t.ItemUId], ["configId", DangoBrawlUtil_1.DangoBrawlUtil.GetConfigIdByItemUid(t.ItemUId)], ["isTriggerLimit", t.IsTriggerLimit]);
            var e = this.KoM?.OnItemEffectShow(t) ?? !1;
            i = this.QoM?.OnItemEffectShow(t) ?? !1;
            e || i || Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[OnItemUIEffectShow] 未找到对应道具 UID", ["itemUid", t.ItemUId])
        };
        this.RnM = (t, e) =>
        {
            this.LnM(0, t, e)
        };
        this.PnM = (t, e) =>
        {
            this.LnM(1, t, e)
        };
        this.jhM = t =>
        {
            t || this.$hM();
            this.WhM(!t)
        };
        this.KhM = () =>
        {
            this.WhM(!1)
        };
        this.QhM = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlRoundSettleRecover)
        };
        this.XhM = () =>
        {
            this.VhM ? this.YhM() : this.zhM()
        };
        this.JhM = () =>
        {
            this.VhM || this.Y4S ? this.zhM() : this.nVS()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIButtonComponent], [11, UE.UIButtonComponent], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIText], [15, UE.UIExtendToggle], [16, UE.UIItem], [17, UE.UIExtendToggle], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIButtonComponent], [21, UE.UIItem], [22, UE.UIButtonComponent], [23, UE.UIItem], [24, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.J2i], [4;
this.onM], [5;
this.nnM], [10;
this.snM], [11;
this.anM], [17;
this._nM], [20;
this.unM], [22;
this.QhM]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.HoM = new DangoBrawlHpBarItem_1.DangoBrawlHpBarItem(!0);
        this.joM = new DangoBrawlHpBarItem_1.DangoBrawlHpBarItem(!1);
        this.$oM = new DangoBrawlPlayRateButton_1.DangoBrawlPlayRateButton;
        this.WoM = new DangoBrawlBattleLogPanel_1.DangoBrawlBattleLogPanel;
        this.KoM = new DangoBrawlBattleBackpackPanel_1.DangoBrawlBattleBackpackPanel;
        this.QoM = new DangoBrawlBattleBackpackPanel_1.DangoBrawlBattleBackpackPanel;
        this.X8u = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u.SetMaskAttach(this.GetButton(20));
        this.GetButton(20)?.RootUIComp?.SetUIActive(!1);
        this.KoM.OnItemClick = this.cnM;
        this.QoM.OnItemClick = this.mnM;
        this.XoM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(1);
        this.YoM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(2);
        this.zoM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(1);
        this.JoM = new DangoBrawlBattleBuffListItem_1.DangoBrawlBattleBuffListItem(2);
        this.ZoM = new DangoBrawlEventInfoPanel_1.DangoBrawlEventInfoPanel;
        this.HuM = new ButtonItem_1.ButtonItem;
        this.juM = new ButtonItem_1.ButtonItem, await Promise.all([this.HoM.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
this.joM.CreateThenShowByActorAsync(this.GetItem(9).GetOwner());
this.$oM.CreateThenShowByActorAsync(this.GetItem(16).GetOwner());
this.WoM.CreateByActorAsync(this.GetItem(18).GetOwner());
this.KoM.CreateThenShowByActorAsync(this.GetItem(7).GetOwner());
this.QoM.CreateThenShowByActorAsync(this.GetItem(13).GetOwner());
this.X8u.CreateThenShowByActorAsync(this.GetItem(21).GetOwner());
this.XoM.CreateThenShowByActorAsync(this.GetButton(4).GetOwner());
this.YoM.CreateThenShowByActorAsync(this.GetButton(5).GetOwner());
this.zoM.CreateThenShowByActorAsync(this.GetButton(10).GetOwner());
this.JoM.CreateThenShowByActorAsync(this.GetButton(11).GetOwner());
this.ZoM.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
this.HuM.CreateThenShowByActorAsync(this.GetItem(23).GetOwner());
this.juM.CreateThenShowByActorAsync(this.GetItem(24).GetOwner())]);
        this.HuM.SetFunction(() =>
        {
            this.XhM()
        });
        this.juM.SetFunction(() =>
        {
            this.JhM()
        });
        this.juM.SetLocalTextNew(DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleFinalExit);
        this.WoM.SetUiActive(!1);
        this.X8u.SetTipsVisible(!1);
        this.ZoM.SetUiActive(!1);
        this.bnM();
        this.WhM(!1);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var t = this.GetExtendToggle(15);
        void 0 !== t && (t.OnStateChange.Add(this.hnM), t.CanExecuteChange.Bind(this.lnM))
    }
    OnBeforeDestroy()
    {
        void 0 !== this.SPe && (this.SPe = void 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("DangoBrawl", 78, "[DangoBrawlMainBattlePanel] OnBeforeDestroy");
        var t = this.GetExtendToggle(15);
        void 0 !== t && (t.OnStateChange.Remove(this.hnM), t.CanExecuteChange.Unbind()), void 0 !== this.enM && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.UnregisterFightingTickCallback(this.enM); this.enM = void 0)
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.SetIsPause(!1);
        this.GetExtendToggle(15)?.SetToggleState(0, !1)
    }
    OnShowBattleChildViewPanel(t)
    {
        this.RefreshInfoOnShow();
        this.pnM();
        this.GetItem(19)?.SetUIActive(!1);
        this.WhM(!1)
    }
    OnHideBattleChildViewPanel()
    {
        this.DnM();
        this.Ckm();
        this.AnM();
        this.WhM(!1), ModelManager_1.ModelManager.DangoBrawlModel.ResetPlayRate(), void 0 !== this.enM && (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.UnregisterFightingTickCallback(this.enM); this.enM = void 0)
    }
    AddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlEntityCreate; this.gnM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFightingTimerInit; this.pnM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFatigueFirstTriggered; this.fnM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBattleLogChanged; this.CnM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBattleBuffVisualCue; this.SnM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDamageUiText; this.EnM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate; this.InM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow; this.wnM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlWeaponStop; this.TnM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundSettleStateChanged; this.jhM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundSettleClosed; this.KhM)
    }
    RemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlEntityCreate; this.gnM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFightingTimerInit; this.pnM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFatigueFirstTriggered; this.fnM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBattleLogChanged; this.CnM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBattleBuffVisualCue; this.SnM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDamageUiText; this.EnM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate; this.InM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow; this.wnM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlWeaponStop; this.TnM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundSettleStateChanged; this.jhM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundSettleClosed; this.KhM)
    }
    RefreshInfoOnShow()
    {
        this.Ckm();
        var t, e;
        i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1);
        void 0 !== i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "DangoBrawlGeneral_1008", i.Round); this.HoM?.RefreshBind(); this.joM?.RefreshBind(); this.$oM?.RefreshPlayRateShow(); t = (i = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData)?.BagpackData?.GetCurrentWeight() ?? 0; e = void 0 !== i?.OpponentBackPackServerData ? DangoBrawlUtil_1.DangoBrawlUtil.GetBackpackCurCost(i.OpponentBackPackServerData) : 0; this.GetText(8)?.SetText(this.UnM(t, !0)); this.GetText(14)?.SetText(this.UnM(e, !1)); this.GetExtendToggle(17)?.SetToggleState(0, !1); this.WoM?.OnShowInit(); this.rnM = !1; this.sdM(); this.xnM(i))
    }
    sdM()
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.BattleReportPlayer;
        e = void 0 !== t ? t.BuffManager.GetCurrentBuffs(!0) : [];
        t = void 0 !== t ? t.BuffManager.GetCurrentBuffs(!1) : [];
        this.XoM?.RestoreFromSnapshot(e);
        this.YoM?.RestoreFromSnapshot(e);
        this.zoM?.RestoreFromSnapshot(t);
        this.JoM?.RestoreFromSnapshot(t)
    }
    AnM()
    {
        UiManager_1.UiManager.IsViewOpen("DangoBrawlBuffDetailView") && UiManager_1.UiManager.CloseView("DangoBrawlBuffDetailView")
    }
    ynM()
    {
        this.rnM || (ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.BattleReportPlayer?.IsFightOver() ?? !1) && (this.rnM = !0; this.AnM())
    }
    async xnM(t)
    {
        this.tnM = !0, await Promise.all([this.KoM?.RefreshOnShow(t?.BagpackData?.GetItemList()) ?? Promise.resolve();
this.QoM?.RefreshOnShow(t?.OpponentBackPackServerData) ?? Promise.resolve()]);
        this.tnM = !1;
        this.KoM?.RegisterTimerHandle();
        this.QoM?.RegisterTimerHandle();
        this.KoM?.RestoreCdSnapshots();
        this.QoM?.RestoreCdSnapshots();
        this.knM()
    }
    knM()
    {
        if (void 0 !== this.inM)
        {
            for (var [t, e] of this.inM) this.InM(t, e);
            this.inM = void 0
        }
    }
    DnM()
    {
        ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.GetBattleFsm()?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState ? this.tnM || (this.KoM?.CaptureCdSnapshots(); this.QoM?.CaptureCdSnapshots()) : (this.KoM?.ClearCdSnapshots(); this.QoM?.ClearCdSnapshots());
        this.KoM?.UnRegisterTimerHandle();
        this.QoM?.UnRegisterTimerHandle()
    }
    UnM(t, e)
    {
        return t + "/" + (((ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.GetEntity(e))?.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent))?.GetAttribute(Protocol_1.Aki.Protocol.wnv.N2s) ?? 0)
    }
    bnM()
    {
        this.XoM.OnOpenDetailView = this.RnM;
        this.YoM.OnOpenDetailView = this.RnM;
        this.zoM.OnOpenDetailView = this.PnM;
        this.JoM.OnOpenDetailView = this.PnM
    }
    LnM(t, e, i)
    {
        t = this.GnM(t, e, i);
        UiManager_1.UiManager.OpenView("DangoBrawlBuffDetailView", t)
    }
    GnM(t, e, i)
    {
        return Object.assign(new DangoBrawlInterface_1.DangoBrawlBuffDetailViewOpenData,
        {
            InitialSide: t,
            JumpBuffType: e,
            SelectedConfigId: i,
            SelfSide: this.OnM(0, t, e, i),
            OpponentSide: this.OnM(1, t, e, i)
        })
    }
    OnM(t, e, i, a)
    {
        var n = 0 === t;
        s = n ? this.XoM : this.zoM;
        o = n ? this.YoM : this.JoM;
        e = e === t;
        t = e && 2 === i ? a : 0;
        s = s.BuildBuffDetailDataList(e && 1 === i ? a : 0);
        e = o.BuildBuffDetailDataList(t);
        i = [...s.concat(e).sort((t, e) => t.BaseData.SortIndex - e.BaseData.SortIndex)], [a, o] = this.qnM(n);
        return Object.assign(new DangoBrawlInterface_1.DangoBrawlBuffSideDetailData,
        {
            RoleNameKey: a,
            RoleIcon: o,
            BuffDetailDataList: i
        })
    }
    qnM(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        return void 0 === e ? ["", ""] : (e = e.GetDangoId(t), t ? void 0 === (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e)) ? ["", ""] : [t.Name, t.RoleBuffIcon] : void 0 === (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOpponentConfigById(e)) ? ["", ""] : [t.Name, t.RoleBuffIcon])
    }
    MnM(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        if (void 0 !== e)
        {
            var e = e.GetIsSelfByFighterUid(t.TargetFighterUId);
            t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(t.BuffConfigId);
            if (void 0 !== t) return t = 2 === t.BuffType, e ? t ? this.YoM : this.XoM : t ? this.JoM : this.zoM
        }
    }
    dnM(t, e)
    {
        this.X8u?.Refresh(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
        {
            ItemId: e.MyConfigId,
            From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Battle,
            ShowCombine: !1,
            GridItem: t,
            GridSize: DangoBrawlMainBattlePanel.FnM,
            OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected,
            ItemLeftTopPos: e.MyLeftTopPos
        }));
        this.X8u?.SetTipsVisible(!0)
    }
    Ckm()
    {
        this.X8u?.SetTipsVisible(!1);
        this.ZoM?.HideTips();
        this.KoM?.ClearItemSelected();
        this.QoM?.ClearItemSelected()
    }
    GetTogDetailItem()
    {
        return this.GetExtendToggle(17)?.RootUIComp
    }
    WhM(t)
    {
        this.GetButton(22)?.RootUIComp?.SetUIActive(t);
        this.HuM?.SetUiActive(t);
        var e = this.HhM || this.VhM;
        e = t && e && !this.YMM;
        this.juM?.SetUiActive(e), t && this.$uM()
    }
    $uM()
    {
        let t = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleNormalEnterNextRound;
        this.Y4S ? t = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleFinalExit : this.VhM && (t = DangoBrawlDefine_1.EDangoBrawlTextKey.RoundSettleAdditionalEnterNextRound);
        this.HuM?.SetLocalTextNew(t)
    }
    $hM()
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
        h = (this.HhM = h && n, h && !n);
        this.VhM = 0 < s && h;
        this.Y4S = a && o + s <= r;
        this.YMM = this.Y4S || i <= e || (t?.IsFinalRound() ?? !1)
    }
    YhM()
    {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(557);
        t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () =>
        {
            this.zhM(!0)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    nVS()
    {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(570);
        t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(2, () =>
        {
            this.zhM(!1, !0)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    async zhM(t = !1; e = !1)
    {
        var i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager();
        e = (e && i?.SetForceEnterFinalState(!0), await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestFightOver(t));
        e ? (this.WhM(!1); this.elM()) : i?.SetForceEnterFinalState(!1)
    }
    elM()
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.IsWin ?? !1;
        UiManager_1.UiManager.CloseView(t ? "DangoBrawlRoundSuccessSettleView" : "DangoBrawlRoundFailureSettleView")
    }
}(exports.DangoBrawlMainBattlePanel = DangoBrawlMainBattlePanel).MW = 20;
DangoBrawlMainBattlePanel.FnM = 88;
//# sourceMappingURL=DangoBrawlMainBattlePanel.js.map
