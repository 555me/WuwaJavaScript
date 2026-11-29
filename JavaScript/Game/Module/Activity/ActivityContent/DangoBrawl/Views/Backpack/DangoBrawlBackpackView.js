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
        this.PsM = void 0;
        this.bsM = void 0;
        this.DsM = void 0;
        this.HXl = void 0;
        this.X8u = void 0;
        this.AsM = void 0;
        this.BtnRoleOccupation = void 0;
        this.UsM = void 0;
        this.BsM = void 0;
        this.xsM = void 0;
        this.ksM = 0;
        this.GsM = 0;
        this.OsM = void 0;
        this.qsM = void 0;
        this.FsM = 0;
        this.NsM = !1;
        this.VsM = !1;
        this.jsM = void 0;
        this.$pt = void 0;
        this.lqe = void 0;
        this.$sM = void 0;
        this.WsM = void 0;
        this.KsM = void 0;
        this.QsM = void 0;
        this.XsM = !1;
        this.YsM = !1;
        this.U4C = void 0;
        this.zsM = void 0;
        this.tm = () =>
        {
            var e = this.wTv?.GetContext().GetSelection();
            void 0 !== e && 0 < e.Id ? (this.BsM = e.Source; this.ksM = e.Id; this.JsM(ETipsReason.Selected, !0)) : (this.ksM = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId; this.JsM(ETipsReason.Selected, !1))
        };
        this.ZsM = (e, i) =>
        {
            this.Zzl ? this.eaM() : 0 < e ? (this.taM(); this.xsM = i; this.GsM = e; this.JsM(ETipsReason.Hover, !0)) : this.iaM()
        };
        this.$jm = e =>
        {};
        this.vK1 = e =>
        {
            e === DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackMainHpStart && this.raM(this.Wim.MyFighterMaxHp, !0)
        };
        this.oaM = e =>
        {
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewHp, Math.trunc(e))
        };
        this.naM = e =>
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
        this.saM = () =>
        {
            this.Wim.MyFighterMaxHp > this.FsM ? this.aaM(this.Wim.MyFighterMaxHp - this.FsM) : this.raM(this.Wim.MyFighterMaxHp, !1);
            this.haM()
        };
        this.mXv = () =>
        {
            this.haM()
        };
        this.IsM = () =>
        {
            0 < this.Wim.FightersServerData.GetCostDelta() && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackCostUp)
        };
        this.uxM = e =>
        {
            this.cxM?.RootUIComp.SetUIActive(!e)
        };
        this.AMo = () =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlPauseView", DangoBrawlPauseView_1.EDangoBrawlPauseViewFrom.BackpackView)
        };
        this._aM = () =>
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
        this.dxM = () =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlThreeChooseRecover)
        };
        this.S9v = e =>
        {
            void 0 === this.uOy ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "OnToggleLayer: Layer 为空，忽略切换") : 1 === e ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewEnterLayer); this.uaM(this.uOy)) : this.b1y(this.uOy)
        };
        this.Xwv = (e, i, t, s) =>
        {
            this.caM(i, s)
        };
        this.daM = (e, i, t, s, a, n) =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.ConsumeComposeFirstUnlock && this.qsM?.ShowTips(t)
        };
        this.maM = () =>
        {
            this.XsM = !0;
            this.gaM()
        };
        this.faM = () =>
        {
            this.YsM = !0;
            this.gaM();
            this.cxM?.RootUIComp.SetUIActive(!1)
        };
        this.CaM = (e, i) =>
        {
            this.paM(e, i)
        };
        this.b9v = e =>
        {
            this.vaM();
            this.$pt?.PlaySequencePurely(e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBagLayerIn : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackBagLayerOut)
        };
        this.d5M = (e, i) =>
        {
            this.eaM()
        };
        this.Pgt = (e, i) =>
        {
            this.yaM(!0);
            this.MaM(!this.EaM && (e === DangoBrawlDefine_1.EDragSourceKind.Bag || e === DangoBrawlDefine_1.EDragSourceKind.Bench), i);
            this.wTv?.GetInputPlatform() === DangoBrawlDefine_1.EInputPlatform.Mobile && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackTipsIn)
        };
        this.Kgo = () =>
        {
            this.MaM(!1, 0);
            this.yaM(!1)
        };
        this.IaM = () =>
        {
            this.wTv?.GetInputPlatform() === DangoBrawlDefine_1.EInputPlatform.Mobile && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackTipsOut)
        };
        this.YeM = e =>
        {
            switch (e)
            {
                case InteractionStateDefine_1.EInteractionState.Idle:
                    this.yaM(!1), !0 !== this.wTv?.IsDragging && this.MaM(!1, 0);
                    break;
                case InteractionStateDefine_1.EInteractionState.Holding:
                case InteractionStateDefine_1.EInteractionState.Sticky:
                    this.yaM(!0);
                    var i = this.wTv?.GetInteractionFsm().GetPayLoad();
                    t = i?.Visual.Source;
                    t = !this.EaM && (t === DangoBrawlDefine_1.EDragSourceKind.Bag || t === DangoBrawlDefine_1.EDragSourceKind.Bench);
                    this.MaM(t, i?.Visual.ConfigId ?? 0)
            }
        }
    }
    get EaM()
    {
        return ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetViewLayerMode() ?? !1
    }
    get Zzl()
    {
        return !0 === this.wTv?.IsDragging || !0 === this.wTv?.IsFsmBlocking
    }
    get TaM()
    {
        return this.HXl
    }
    get RaM()
    {
        return this.DsM
    }
    get waM()
    {
        return this.GetItem(4)
    }
    get LaM()
    {
        return this.GetItem(20)
    }
    get PaM()
    {
        return this.GetExtendToggle(7)
    }
    get cxM()
    {
        return this.GetButton(36)
    }
    get stM()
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
this.dxM]]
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
this.baM();
this.DaM();
this.CreateRoleSpine();
this.EdC();
this.AaM()]); this.Lio(); this.fMy(); this.UaM(); this.BaM(); this.M9v(); i = this.GetItem(17).GetUIWorldPosition(); e = this.GetItem(18).GetUIWorldPosition(); this.HXl?.SetItemTips(this.X8u); this.DsM?.SetItemTips(this.X8u); this.bsM?.SetItemTips(this.X8u); this.HXl?.SetOffsetY(i.Z); this.DsM?.SetOffsetY(e.Z); this.bsM?.SetOffsetY(i.Z); this.yWe())
    }
    OnStart()
    {
        this.stM?.RegisterBackpackView(this);
        this.xaM();
        this.kaM();
        this.GaM();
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
        this.stM?.UnregisterBackpackView(this);
        this.SWe();
        this.taM();
        this.CancelLoadRoleSpine();
        this.OaM();
        this.jyr();
        this.qaM();
        this.FaM();
        this.E9v()
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragWillBegin; this.d5M), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay; this.IaM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.b9v), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.ZsM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.CaM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.daM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlFighterAttrChanged; this.saM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlActiveEventsUpdated; this.maM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed; this.faM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.IsM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlThreeChooseStateChanged; this.uxM)
    }
    SWe()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragWillBegin; this.d5M), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragBegin; this.Pgt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragEnd; this.Kgo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlDragEndAnyWay; this.IaM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlInteractionStateChanged; this.YeM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlLayerModeChanged; this.b9v), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlSelectionChanged; this.tm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlItemHoveredChange; this.ZsM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlBagOperated; this.CaM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopBought; this.Xwv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopComposed; this.daM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlFighterAttrChanged; this.saM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlActiveEventsUpdated; this.maM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed; this.faM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady; this.IsM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlThreeChooseStateChanged; this.uxM)
    }
    GetBenchHitItem()
    {
        return this.DsM?.HitItem
    }
    GetBagHitItem()
    {
        return this.HXl?.HitItem
    }
    GetShopHitItem()
    {
        return this.bsM?.HitItem
    }
    GetShopGoldItem()
    {
        return this.bsM?.GetGoldItem()
    }
    GetFirstCombineItemRootItem()
    {
        return this.HXl?.GetFirstCombineItemRootItem()
    }
    IsFightBtnInteractive()
    {
        return this.PsM?.IsFightBtnInteractive() ?? !1
    }
    ClickFightBtn()
    {
        this.PsM?.ClickFight()
    }
    async gfv()
    {
        var e = new DangoBrawlBackpackFight_1.DangoBrawlBackpackFight;
        await (this.PsM = e).CreateThenShowByActorAsync(this.GetItem(14).GetOwner(); this.Wim)
    }
    async _Tv()
    {
        var e = new DangoBrawlPnlShop_1.DangoBrawlPnlShop;
        (this.bsM = e).SetRootSequencePlayer(this.$pt), await e.CreateThenShowByActorAsync(this.GetItem(0).GetOwner(); this.Wim)
    }
    async uTv()
    {
        var e = new DangoBrawlPnlBench_1.DangoBrawlPnlBench;
        (this.DsM = e).SetGridSize(DangoBrawlDefine_1.DangoBrawlConst.GridSize);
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
        this.X8u.OnCombineInfoClick = this.naM, await e.CreateThenShowByActorAsync(this.GetItem(19).GetOwner());
        this.X8u.SetTipsVisible(!1)
    }
    async baM()
    {
        var e = new DangoBrawlAchievementTips_1.DangoBrawlAchievementTips;
        i = (this.qsM = e; this.GetItem(21));
        void 0 === i ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "CreateAchievementTips 失败：AchievementTips 组件未注册或蓝图缺失") : await e.CreateThenShowByActorAsync(i.GetOwner())
    }
    async DaM()
    {
        var e = new DangoBrawlEventInfoPanel_1.DangoBrawlEventInfoPanel;
        await (this.AsM = e).CreateThenShowByActorAsync(this.GetItem(22).GetOwner());
        e.SetUiActive(!1)
    }
    async EdC()
    {
        var e = new PopupCaptionItem_1.PopupCaptionItem;
        (this.lqe = e).SetCloseCallBack(this.AMo);
        e.SetHelpCallBack(this._aM), await e.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    async AaM()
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
        t <= 0 || void 0 !== (t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(t)) && t.SpineAtlasPath && t.SpineSkeletonDataPath && void 0 !== (e = this.GetSpine(8)) && e.IsValid() && (i = new LoadAsyncPromise_1.LoadAsyncPromise(t.SpineAtlasPath, UE.SpineAtlasAsset); t = new LoadAsyncPromise_1.LoadAsyncPromise(t.SpineSkeletonDataPath, UE.SpineSkeletonDataAsset); this.U4C = i; this.zsM = t; i = await i.Promise; t = await t.Promise, void 0 !== i) && void 0 !== t && e.IsValid() && (e.Atlas = i; e.SkeletonData = t; this.U4C = void 0; this.zsM = void 0; e.SetAnimation(0, DangoBrawlDefine_1.EDangoBrawlRoleSpineAnim.FightIdleLeft, !0))
    }
    CancelLoadRoleSpine()
    {
        void 0 !== this.U4C && (this.U4C.CancelAsyncLoad(); this.U4C = void 0), void 0 !== this.zsM && (this.zsM.CancelAsyncLoad(); this.zsM = void 0)
    }
    Lio()
    {
        this.jyr();
        var e = this.GetRootItem();
        void 0 !== e && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(e); this.$pt.BindOnStartSequenceEvent(this.$jm); this.$pt.BindOnEndSequenceEvent(this.vK1); this.KsM = new LguiFloatTween_1.LguiFloatTween; this.KsM.SetCurrentEase(12); this.KsM.BindUpdateTween(this.oaM))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0;
        this.KsM?.Destroy();
        this.KsM = void 0;
        this.QsM?.Destroy();
        this.QsM = void 0
    }
    BaM()
    {
        this.OaM();
        this.jsM = new DangoBrawlBackpackTalkController_1.DangoBrawlBackpackTalkController;
        this.jsM.Init(this.Wim; this.GetItem(9); this.GetText(10); this.Wim.InstBase?.Q6n ?? 0; this.$pt; this.GetSpine(8))
    }
    OaM()
    {
        this.jsM?.Destroy();
        this.jsM = void 0
    }
    kaM()
    {
        var e = this.Wim.FightersServerData.GetMaxHpDelta();
        this.GetItem(12)?.SetUIActive(!1);
        this.raM(this.Wim.MyFighterMaxHp - e, !1), 0 < e && this.aaM(e)
    }
    xaM()
    {
        this.NsM = this.NaM()
    }
    vaM()
    {
        var e = this.Zzl || this.EaM;
        this.PsM?.SetFightBtnInteractive(!e);
        this.bsM?.SetRefreshBtnInteractive(!e);
        this.HXl?.SetCombineActive(!e)
    }
    CmE()
    {
        var e = this.Zzl;
        i = e ? this.SaM() : void 0;
        this.HXl?.SetDragOtherVisualState(e, i);
        this.DsM?.SetDragOtherVisualState(e, i)
    }
    raM(e; i = !1)
    {
        i && this.FsM !== e ? this.KsM?.PlayTween(this.FsM, e, DangoBrawlDefine_1.DangoBrawlConst.HpAddTipsValTweenDuring) : (this.KsM?.KillTween(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewHp, e));
        this.FsM = e
    }
    aaM(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), DangoBrawlDefine_1.EDangoBrawlTextKey.BackpackViewHpAdd, e);
        this.GetItem(12)?.SetUIActive(0 < e), 0 < e && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackMainHpStart)
    }
    haM()
    {
        var e = this.NaM();
        e !== this.NsM && (this.NsM = e; this.$pt?.PlaySequencePurely(e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackOverweightIn : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackOverweightOut))
    }
    yaM(e)
    {
        this.waM?.SetUIActive(!e);
        this.lqe?.SetUiActive(!e);
        this.PaM?.GetRootComponent()?.SetUIActive(!e);
        this.BtnRoleOccupation?.SetUiActive(!e);
        this.vaM();
        this.CmE()
    }
    SaM()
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
        void 0 === this.wTv ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 109, "WireTouchController: TouchController 为空，商店交互将失效") : (this.wTv.SetDragLayer(this.LaM), void 0 !== (e = this.GetItem(23)) && this.stM?.SetProxyTemplate(DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag, e), void 0 !== (e = this.GetItem(24)) && this.stM?.SetProxyTemplate(DangoBrawlDefine_1.EDangoBrawlTemplateType.Item, e), void 0 !== (e = this.GetBagHitItem()) && void 0 !== this.HXl && (this.wTv.RegisterDropZone(Object.assign(new DangoBrawlInterface_1.DangoBrawlDropZone,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Bag,
            HitItem: e,
            BagExtra: this.HXl
        })); this.stM?.RegisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bag; this.HXl)); e = this.GetBenchHitItem(), void 0 !== this.DsM && void 0 !== e && (this.wTv.RegisterDropZone(Object.assign(new DangoBrawlInterface_1.DangoBrawlDropZone,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Bench,
            HitItem: e,
            BenchExtra: this.DsM
        })); this.stM?.RegisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bench; this.DsM)), void 0 !== (e = this.GetShopHitItem()) && this.wTv.RegisterDropZone(Object.assign(new DangoBrawlInterface_1.DangoBrawlDropZone,
        {
            Kind: DangoBrawlDefine_1.EDragTargetKind.Shop,
            HitItem: e
        })))
    }
    E9v()
    {
        this.stM?.UnregisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bench);
        this.stM?.UnregisterItemZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        this.wTv?.UnregisterDropZone(DangoBrawlDefine_1.EDragTargetKind.Bench);
        this.wTv?.UnregisterDropZone(DangoBrawlDefine_1.EDragTargetKind.Bag);
        this.wTv?.UnregisterDropZone(DangoBrawlDefine_1.EDragTargetKind.Shop);
        this.wTv?.SetDragLayer(void 0)
    }
    NaM()
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetDisplayCost() ?? 0;
        return (this.Wim.FightersServerData.GetSelfFighter()?.Cost ?? 0) < e
    }
    MaM(e, i)
    {
        this.bsM?.UpdateSellPanelInfo(i), e !== this.VsM && (this.VsM = e; this.$pt?.PlaySequencePurely(e ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackGrabsellin : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackGrabsellOut))
    }
    eaM()
    {
        this.taM();
        this.GsM = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.JsM(ETipsReason.Hover, !1)
    }
    iaM()
    {
        this.taM();
        this.OsM = TimerSystem_1.TimerSystem.Delay(e =>
        {
            this.OsM = void 0;
            this.GsM = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
            this.JsM(ETipsReason.Hover, !1)
        }, DangoBrawlDefine_1.DangoBrawlConst.TipsHoverHideDelayMs)
    }
    taM()
    {
        this.OsM?.Remove();
        this.OsM = void 0
    }
    uaM(e)
    {
        e.TryEnter() || this.PaM?.SetToggleState(0, !1)
    }
    async b1y(e)
    {
        await e.TryExit() || this.PaM?.SetToggleState(1, !1)
    }
    BeginSellCoinHold()
    {
        return this.bsM?.BeginSellCoinHold() ?? 0
    }
    BeginGiveCoinHold()
    {
        return this.bsM?.BeginCoinHoldWithFlush() ?? 0
    }
    SetSellRaycastActive(e)
    {
        this.bsM?.SetSellRaycastActive(e)
    }
    CancelSell(e)
    {
        this.bsM?.EndSellCoinHold(e, !1)
    }
    FlushCoinHold(e)
    {
        this.bsM?.EndSellCoinHold(e, !0)
    }
    UaM()
    {
        this.wTv?.GetInputPlatform() !== DangoBrawlDefine_1.EInputPlatform.Mobile && (this.WsM = new DangoBrawlBackpackHotKeyProxy_1.DangoBrawlBackpackHotKeyProxy(this.GetItem(31)); this.WsM.Start())
    }
    fMy()
    {
        this.$sM = new DangoBrawlBackpackOptionProxy_1.DangoBrawlBackpackOptionProxy(this.Wim; this.GetItem(25); this.GetButton(26); this.GetButton(27); this.GetButton(28); this.GetButton(29); this.GetText(30));
        this.$sM.Start()
    }
    qaM()
    {
        this.$sM?.Destroy();
        this.$sM = void 0
    }
    FaM()
    {
        this.WsM?.Destroy();
        this.WsM = void 0
    }
    U1y()
    {
        this.$sM?.RefreshOptionButtons()
    }
    paM(e, i)
    {
        switch (e)
        {
            case DangoBrawlDefine_1.EBagOpKind.BagToBench:
                this.VaM(i; this.TaM; this.RaM);
                break;
            case DangoBrawlDefine_1.EBagOpKind.BenchToBag:
                this.VaM(i; this.RaM; this.TaM)
        }
    }
    caM(e, i)
    {
        var t = this.stM?.ConsumePendingProxy(e);
        t instanceof ProxyVisual_1.ProxyVisual && (i = i ? this.RaM : this.TaM, void 0 === (e = this.HaM(e, i)) ? t.Destroy() : (t = t.DetachInnerPanel(), i?.AcceptPanel(t, e)))
    }
    VaM(e, i, t)
    {
        var i = i?.DetachPanel(e);
        s = this.HaM(e, t);
        void 0 !== i && void 0 !== s ? t?.AcceptPanel(i, s) : !0 !== t?.TryRefreshPanel(e) && t?.FallbackAddItemPanel(e)
    }
    HaM(e, i)
    {
        return i === this.TaM ? this.Wim.BagpackData?.GetItem(e) : i === this.RaM ? this.Wim.BenchData?.GetItem(e) : void 0
    }
    JsM(e, i)
    {
        this.UsM = i ? this.UsM | e : this.UsM & ~e, 0 != (this.UsM & ETipsReason.Selected) ? this.$aM(this.BsM; this.ksM, DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected) : 0 != (this.UsM & ETipsReason.Hover) ? this.$aM(this.xsM; this.GsM, DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Hover) : this.X8u?.SetTipsVisible(!1)
    }
    $aM(e, i, t)
    {
        if (i <= 0) this.X8u?.SetTipsVisible(!1);
        else switch (e)
        {
            case DangoBrawlDefine_1.EDragSourceKind.Bag:
                this.HXl?.RefreshItemTips(i, t);
                break;
            case DangoBrawlDefine_1.EDragSourceKind.Bench:
                this.DsM?.RefreshItemTips(i, t);
                break;
            case DangoBrawlDefine_1.EDragSourceKind.Shop:
                this.bsM?.RefreshItemTips(i, t);
                break;
            default:
                this.X8u?.SetTipsVisible(!1)
        }
    }
    gaM()
    {
        this.XsM && this.YsM && (this.XsM = !1; this.YsM = !1; this.WaM())
    }
    async WaM()
    {
        await this.GaM();
        var e = ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetLastEventSelectIndex() ?? -1;
        await this.KaM(e)
    }
    async GaM()
    {
        var e = this.Wim.InstBase?.hz0;
        void 0 === e || 0 === e.length ? this.AsM?.SetUiActive(!1) : (this.AsM?.SetUiActive(!0), await this.AsM.Refresh([...e]))
    }
    async KaM(e)
    {
        if (!(e < 0))
        {
            const a = this.GetItem(32 + e);
            e = a?.GetParentAsUIItem();
            if (void 0 !== a && a.IsValid() && void 0 !== e && e.IsValid())
            {
                var i = this.AsM;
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
                            _ = (a.SetUIActive(!0); this.$pt?.PlaySequencePurely(0 === i ? DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackEventGL : DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackEventGR); this.QsM?.Destroy(); this.QsM = new LguiFloatTween_1.LguiFloatTween, new CustomPromise_1.CustomPromise);
                            this.QsM.BindUpdateTween(e =>
                            {
                                a.IsValid() && a.SetUIRelativeLocation(new UE.Vector(n + (h - n) * e, r + (o - r) * e, 0))
                            });
                            this.QsM.BindCompleteTween(() =>
                            {
                                a.SetUIActive(!1);
                                _.SetResult(void 0)
                            });
                            this.QsM.PlayTween(0, 1, DangoBrawlDefine_1.DangoBrawlConst.EventChooseFlyDuration), await _.Promise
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
            if (!Number.isNaN(i)) return void 0 !== (i = this.bsM?.GetGoodsSlotRootItem(i - 1)) ? [i, i] : void 0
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
