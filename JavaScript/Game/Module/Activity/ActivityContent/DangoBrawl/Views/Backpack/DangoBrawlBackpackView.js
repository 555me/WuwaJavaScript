"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackView = exports.ETipsReason = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
UiTickViewBase_1 = require("../../../../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../../Ui/UiManager");
LoadAsyncPromise_1 = require("../../../../../UiComponent/LoadAsyncPromise");
LguiFloatTween_1 = require("../../../../../Util/Lgui/LguiFloatTween");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
InteractionStateDefine_1 = require("../../Interaction/InteractionStateDefine");
ProxyVisual_1 = require("../../Touch/ProxyVisual");
DangoBrawlEventInfoPanel_1 = require("../ItemTips/DangoBrawlEventInfoPanel");
DangoBrawlItemTipsBase_1 = require("../ItemTips/DangoBrawlItemTipsBase");
DangoBrawlLevelDetailView_1 = require("../Level/DangoBrawlLevelDetailView");
DangoBrawlPauseView_1 = require("../Pause/DangoBrawlPauseView");
DangoBrawlAchievementTips_1 = require("./DangoBrawlAchievementTips");
DangoBrawlBackpackFight_1 = require("./DangoBrawlBackpackFight");
DangoBrawlBackpackHotKeyProxy_1 = require("./DangoBrawlBackpackHotKeyProxy");
DangoBrawlBackpackOccupationBtnItem_1 = require("./DangoBrawlBackpackOccupationBtnItem");
DangoBrawlBackpackOptionProxy_1 = require("./DangoBrawlBackpackOptionProxy");
DangoBrawlBackpackTalkController_1 = require("./DangoBrawlBackpackTalkController");
DangoBrawlPnlBackpack_1 = require("./DangoBrawlPnlBackpack");
DangoBrawlPnlBench_1 = require("./DangoBrawlPnlBench");
DangoBrawlPnlShop_1 = require("./DangoBrawlPnlShop");
var ETipsReason;
! function (e)
{
    e[e.None = 0] = "None";
    e[e.Selected = 1] = "Selected";
    e[e.Hover = 2] = "Hover"
}(ETipsReason = exports.ETipsReason || (exports.ETipsReason = {}));
class DangoBrawlBackpackView extends UiTickViewBase_1.UiTickViewBase
{
    constructor(e)
    {
        super(e);
        this.Wim = void 0;
        this.ZBS = void 0;
        this.exS = void 0;
        this.txS = void 0;
        this.HXl = void 0;
        this.X8u = void 0;
        this.ixS = void 0;
        this.BtnRoleOccupation = void 0;
        this.rxS = void 0;
        this.oxS = void 0;
        this.nxS = void 0;
        this.sxS = 0;
        this.axS = 0;
        this.hxS = void 0;
        this.lxS = void 0;
        this._xS = 0;
        this.uxS = !1;
        this.cxS = !1;
        this.mxS = void 0;
        this.$pt = void 0;
        this.lqe = void 0;
        this.gxS = void 0;
        this.fxS = void 0;
        this.CxS = void 0;
        this.pxS = void 0;
        this.vxS = !1;
        this.yxS = !1;
        this.U4C = void 0;
        this.SxS = void 0;
        this.tm = () =>
        {
            var e = this.wTv?.GetContext().GetSelection();
            void 0 !== e && 0 < e.Id ? (this.oxS = e.Source; this.sxS = e.Id; this.MxS(ETipsReason.Selected, !0)) : (this.sxS = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId; this.MxS(ETipsReason.Selected, !1))
        };
        this.ExS = (e, i) =>
        {
            this.Zzl ? this.IxS() : 0 < e ? (this.TxS(); this.nxS = i; this.axS = e; this.MxS(ETipsReason.Hover, !0)) : this.RxS()
        };
        this.$jm = e =>
        {};
        this.vK1 = e =>
        {
            e === DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackMainHpStart && this.wxS(this.Wim.MyFighterMaxHp, !0)
        };
        this.LxS = e =>
        {
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewHp, Math.trunc(e))
        };
        this.PxS = e =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlCombineView", Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewOpenData,
            {
                FocusConfigId: e.ItemId,
                AllowCombine: !0,
                FocusUid: e.ItemUid ?? 0,
                UseActData: !0,
                ShowIntoSelf: !0,
                ShowSelfIntoOther: !0
            }))
        };
        this.bxS = () =>
        {
            this.Wim.MyFighterMaxHp > this._xS ? this.DxS(this.Wim.MyFighterMaxHp - this._xS) : this.wxS(this.Wim.MyFighterMaxHp, !1);
            this.AxS()
        };
        this.qQv = () =>
        {
            this.AxS()
        };
        this.QBS = () =>
        {
            0 < this.Wim.FightersServerData.GetCostDelta() && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackCostUp)
        };
        this.qrM = e =>
        {
            this.FrM?.RootUIComp.SetUIActive(!e)
        };
        this.AMo = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlPauseView", DangoBrawlPauseView_1.EDangoBrawlPauseViewFrom.BackpackView)
        };
        this.BxS = () =>
        {
            ControllerHolder_1.ControllerHolder.TutorialController.OpenExclusiveTutorial(301)
        };
        this.dfv = () =>
        {
            var e = this.Wim.InstBase?.e8n ?? 0;
            i = this.Wim.InstBase?.nz0 ?? 0;
            UiManager_1.UiManager.OpenView("DangoBrawlLevelDetailView", Object.assign(new DangoBrawlLevelDetailView_1.DangoBrawlLevelDetailViewOpenData,
            {
                LevelId: e,
                RetryCount: i
            }))
        };
        this.HKC = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlHandBookView")
        };
        this.XTt = () =>
        {
            this.wTv?.TryCancelInteraction()
        };
        this.NrM = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlThreeChooseRecover)
        };
        this.S9v = e =>
        {
            void 0 === this.OAy ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "OnToggleLayer: Layer 为空，忽略切换") : 1 === e ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewEnterLayer); this.xxS(this.OAy)) : this.Lhy(this.OAy)
        };
        this.Xwv = (e, i, t, s) =>
        {
            this.kxS(i, s)
        };
        this.GxS = (e, i, t, s, a, n) =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.ConsumeComposeFirstUnlock && this.lxS?.ShowTips(t)
        };
        this.OxS = () =>
        {
            this.vxS = !0;
            this.qxS()
        };
        this.FxS = () =>
        {
            this.yxS = !0;
            this.qxS();
            this.FrM?.RootUIComp.SetUIActive(!1)
        };
        this.NxS = (e, i) =>
        {
            this.VxS(e, i)
        };
        this.b9v = e =>
        {
            this.HxS();
            this.$pt?.PlaySequencePurely(e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBagLayerIn : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBagLayerOut)
        };
        this.DuM = (e, i) =>
        {
            this.IxS()
        };
        this.Pgt = (e, i) =>
        {
            this.jxS(!0);
            this.WxS(!this.KxS && (e === DangoBrawlDefine_1.EDragSourceKind.Bag || e === DangoBrawlDefine_1.EDragSourceKind.Bench), i);
            this.wTv?.GetInputPlatform() === DangoBrawlDefine_1.EInputPlatform.Mobile && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackTipsIn)
        };
        this.Kgo = () =>
        {
            this.WxS(!1, 0);
            this.jxS(!1)
        };
        this.QxS = () =>
        {
            this.wTv?.GetInputPlatform() === DangoBrawlDefine_1.EInputPlatform.Mobile && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackTipsOut)
        };
        this.vPS = e =>
        {
            switch (e)
            {
                case InteractionStateDefine_1.EInteractionState.Idle:
                    this.jxS(!1), !0 !== this.wTv?.IsDragging && this.WxS(!1, 0);
                    break;
                case InteractionStateDefine_1.EInteractionState.Holding:
                case InteractionStateDefine_1.EInteractionState.Sticky:
                    this.jxS(!0);
                    var i = this.wTv?.GetInteractionFsm().GetPayLoad();
                    t = i?.Visual.Source;
                    t = !this.KxS && (t === DangoBrawlDefine_1.EDragSourceKind.Bag || t === DangoBrawlDefine_1.EDragSourceKind.Bench);
                    this.WxS(t, i?.Visual.ConfigId ?? 0)
            }
        }
    }
    get KxS()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetViewLayerMode() ?? !1
    }
    get Zzl()
    {
        return !0 === this.wTv?.IsDragging || !0 === this.wTv?.IsFsmBlocking
    }
    get XxS()
    {
        return this.HXl
    }
    get YxS()
    {
        return this.txS
    }
    get zxS()
    {
        return this.GetItem(4)
    }
    get JxS()
    {
        return this.GetItem(20)
    }
    get ZxS()
    {
        return this.GetExtendToggle(7)
    }
    get FrM()
    {
        return this.GetButton(36)
    }
    get PPS()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()
    }
    get wTv()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetTouchController()
    }
    get OAy()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetTouchController()?.GetLayerMode()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [4, UE.UIItem], [9, UE.UIItem], [15, UE.UIItem], [3, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent], [7, UE.UIExtendToggle], [11, UE.UIText], [12, UE.UIItem], [13, UE.UIText], [10, UE.UIText], [14, UE.UIItem], [16, UE.UIButtonComponent], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIItem], [8, UE.SpineSkeletonAnimationComponent], [22, UE.UIItem], [23, UE.UIItem], [24, UE.UIItem], [25, UE.UIItem], [26, UE.UIButtonComponent], [27, UE.UIButtonComponent], [28, UE.UIButtonComponent], [29, UE.UIButtonComponent], [30, UE.UIText], [31, UE.UIItem], [32, UE.UIItem], [33, UE.UIItem], [34, UE.UIItem], [35, UE.UIItem], [36, UE.UIButtonComponent]];
        this.BtnBindInfo = [[5;
this.dfv], [6;
this.HKC], [7;
this.S9v], [16;
this.XTt], [36;
this.NrM]]
    }
    async OnBeforeStartAsync()
    {
        var e;
        i = this.OpenParam;
        void 0 !== i && (this.Wim = i, await Promise.all([this.gfv();
this._Tv();
this.uTv();
this.CreateBackpackPanel();
this.CreateItemTips();
this.ekS();
this.tkS();
this.CreateRoleSpine();
this.EdC();
this.ikS()]); this.Lio(); this.k0y(); this.rkS(); this.okS(); this.M9v(); i = this.GetItem(17).GetUIWorldPosition(); e = this.GetItem(18).GetUIWorldPosition(); this.HXl?.SetItemTips(this.X8u); this.txS?.SetItemTips(this.X8u); this.exS?.SetItemTips(this.X8u); this.HXl?.SetOffsetY(i.Z); this.txS?.SetOffsetY(e.Z); this.exS?.SetOffsetY(i.Z); this.yWe())
    }
    OnStart()
    {
        this.PPS?.RegisterBackpackView(this);
        this.nkS();
        this.skS();
        this.akS();
        this.Dhy()
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildVisible(0, 18, !0)
    }
    OnBeforeHide()
    {
        ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildVisible(0, 18, !1)
    }
    OnBeforeDestroy()
    {
        this.PPS?.UnregisterBackpackView(this);
        this.SWe();
        this.TxS();
        this.CancelLoadRoleSpine();
        this.hkS();
        this.jyr();
        this.lkS();
        this._kS();
        this.E9v()
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragWillBegin; this.DuM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay; this.QxS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.vPS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.b9v), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.ExS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.NxS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.GxS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFighterAttrChanged; this.bxS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlActiveEventsUpdated; this.OxS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed; this.FxS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.qQv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.QBS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlThreeChooseStateChanged; this.qrM)
    }
    SWe()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragWillBegin; this.DuM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay; this.QxS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.vPS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.b9v), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.ExS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.NxS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.GxS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFighterAttrChanged; this.bxS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlActiveEventsUpdated; this.OxS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed; this.FxS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.qQv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.QBS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlThreeChooseStateChanged; this.qrM)
    }
    GetBenchHitItem()
    {
        return this.txS?.HitItem
    }
    GetBagHitItem()
    {
        return this.HXl?.HitItem
    }
    GetShopHitItem()
    {
        return this.exS?.HitItem
    }
    GetShopGoldItem()
    {
        return this.exS?.GetGoldItem()
    }
    GetFirstCombineItemRootItem()
    {
        return this.HXl?.GetFirstCombineItemRootItem()
    }
    IsFightBtnInteractive()
    {
        return this.ZBS?.IsFightBtnInteractive() ?? !1
    }
    ClickFightBtn()
    {
        this.ZBS?.ClickFight()
    }
    async gfv()
    {
        var e = new DangoBrawlBackpackFight_1.DangoBrawlBackpackFight;
        await (this.ZBS = e).CreateThenShowByActorAsync(this.GetItem(14).GetOwner(); this.Wim)
    }
    async _Tv()
    {
        var e = new DangoBrawlPnlShop_1.DangoBrawlPnlShop;
        (this.exS = e).SetRootSequencePlayer(this.$pt), await e.CreateThenShowByActorAsync(this.GetItem(0).GetOwner(); this.Wim)
    }
    async uTv()
    {
        var e = new DangoBrawlPnlBench_1.DangoBrawlPnlBench;
        (this.txS = e).SetGridSize(DangoBrawlDefine_1.DangoBrawlConst.GridSize);
        e.SetBagTemplate(this.GetItem(23));
        e.SetBagItemTemplate(this.GetItem(24)), await e.CreateThenShowByActorAsync(this.GetItem(1).GetOwner(); this.Wim)
    }
    async CreateBackpackPanel()
    {
        var e = new DangoBrawlPnlBackpack_1.DangoBrawlPnlBackpack;
        (this.HXl = e).SetGridSize(DangoBrawlDefine_1.DangoBrawlConst.GridSize);
        e.SetBagTemplate(this.GetItem(23));
        e.SetBagItemTemplate(this.GetItem(24)), await e.CreateThenShowByActorAsync(this.GetItem(2).GetOwner(); this.Wim)
    }
    async CreateItemTips()
    {
        var e = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        this.X8u = e;
        this.X8u.SetMaskAttach(this.GetButton(16));
        this.X8u.OnCombineInfoClick = this.PxS, await e.CreateThenShowByActorAsync(this.GetItem(19).GetOwner());
        this.X8u.SetTipsVisible(!1)
    }
    async ekS()
    {
        var e = new DangoBrawlAchievementTips_1.DangoBrawlAchievementTips;
        i = (this.lxS = e; this.GetItem(21));
        void 0 === i ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "CreateAchievementTips 失败：AchievementTips 组件未注册或蓝图缺失") : await e.CreateThenShowByActorAsync(i.GetOwner())
    }
    async tkS()
    {
        var e = new DangoBrawlEventInfoPanel_1.DangoBrawlEventInfoPanel;
        await (this.ixS = e).CreateThenShowByActorAsync(this.GetItem(22).GetOwner());
        e.SetUiActive(!1)
    }
    async EdC()
    {
        var e = new PopupCaptionItem_1.PopupCaptionItem;
        (this.lqe = e).SetCloseCallBack(this.AMo);
        e.SetHelpCallBack(this.BxS), await e.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    async ikS()
    {
        var e = new DangoBrawlBackpackOccupationBtnItem_1.DangoBrawlBackpackOccupationBtnItem;
        i = (await (this.BtnRoleOccupation = e).CreateThenShowByActorAsync(this.GetItem(35).GetOwner()); this.Wim.GetRoleId());
        i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(i);
        e.Refresh(i.OccupationId)
    }
    async CreateRoleSpine()
    {
        this.CancelLoadRoleSpine();
        var e, i;
        t = this.Wim.GetRoleId();
        t <= 0 || void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(t)) && t.SpineAtlasPath && t.SpineSkeletonDataPath && void 0 !== (e = this.GetSpine(8)) && e.IsValid() && (i = new LoadAsyncPromise_1.LoadAsyncPromise(t.SpineAtlasPath, UE.SpineAtlasAsset); t = new LoadAsyncPromise_1.LoadAsyncPromise(t.SpineSkeletonDataPath, UE.SpineSkeletonDataAsset); this.U4C = i; this.SxS = t; i = await i.Promise; t = await t.Promise, void 0 !== i) && void 0 !== t && e.IsValid() && (e.Atlas = i; e.SkeletonData = t; this.U4C = void 0; this.SxS = void 0; e.SetAnimation(0, DangoBrawlDefine_1.EDangoBrawlRoleSpineAnim.FightIdleLeft, !0))
    }
    CancelLoadRoleSpine()
    {
        void 0 !== this.U4C && (this.U4C.CancelAsyncLoad(); this.U4C = void 0), void 0 !== this.SxS && (this.SxS.CancelAsyncLoad(); this.SxS = void 0)
    }
    Lio()
    {
        this.jyr();
        var e = this.GetRootItem();
        void 0 !== e && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(e); this.$pt.BindOnStartSequenceEvent(this.$jm); this.$pt.BindOnEndSequenceEvent(this.vK1); this.CxS = new LguiFloatTween_1.LguiFloatTween; this.CxS.SetCurrentEase(12); this.CxS.BindUpdateTween(this.LxS))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0;
        this.CxS?.Destroy();
        this.CxS = void 0;
        this.pxS?.Destroy();
        this.pxS = void 0
    }
    okS()
    {
        this.hkS();
        this.mxS = new DangoBrawlBackpackTalkController_1.DangoBrawlBackpackTalkController;
        this.mxS.Init(this.Wim; this.GetItem(9); this.GetText(10); this.Wim.InstBase?.Q6n ?? 0; this.$pt; this.GetSpine(8))
    }
    hkS()
    {
        this.mxS?.Destroy();
        this.mxS = void 0
    }
    skS()
    {
        var e = this.Wim.FightersServerData.GetMaxHpDelta();
        this.GetItem(12)?.SetUIActive(!1);
        this.wxS(this.Wim.MyFighterMaxHp - e, !1), 0 < e && this.DxS(e)
    }
    nkS()
    {
        this.uxS = this.ukS()
    }
    HxS()
    {
        var e = this.Zzl || this.KxS;
        this.ZBS?.SetFightBtnInteractive(!e);
        this.exS?.SetRefreshBtnInteractive(!e);
        this.HXl?.SetCombineActive(!e)
    }
    mLM()
    {
        var e = this.Zzl;
        i = e ? this.$xS() : void 0;
        this.HXl?.SetDragOtherVisualState(e, i);
        this.txS?.SetDragOtherVisualState(e, i)
    }
    wxS(e; i = !1)
    {
        i && this._xS !== e ? this.CxS?.PlayTween(this._xS, e, DangoBrawlDefine_1.DangoBrawlConst.HpAddTipsValTweenDuring) : (this.CxS?.KillTween(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewHp, e));
        this._xS = e
    }
    DxS(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewHpAdd, e);
        this.GetItem(12)?.SetUIActive(0 < e), 0 < e && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackMainHpStart)
    }
    AxS()
    {
        var e = this.ukS();
        e !== this.uxS && (this.uxS = e; this.$pt?.PlaySequencePurely(e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackOverweightIn : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackOverweightOut))
    }
    jxS(e)
    {
        this.zxS?.SetUIActive(!e);
        this.lqe?.SetUiActive(!e);
        this.ZxS?.GetRootComponent()?.SetUIActive(!e);
        this.BtnRoleOccupation?.SetUiActive(!e);
        this.HxS();
        this.mLM()
    }
    $xS()
    {
        var e = this.wTv?.DraggingVisual ?? this.wTv?.GetInteractionFsm().GetPayLoad()?.Visual;
        if (void 0 !== e)
        {
            var i = new Set([e.SourceUid]);
            for (const s of e.Followers)
            {
                var t = s.View.MyUid;
                0 < t && i.add(t)
            }
            return i
        }
    }
    M9v()
    {
        var e;
        void 0 === this.wTv ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "WireTouchController: TouchController 为空，商店交互将失效") : (this.wTv.SetDragLayer(this.JxS), void 0 !== (e = this.GetItem(23)) && this.PPS?.SetProxyTemplate(DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag, e), void 0 !== (e = this.GetItem(24)) && this.PPS?.SetProxyTemplate(DangoBrawlDefine_1.EDangoBrawlTemplateType.Item, e), void 0 !== (e = this.GetBagHitItem()) && void 0 !== this.HXl && (this.wTv.RegisterDropZone(Object.assign(new DangoBrawlInterface_1.DangoBrawlDropZone,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Bag,
            HitItem: e,
            BagExtra: this.HXl
        })); this.PPS?.RegisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bag; this.HXl)); e = this.GetBenchHitItem(), void 0 !== this.txS && void 0 !== e && (this.wTv.RegisterDropZone(Object.assign(new DangoBrawlInterface_1.DangoBrawlDropZone,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Bench,
            HitItem: e,
            BenchExtra: this.txS
        })); this.PPS?.RegisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bench; this.txS)), void 0 !== (e = this.GetShopHitItem()) && this.wTv.RegisterDropZone(Object.assign(new DangoBrawlInterface_1.DangoBrawlDropZone,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Shop,
            HitItem: e
        })))
    }
    E9v()
    {
        this.PPS?.UnregisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bench);
        this.PPS?.UnregisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        this.wTv?.UnregisterDropZone(DangoBrawlDefine_1.EDragTargetKind.Bench);
        this.wTv?.UnregisterDropZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        this.wTv?.UnregisterDropZone(DangoBrawlDefine_1.EDragTargetKind.Shop);
        this.wTv?.SetDragLayer(void 0)
    }
    ukS()
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetDisplayCost() ?? 0;
        return (this.Wim.FightersServerData.GetSelfFighter()?.Cost ?? 0) < e
    }
    WxS(e, i)
    {
        this.exS?.UpdateSellPanelInfo(i), e !== this.cxS && (this.cxS = e; this.$pt?.PlaySequencePurely(e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackGrabsellin : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackGrabsellOut))
    }
    IxS()
    {
        this.TxS();
        this.axS = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.MxS(ETipsReason.Hover, !1)
    }
    RxS()
    {
        this.TxS();
        this.hxS = TimerSystem_1.TimerSystem.Delay(e =>
        {
            this.hxS = void 0;
            this.axS = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
            this.MxS(ETipsReason.Hover, !1)
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    TxS()
    {
        this.hxS?.Remove();
        this.hxS = void 0
    }
    xxS(e)
    {
        e.TryEnter() || this.ZxS?.SetToggleState(0, !1)
    }
    async Lhy(e)
    {
        await e.TryExit() || this.ZxS?.SetToggleState(1, !1)
    }
    BeginSellCoinHold()
    {
        return this.exS?.BeginSellCoinHold() ?? 0
    }
    BeginGiveCoinHold()
    {
        return this.exS?.BeginCoinHoldWithFlush() ?? 0
    }
    SetSellRaycastActive(e)
    {
        this.exS?.SetSellRaycastActive(e)
    }
    CancelSell(e)
    {
        this.exS?.EndSellCoinHold(e, !1)
    }
    FlushCoinHold(e)
    {
        this.exS?.EndSellCoinHold(e, !0)
    }
    rkS()
    {
        this.wTv?.GetInputPlatform() !== DangoBrawlDefine_1.EInputPlatform.Mobile && (this.fxS = new DangoBrawlBackpackHotKeyProxy_1.DangoBrawlBackpackHotKeyProxy(this.GetItem(31)); this.fxS.Start())
    }
    k0y()
    {
        this.gxS = new DangoBrawlBackpackOptionProxy_1.DangoBrawlBackpackOptionProxy(this.Wim; this.GetItem(25); this.GetButton(26); this.GetButton(27); this.GetButton(28); this.GetButton(29); this.GetText(30));
        this.gxS.Start()
    }
    lkS()
    {
        this.gxS?.Destroy();
        this.gxS = void 0
    }
    _kS()
    {
        this.fxS?.Destroy();
        this.fxS = void 0
    }
    Dhy()
    {
        this.gxS?.RefreshOptionButtons()
    }
    VxS(e, i)
    {
        switch (e)
        {
            case DangoBrawlDefine_1.EBagOpKind.BagToBench:
                this.ckS(i; this.XxS; this.YxS);
                break;
            case DangoBrawlDefine_1.EBagOpKind.BenchToBag:
                this.ckS(i; this.YxS; this.XxS)
        }
    }
    kxS(e, i)
    {
        var t = this.PPS?.ConsumePendingProxy(e);
        t instanceof ProxyVisual_1.ProxyVisual && (i = i ? this.YxS : this.XxS, void 0 === (e = this.dkS(e, i)) ? t.Destroy() : (t = t.DetachInnerPanel(), i?.AcceptPanel(t, e)))
    }
    ckS(e, i, t)
    {
        var i = i?.DetachPanel(e);
        s = this.dkS(e, t);
        void 0 !== i && void 0 !== s ? t?.AcceptPanel(i, s) : !0 !== t?.TryRefreshPanel(e) && t?.FallbackAddItemPanel(e)
    }
    dkS(e, i)
    {
        return i === this.XxS ? this.Wim.BagpackData?.GetItem(e) : i === this.YxS ? this.Wim.BenchData?.GetItem(e) : void 0
    }
    MxS(e, i)
    {
        this.rxS = i ? this.rxS | e : this.rxS & ~e, 0 != (this.rxS & ETipsReason.Selected) ? this.gkS(this.oxS; this.sxS, DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected) : 0 != (this.rxS & ETipsReason.Hover) ? this.gkS(this.nxS; this.axS, DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Hover) : this.X8u?.SetTipsVisible(!1)
    }
    gkS(e, i, t)
    {
        if (i <= 0) this.X8u?.SetTipsVisible(!1);
        else switch (e)
        {
            case DangoBrawlDefine_1.EDragSourceKind.Bag:
                this.HXl?.RefreshItemTips(i, t);
                break;
            case DangoBrawlDefine_1.EDragSourceKind.Bench:
                this.txS?.RefreshItemTips(i, t);
                break;
            case DangoBrawlDefine_1.EDragSourceKind.Shop:
                this.exS?.RefreshItemTips(i, t);
                break;
            default:
                this.X8u?.SetTipsVisible(!1)
        }
    }
    qxS()
    {
        this.vxS && this.yxS && (this.vxS = !1; this.yxS = !1; this.fkS())
    }
    async fkS()
    {
        await this.akS();
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetLastEventSelectIndex() ?? -1;
        await this.CkS(e)
    }
    async akS()
    {
        var e = this.Wim.InstBase?.hz0;
        void 0 === e || 0 === e.length ? this.ixS?.SetUiActive(!1) : (this.ixS?.SetUiActive(!0), await this.ixS.Refresh([...e]))
    }
    async CkS(e)
    {
        if (!(e < 0))
        {
            const a = this.GetItem(32 + e);
            e = a?.GetParentAsUIItem();
            if (void 0 !== a && a.IsValid() && void 0 !== e && e.IsValid())
            {
                var i = this.ixS;
                if (void 0 === i) a.SetUIActive(!1);
                else
                {
                    var t = this.Wim.InstBase?.hz0;
                    if (void 0 === t || 0 === t.length) a.SetUIActive(!1);
                    else
                    {
                        t = t[t.length - 1];
                        i = i.GetLatestEventIconAbsPos(t);
                        if (void 0 === i) a.SetUIActive(!1);
                        else
                        {
                            var [t, i] = i;
                            e = e.GetLGUISpaceAbsolutePosition();
                            s = a.GetLGUISpaceAbsolutePosition();
                            const n = s.X - e.X;
                            r = s.Y - e.Y;
                            h = t.X - e.X;
                            o = t.Y - e.Y;
                            _ = (a.SetUIActive(!0); this.$pt?.PlaySequencePurely(0 === i ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackEventGL : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackEventGR); this.pxS?.Destroy(); this.pxS = new LguiFloatTween_1.LguiFloatTween, new CustomPromise_1.CustomPromise);
                            this.pxS.BindUpdateTween(e =>
                            {
                                a.IsValid() && a.SetUIRelativeLocation(new UE.Vector(n + (h - n) * e, r + (o - r) * e, 0))
                            });
                            this.pxS.BindCompleteTween(() =>
                            {
                                a.SetUIActive(!1);
                                _.SetResult(void 0)
                            });
                            this.pxS.PlayTween(0, 1, DangoBrawlDefine_1.DangoBrawlConst.EventChooseFlyDuration), await _.Promise
                        }
                    }
                }
            }
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        if (2 === e.length && "StoreItem" === e[0])
        {
            var i = Number.parseInt(e[1], 10);
            if (!Number.isNaN(i)) return void 0 !== (i = this.exS?.GetGoodsSlotRootItem(i - 1)) ? [i, i] : void 0
        }
        if (2 === e.length && "CombineItem" === e[0])
        {
            var i = Number.parseInt(e[1], 10);
            if (!Number.isNaN(i)) return void 0 !== (i = this.HXl?.GetCombineItemRootItem(i - 1)) ? [i, i] : void 0
        }
        if (2 === e.length && "Bag" === e[0])
        {
            i = Number.parseInt(e[1], 10);
            if (!Number.isNaN(i)) return void 0 !== (i = this.HXl?.GetBagRootItem(i - 1)) ? [i, i] : void 0
        }
        return 1 === e.length && "FirstWeaponWeight" === e[0] && void 0 !== (i = this.HXl?.GetFirstWeaponWeightRootItem()) ? [i, i] : void 0
    }
}
exports.DangoBrawlBackpackView = DangoBrawlBackpackView;
//# sourceMappingURL=DangoBrawlBackpackView.js.map
