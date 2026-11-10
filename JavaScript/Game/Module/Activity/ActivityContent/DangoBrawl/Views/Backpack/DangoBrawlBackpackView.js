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
        this.R$S = void 0;
        this.w$S = void 0;
        this.L$S = void 0;
        this.HXl = void 0;
        this.X8u = void 0;
        this.P$S = void 0;
        this.BtnRoleOccupation = void 0;
        this.b$S = void 0;
        this.D$S = void 0;
        this.A$S = void 0;
        this.U$S = 0;
        this.B$S = 0;
        this.x$S = void 0;
        this.k$S = void 0;
        this.G$S = 0;
        this.O$S = !1;
        this.q$S = !1;
        this.N$S = void 0;
        this.$pt = void 0;
        this.lqe = void 0;
        this.V$S = void 0;
        this.H$S = void 0;
        this.j$S = void 0;
        this.$$S = void 0;
        this.W$S = !1;
        this.K$S = !1;
        this.U4C = void 0;
        this.Q$S = void 0;
        this.tm = () =>
        {
            var e = this.wTv?.GetContext().GetSelection();
            void 0 !== e && 0 < e.Id ? (this.D$S = e.Source; this.U$S = e.Id; this.X$S(ETipsReason.Selected, !0)) : (this.U$S = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId; this.X$S(ETipsReason.Selected, !1))
        };
        this.Y$S = (e, i) =>
        {
            this.Zzl ? this.z$S() : 0 < e ? (this.J$S(); this.A$S = i; this.B$S = e; this.X$S(ETipsReason.Hover, !0)) : this.Z$S()
        };
        this.$jm = e =>
        {};
        this.vK1 = e =>
        {
            e === DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackMainHpStart && this.eWS(this.Wim.MyFighterMaxHp, !0)
        };
        this.tWS = e =>
        {
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewHp, Math.trunc(e))
        };
        this.iWS = e =>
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
        this.rWS = () =>
        {
            this.Wim.MyFighterMaxHp > this.G$S ? this.oWS(this.Wim.MyFighterMaxHp - this.G$S) : this.eWS(this.Wim.MyFighterMaxHp, !1);
            this.nWS()
        };
        this.mXv = () =>
        {
            this.nWS()
        };
        this.S$S = () =>
        {
            0 < this.Wim.FightersServerData.GetCostDelta() && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackCostUp)
        };
        this.ayM = e =>
        {
            this.hyM?.RootUIComp.SetUIActive(!e)
        };
        this.AMo = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlPauseView", DangoBrawlPauseView_1.EDangoBrawlPauseViewFrom.BackpackView)
        };
        this.aWS = () =>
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
        this.lyM = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlThreeChooseRecover)
        };
        this.S9v = e =>
        {
            void 0 === this.uOy ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "OnToggleLayer: Layer 为空，忽略切换") : 1 === e ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewEnterLayer); this.hWS(this.uOy)) : this.b1y(this.uOy)
        };
        this.Xwv = (e, i, t, s) =>
        {
            this.lWS(i, s)
        };
        this._WS = (e, i, t, s, a, n) =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.ConsumeComposeFirstUnlock && this.k$S?.ShowTips(t)
        };
        this.uWS = () =>
        {
            this.W$S = !0;
            this.cWS()
        };
        this.dWS = () =>
        {
            this.K$S = !0;
            this.cWS();
            this.hyM?.RootUIComp.SetUIActive(!1)
        };
        this.mWS = (e, i) =>
        {
            this.gWS(e, i)
        };
        this.b9v = e =>
        {
            this.fWS();
            this.$pt?.PlaySequencePurely(e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBagLayerIn : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBagLayerOut)
        };
        this._bM = (e, i) =>
        {
            this.z$S()
        };
        this.Pgt = (e, i) =>
        {
            this.CWS(!0);
            this.vWS(!this.yWS && (e === DangoBrawlDefine_1.EDragSourceKind.Bag || e === DangoBrawlDefine_1.EDragSourceKind.Bench), i);
            this.wTv?.GetInputPlatform() === DangoBrawlDefine_1.EInputPlatform.Mobile && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackTipsIn)
        };
        this.Kgo = () =>
        {
            this.vWS(!1, 0);
            this.CWS(!1)
        };
        this.SWS = () =>
        {
            this.wTv?.GetInputPlatform() === DangoBrawlDefine_1.EInputPlatform.Mobile && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackTipsOut)
        };
        this.W6S = e =>
        {
            switch (e)
            {
                case InteractionStateDefine_1.EInteractionState.Idle:
                    this.CWS(!1), !0 !== this.wTv?.IsDragging && this.vWS(!1, 0);
                    break;
                case InteractionStateDefine_1.EInteractionState.Holding:
                case InteractionStateDefine_1.EInteractionState.Sticky:
                    this.CWS(!0);
                    var i = this.wTv?.GetInteractionFsm().GetPayLoad();
                    t = i?.Visual.Source;
                    t = !this.yWS && (t === DangoBrawlDefine_1.EDragSourceKind.Bag || t === DangoBrawlDefine_1.EDragSourceKind.Bench);
                    this.vWS(t, i?.Visual.ConfigId ?? 0)
            }
        }
    }
    get yWS()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetViewLayerMode() ?? !1
    }
    get Zzl()
    {
        return !0 === this.wTv?.IsDragging || !0 === this.wTv?.IsFsmBlocking
    }
    get MWS()
    {
        return this.HXl
    }
    get EWS()
    {
        return this.L$S
    }
    get IWS()
    {
        return this.GetItem(4)
    }
    get TWS()
    {
        return this.GetItem(20)
    }
    get RWS()
    {
        return this.GetExtendToggle(7)
    }
    get hyM()
    {
        return this.GetButton(36)
    }
    get i8S()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetViewRegistry()
    }
    get wTv()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetTouchController()
    }
    get uOy()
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
this.lyM]]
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
this.wWS();
this.LWS();
this.CreateRoleSpine();
this.EdC();
this.PWS()]); this.Lio(); this.fMy(); this.bWS(); this.DWS(); this.M9v(); i = this.GetItem(17).GetUIWorldPosition(); e = this.GetItem(18).GetUIWorldPosition(); this.HXl?.SetItemTips(this.X8u); this.L$S?.SetItemTips(this.X8u); this.w$S?.SetItemTips(this.X8u); this.HXl?.SetOffsetY(i.Z); this.L$S?.SetOffsetY(e.Z); this.w$S?.SetOffsetY(i.Z); this.yWe())
    }
    OnStart()
    {
        this.i8S?.RegisterBackpackView(this);
        this.AWS();
        this.UWS();
        this.BWS();
        this.U1y()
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
        this.i8S?.UnregisterBackpackView(this);
        this.SWe();
        this.J$S();
        this.CancelLoadRoleSpine();
        this.xWS();
        this.jyr();
        this.kWS();
        this.GWS();
        this.E9v()
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragWillBegin; this._bM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay; this.SWS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.W6S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.b9v), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.Y$S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.mWS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this._WS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFighterAttrChanged; this.rWS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlActiveEventsUpdated; this.uWS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed; this.dWS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.S$S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlThreeChooseStateChanged; this.ayM)
    }
    SWe()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragWillBegin; this._bM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay; this.SWS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.W6S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.b9v), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.Y$S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.mWS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this._WS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFighterAttrChanged; this.rWS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlActiveEventsUpdated; this.uWS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed; this.dWS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.S$S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlThreeChooseStateChanged; this.ayM)
    }
    GetBenchHitItem()
    {
        return this.L$S?.HitItem
    }
    GetBagHitItem()
    {
        return this.HXl?.HitItem
    }
    GetShopHitItem()
    {
        return this.w$S?.HitItem
    }
    GetShopGoldItem()
    {
        return this.w$S?.GetGoldItem()
    }
    GetFirstCombineItemRootItem()
    {
        return this.HXl?.GetFirstCombineItemRootItem()
    }
    IsFightBtnInteractive()
    {
        return this.R$S?.IsFightBtnInteractive() ?? !1
    }
    ClickFightBtn()
    {
        this.R$S?.ClickFight()
    }
    async gfv()
    {
        var e = new DangoBrawlBackpackFight_1.DangoBrawlBackpackFight;
        await (this.R$S = e).CreateThenShowByActorAsync(this.GetItem(14).GetOwner(); this.Wim)
    }
    async _Tv()
    {
        var e = new DangoBrawlPnlShop_1.DangoBrawlPnlShop;
        (this.w$S = e).SetRootSequencePlayer(this.$pt), await e.CreateThenShowByActorAsync(this.GetItem(0).GetOwner(); this.Wim)
    }
    async uTv()
    {
        var e = new DangoBrawlPnlBench_1.DangoBrawlPnlBench;
        (this.L$S = e).SetGridSize(DangoBrawlDefine_1.DangoBrawlConst.GridSize);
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
        this.X8u.OnCombineInfoClick = this.iWS, await e.CreateThenShowByActorAsync(this.GetItem(19).GetOwner());
        this.X8u.SetTipsVisible(!1)
    }
    async wWS()
    {
        var e = new DangoBrawlAchievementTips_1.DangoBrawlAchievementTips;
        i = (this.k$S = e; this.GetItem(21));
        void 0 === i ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "CreateAchievementTips 失败：AchievementTips 组件未注册或蓝图缺失") : await e.CreateThenShowByActorAsync(i.GetOwner())
    }
    async LWS()
    {
        var e = new DangoBrawlEventInfoPanel_1.DangoBrawlEventInfoPanel;
        await (this.P$S = e).CreateThenShowByActorAsync(this.GetItem(22).GetOwner());
        e.SetUiActive(!1)
    }
    async EdC()
    {
        var e = new PopupCaptionItem_1.PopupCaptionItem;
        (this.lqe = e).SetCloseCallBack(this.AMo);
        e.SetHelpCallBack(this.aWS), await e.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    async PWS()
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
        t <= 0 || void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(t)) && t.SpineAtlasPath && t.SpineSkeletonDataPath && void 0 !== (e = this.GetSpine(8)) && e.IsValid() && (i = new LoadAsyncPromise_1.LoadAsyncPromise(t.SpineAtlasPath, UE.SpineAtlasAsset); t = new LoadAsyncPromise_1.LoadAsyncPromise(t.SpineSkeletonDataPath, UE.SpineSkeletonDataAsset); this.U4C = i; this.Q$S = t; i = await i.Promise; t = await t.Promise, void 0 !== i) && void 0 !== t && e.IsValid() && (e.Atlas = i; e.SkeletonData = t; this.U4C = void 0; this.Q$S = void 0; e.SetAnimation(0, DangoBrawlDefine_1.EDangoBrawlRoleSpineAnim.FightIdleLeft, !0))
    }
    CancelLoadRoleSpine()
    {
        void 0 !== this.U4C && (this.U4C.CancelAsyncLoad(); this.U4C = void 0), void 0 !== this.Q$S && (this.Q$S.CancelAsyncLoad(); this.Q$S = void 0)
    }
    Lio()
    {
        this.jyr();
        var e = this.GetRootItem();
        void 0 !== e && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(e); this.$pt.BindOnStartSequenceEvent(this.$jm); this.$pt.BindOnEndSequenceEvent(this.vK1); this.j$S = new LguiFloatTween_1.LguiFloatTween; this.j$S.SetCurrentEase(12); this.j$S.BindUpdateTween(this.tWS))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0;
        this.j$S?.Destroy();
        this.j$S = void 0;
        this.$$S?.Destroy();
        this.$$S = void 0
    }
    DWS()
    {
        this.xWS();
        this.N$S = new DangoBrawlBackpackTalkController_1.DangoBrawlBackpackTalkController;
        this.N$S.Init(this.Wim; this.GetItem(9); this.GetText(10); this.Wim.InstBase?.Q6n ?? 0; this.$pt; this.GetSpine(8))
    }
    xWS()
    {
        this.N$S?.Destroy();
        this.N$S = void 0
    }
    UWS()
    {
        var e = this.Wim.FightersServerData.GetMaxHpDelta();
        this.GetItem(12)?.SetUIActive(!1);
        this.eWS(this.Wim.MyFighterMaxHp - e, !1), 0 < e && this.oWS(e)
    }
    AWS()
    {
        this.O$S = this.OWS()
    }
    fWS()
    {
        var e = this.Zzl || this.yWS;
        this.R$S?.SetFightBtnInteractive(!e);
        this.w$S?.SetRefreshBtnInteractive(!e);
        this.HXl?.SetCombineActive(!e)
    }
    P$M()
    {
        var e = this.Zzl;
        i = e ? this.pWS() : void 0;
        this.HXl?.SetDragOtherVisualState(e, i);
        this.L$S?.SetDragOtherVisualState(e, i)
    }
    eWS(e; i = !1)
    {
        i && this.G$S !== e ? this.j$S?.PlayTween(this.G$S, e, DangoBrawlDefine_1.DangoBrawlConst.HpAddTipsValTweenDuring) : (this.j$S?.KillTween(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewHp, e));
        this.G$S = e
    }
    oWS(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewHpAdd, e);
        this.GetItem(12)?.SetUIActive(0 < e), 0 < e && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackMainHpStart)
    }
    nWS()
    {
        var e = this.OWS();
        e !== this.O$S && (this.O$S = e; this.$pt?.PlaySequencePurely(e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackOverweightIn : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackOverweightOut))
    }
    CWS(e)
    {
        this.IWS?.SetUIActive(!e);
        this.lqe?.SetUiActive(!e);
        this.RWS?.GetRootComponent()?.SetUIActive(!e);
        this.BtnRoleOccupation?.SetUiActive(!e);
        this.fWS();
        this.P$M()
    }
    pWS()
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
        void 0 === this.wTv ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "WireTouchController: TouchController 为空，商店交互将失效") : (this.wTv.SetDragLayer(this.TWS), void 0 !== (e = this.GetItem(23)) && this.i8S?.SetProxyTemplate(DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag, e), void 0 !== (e = this.GetItem(24)) && this.i8S?.SetProxyTemplate(DangoBrawlDefine_1.EDangoBrawlTemplateType.Item, e), void 0 !== (e = this.GetBagHitItem()) && void 0 !== this.HXl && (this.wTv.RegisterDropZone(Object.assign(new DangoBrawlInterface_1.DangoBrawlDropZone,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Bag,
            HitItem: e,
            BagExtra: this.HXl
        })); this.i8S?.RegisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bag; this.HXl)); e = this.GetBenchHitItem(), void 0 !== this.L$S && void 0 !== e && (this.wTv.RegisterDropZone(Object.assign(new DangoBrawlInterface_1.DangoBrawlDropZone,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Bench,
            HitItem: e,
            BenchExtra: this.L$S
        })); this.i8S?.RegisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bench; this.L$S)), void 0 !== (e = this.GetShopHitItem()) && this.wTv.RegisterDropZone(Object.assign(new DangoBrawlInterface_1.DangoBrawlDropZone,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Shop,
            HitItem: e
        })))
    }
    E9v()
    {
        this.i8S?.UnregisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bench);
        this.i8S?.UnregisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        this.wTv?.UnregisterDropZone(DangoBrawlDefine_1.EDragTargetKind.Bench);
        this.wTv?.UnregisterDropZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        this.wTv?.UnregisterDropZone(DangoBrawlDefine_1.EDragTargetKind.Shop);
        this.wTv?.SetDragLayer(void 0)
    }
    OWS()
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetDisplayCost() ?? 0;
        return (this.Wim.FightersServerData.GetSelfFighter()?.Cost ?? 0) < e
    }
    vWS(e, i)
    {
        this.w$S?.UpdateSellPanelInfo(i), e !== this.q$S && (this.q$S = e; this.$pt?.PlaySequencePurely(e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackGrabsellin : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackGrabsellOut))
    }
    z$S()
    {
        this.J$S();
        this.B$S = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.X$S(ETipsReason.Hover, !1)
    }
    Z$S()
    {
        this.J$S();
        this.x$S = TimerSystem_1.TimerSystem.Delay(e =>
        {
            this.x$S = void 0;
            this.B$S = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
            this.X$S(ETipsReason.Hover, !1)
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    J$S()
    {
        this.x$S?.Remove();
        this.x$S = void 0
    }
    hWS(e)
    {
        e.TryEnter() || this.RWS?.SetToggleState(0, !1)
    }
    async b1y(e)
    {
        await e.TryExit() || this.RWS?.SetToggleState(1, !1)
    }
    BeginSellCoinHold()
    {
        return this.w$S?.BeginSellCoinHold() ?? 0
    }
    BeginGiveCoinHold()
    {
        return this.w$S?.BeginCoinHoldWithFlush() ?? 0
    }
    SetSellRaycastActive(e)
    {
        this.w$S?.SetSellRaycastActive(e)
    }
    CancelSell(e)
    {
        this.w$S?.EndSellCoinHold(e, !1)
    }
    FlushCoinHold(e)
    {
        this.w$S?.EndSellCoinHold(e, !0)
    }
    bWS()
    {
        this.wTv?.GetInputPlatform() !== DangoBrawlDefine_1.EInputPlatform.Mobile && (this.H$S = new DangoBrawlBackpackHotKeyProxy_1.DangoBrawlBackpackHotKeyProxy(this.GetItem(31)); this.H$S.Start())
    }
    fMy()
    {
        this.V$S = new DangoBrawlBackpackOptionProxy_1.DangoBrawlBackpackOptionProxy(this.Wim; this.GetItem(25); this.GetButton(26); this.GetButton(27); this.GetButton(28); this.GetButton(29); this.GetText(30));
        this.V$S.Start()
    }
    kWS()
    {
        this.V$S?.Destroy();
        this.V$S = void 0
    }
    GWS()
    {
        this.H$S?.Destroy();
        this.H$S = void 0
    }
    U1y()
    {
        this.V$S?.RefreshOptionButtons()
    }
    gWS(e, i)
    {
        switch (e)
        {
            case DangoBrawlDefine_1.EBagOpKind.BagToBench:
                this.qWS(i; this.MWS; this.EWS);
                break;
            case DangoBrawlDefine_1.EBagOpKind.BenchToBag:
                this.qWS(i; this.EWS; this.MWS)
        }
    }
    lWS(e, i)
    {
        var t = this.i8S?.ConsumePendingProxy(e);
        t instanceof ProxyVisual_1.ProxyVisual && (i = i ? this.EWS : this.MWS, void 0 === (e = this.FWS(e, i)) ? t.Destroy() : (t = t.DetachInnerPanel(), i?.AcceptPanel(t, e)))
    }
    qWS(e, i, t)
    {
        var i = i?.DetachPanel(e);
        s = this.FWS(e, t);
        void 0 !== i && void 0 !== s ? t?.AcceptPanel(i, s) : !0 !== t?.TryRefreshPanel(e) && t?.FallbackAddItemPanel(e)
    }
    FWS(e, i)
    {
        return i === this.MWS ? this.Wim.BagpackData?.GetItem(e) : i === this.EWS ? this.Wim.BenchData?.GetItem(e) : void 0
    }
    X$S(e, i)
    {
        this.b$S = i ? this.b$S | e : this.b$S & ~e, 0 != (this.b$S & ETipsReason.Selected) ? this.VWS(this.D$S; this.U$S, DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected) : 0 != (this.b$S & ETipsReason.Hover) ? this.VWS(this.A$S; this.B$S, DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Hover) : this.X8u?.SetTipsVisible(!1)
    }
    VWS(e, i, t)
    {
        if (i <= 0) this.X8u?.SetTipsVisible(!1);
        else switch (e)
        {
            case DangoBrawlDefine_1.EDragSourceKind.Bag:
                this.HXl?.RefreshItemTips(i, t);
                break;
            case DangoBrawlDefine_1.EDragSourceKind.Bench:
                this.L$S?.RefreshItemTips(i, t);
                break;
            case DangoBrawlDefine_1.EDragSourceKind.Shop:
                this.w$S?.RefreshItemTips(i, t);
                break;
            default:
                this.X8u?.SetTipsVisible(!1)
        }
    }
    cWS()
    {
        this.W$S && this.K$S && (this.W$S = !1; this.K$S = !1; this.HWS())
    }
    async HWS()
    {
        await this.BWS();
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetLastEventSelectIndex() ?? -1;
        await this.jWS(e)
    }
    async BWS()
    {
        var e = this.Wim.InstBase?.hz0;
        void 0 === e || 0 === e.length ? this.P$S?.SetUiActive(!1) : (this.P$S?.SetUiActive(!0), await this.P$S.Refresh([...e]))
    }
    async jWS(e)
    {
        if (!(e < 0))
        {
            const a = this.GetItem(32 + e);
            e = a?.GetParentAsUIItem();
            if (void 0 !== a && a.IsValid() && void 0 !== e && e.IsValid())
            {
                var i = this.P$S;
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
                            _ = (a.SetUIActive(!0); this.$pt?.PlaySequencePurely(0 === i ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackEventGL : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackEventGR); this.$$S?.Destroy(); this.$$S = new LguiFloatTween_1.LguiFloatTween, new CustomPromise_1.CustomPromise);
                            this.$$S.BindUpdateTween(e =>
                            {
                                a.IsValid() && a.SetUIRelativeLocation(new UE.Vector(n + (h - n) * e, r + (o - r) * e, 0))
                            });
                            this.$$S.BindCompleteTween(() =>
                            {
                                a.SetUIActive(!1);
                                _.SetResult(void 0)
                            });
                            this.$$S.PlayTween(0, 1, DangoBrawlDefine_1.DangoBrawlConst.EventChooseFlyDuration), await _.Promise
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
            if (!Number.isNaN(i)) return void 0 !== (i = this.w$S?.GetGoodsSlotRootItem(i - 1)) ? [i, i] : void 0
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
