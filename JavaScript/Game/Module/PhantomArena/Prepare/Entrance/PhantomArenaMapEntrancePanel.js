"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.PhantomArenaMapDropDownTitleItem = exports.PhantomArenaMapDropDownItem = exports
    .PhantomArenaMapEntrancePanel = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonDropDown_1 = require("../../../Common/DropDown/CommonDropDown"),
    DropDownItemBase_1 = require("../../../Common/DropDown/Item/DropDownItemBase"),
    TitleItemBase_1 = require("../../../Common/DropDown/Item/TitleItemBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LongPressButton_1 = require("../../../Util/LongPressButton"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    WorldMapExtraUiPanel_1 = require("../../../WorldMap/SubViews/WorldMapExtraUiPanel"),
    WorldMapDefine_1 = require("../../../WorldMap/WorldMapDefine"),
    PhantomArenaMapEntranceDetailPanel_1 = require("./PhantomArenaMapEntranceDetailPanel"),
    PhantomArenaMapEntranceDifficultItem_1 = require("./PhantomArenaMapEntranceDifficultItem"),
    PhantomArenaMapEntranceNpcListItem_1 = require("./PhantomArenaMapEntranceNpcListItem");
class PhantomArenaMapEntrancePanel extends WorldMapExtraUiPanel_1.WorldMapExtraUiPanel {
    constructor() {
        super(...arguments), this.lqe = void 0, this.qsf = void 0, this.Osf = void 0, this.cs1 = void 0, this
            .Gsf = void 0, this.b3o = void 0, this.q3o = void 0, this.Fsf = -1, this.Nsf = 0, this.Vsf = 0, this
            .TSf = !1, this.IPf = void 0, this.TPf = void 0, this.hbi = void 0, this.dIg = [], this.OpenParam =
            void 0, this.YUi = 0, this.Hsf = e => {
                var t;
                this.Vsf !== e && (this.Vsf = e, this.TPf?.PlaySequence("Hide"), this.cs1?.ShowPanel(e), this
                    .lqe?.SetUiActive(!1), this.hbi?.SetActive(!1), void 0 === (t = ConfigManager_1
                        .ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(e)
                        .MarkId) ? Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87,
                        "找不到challenge对应的MarkId", ["challengeId", e]) : ModelManager_1.ModelManager
                    .WorldMapModel?.GetIsMarkFocal(t, 45) || EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.WorldMapNavigate, {
                            MarkId: t,
                            MarkType: 45,
                            Focal: !0
                        }))
            }, this.mIg = () => this.YUi, this.jsf = e => {
                this.Fsf = e, this.Gsf?.PlayOrReplaySequenceByName("Switch")
            }, this.$sf = () => {
                this.Wsf(), this.lqe?.SetUiActive(!0)
            }, this.c8e = e => new PhantomArenaMapDropDownTitleItem(e), this.m8e = e =>
            new PhantomArenaMapDropDownItem(e), this.C8e = (e, t) => {
                ModelManager_1.ModelManager.PhantomArenaModel?.SaveMapUnlockRedDotById(t, !1);
                var i = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentDefaultChallengeIdAndMarkId(
                t);
                i ? ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
                    .OpenPhantomArenaMapEntrance(i.ChallengeId) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "PhantomArena", 87, "找不到对应地图的默认挑战数据", ["mapId", t])
            }, this.Ewu = (e, t) => e !== t, this.$Du = e => {
                return e
            }, this.Usa = () => {
                this.CloseMe()
            }, this.ZW1 = () => {
                var e = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData();
                e && (e = {
                    ChallengeId: 0,
                    OpenView: "PhantomArenaDeckOverviewTabView",
                    ActivityId: e.Id
                }, UiManager_1.UiManager.OpenView("PhantomArenaMainView", e))
            }, this.Ath = () => {
                var e = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData();
                e && (e = {
                    ChallengeId: 0,
                    OpenView: "PhantomArenaRoleSelectTabView",
                    ActivityId: e.Id
                }, UiManager_1.UiManager.OpenView("PhantomArenaMainView", e))
            }, this.tQ1 = () => {
                var e = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData();
                e && UiManager_1.UiManager.OpenView("PhantomArenaCollectViewNew", e.Id)
            }, this.R2e = () => {
                var e = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData();
                e && UiManager_1.UiManager.OpenView("PhantomArenaRewardView", e.Id)
            }, this.Qsf = t => {
                if (this.TSf = 1 === t, this.eaf(), this.TSf ? (this.GetItem(17)
                        ?.SetUIActive(!0), this.Gsf?.StopPrevSequence(!1, !0), this.Gsf?.PlaySequence("Show")) :
                    (this.Gsf?.StopPrevSequence(!1, !0), this.Gsf?.PlaySequence("Hide")), 0 === this.Vsf) {
                    t = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentSortedDifficultList(this.YUi);
                    if (!t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87,
                        "difficultList为空"));
                    let e = -1;
                    for (const i of t)
                        if (e = i, !ModelManager_1.ModelManager.PhantomArenaModel
                            .GetPermanentIsDifficultCompleted(this.YUi, i)) break; - 1 !== e && this.Osf
                        ?.SelectGridProxyByKey(e, !0)
                }
                this.bSf()
            }, this.bPf = e => {
                "Hide" === e && this.GetItem(17)
                    ?.SetUIActive(!1)
            }, this.wPf = e => {
                "Hide" === e && this.GetItem(16)
                    ?.SetUIActive(!1)
            }, this.RPf = e => {
                "Hide" === e && this.GetItem(25)
                    ?.SetUIActive(!1)
            }, this.Wpu = (e, t) => {
                "Switch" === e && "Switch" === t && this.Ksf()
            }, this.P4o = () => {
                AudioSystem_1.AudioSystem.PostEvent("play_ui_com_slider_tick"), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.WorldMapZoomBtnInput, -WorldMapDefine_1.SCALE_STEP, 1)
            }, this.w4o = () => {
                AudioSystem_1.AudioSystem.PostEvent("play_ui_com_slider_tick"), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.WorldMapZoomBtnInput, WorldMapDefine_1.SCALE_STEP, 1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISliderComponent],
            [3, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIExtendToggle],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIButtonComponent],
            [10, UE.UIText],
            [11, UE.UIButtonComponent],
            [12, UE.UIButtonComponent],
            [13, UE.UIButtonComponent],
            [14, UE.UIText],
            [15, UE.UISprite],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIVerticalLayout],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIText],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [30, UE.UIItem]
        ], this.BtnBindInfo = [
            [9, this.R2e],
            [11, this.ZW1],
            [12, this.Ath],
            [13, this.tQ1],
            [5, this.Qsf]
        ]
    }
    OnBeforeCreate() {
        var e = this.OpenParam?.ChallengeId;
        void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87,
            "PhantomArenaMapEntrancePanel:OpenParam.challengeId undefined") : this.YUi = this.fIg(e)
    }
    fIg(e) {
        return ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(e)
            .MapId ?? 0
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.Xsf(), this.Ysf(), this.SIi()])
    }
    OnStart() {
        this.U3e(), this.zsf(), this.Jsf(), this.kyr(), this.K8e()
    }
    zsf() {
        var e = this.GetButton(2),
            e = (e && (this.b3o = new LongPressButton_1.LongPressButton(e, this.w4o)), this.GetButton(3));
        e && (this.q3o = new LongPressButton_1.LongPressButton(e, this.P4o))
    }
    Jsf() {
        this.GetExtendToggle(5)
            ?.SetToggleState(0, !1), this.GetItem(17)
            ?.SetUIActive(!1), this.Gsf = new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(17)), this.Gsf
            .BindOnEndSequenceEvent(this.bPf);
        var e = this.GetItem(20)
            ?.GetOwner(),
            e = (e?.OnSequencePlayEvent.Bind(this.Wpu), e.GetComponentByClass(UE.UILoopScrollViewComponent
                .StaticClass()));
        this.qsf = new LoopScrollView_1.LoopScrollView(e, this.GetItem(21)
                ?.GetOwner(), () => {
                    var e = new PhantomArenaMapEntranceNpcListItem_1.PhantomArenaMapEntranceNpcListItem;
                    return e.SelectCallBack = this.Hsf, e
                }), this.GetItem(21)
            ?.SetUIActive(!1)
    }
    kyr() {
        this.IPf = new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(16)), this.IPf.BindOnEndSequenceEvent(
                this.wPf), this.TPf = new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(25)), this.TPf
            .BindOnEndSequenceEvent(this.RPf)
    }
    async Ysf() {
        this.Osf || (this.Osf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(18), () => {
            var e = new PhantomArenaMapEntranceDifficultItem_1.PhantomArenaMapEntranceDifficultItem;
            return e.SelectCallBack = this.jsf, e.GetCurrentMapId = this.mIg, e
        })), await this.gIg()
    }
    async gIg() {
        this.Osf?.DeselectCurrentGridProxy();
        var e = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData()
            ?.GetDifficultChallengeIdsMap(this.YUi);
        e ? (this.bSf(), (e = Array.from(e.keys()))
                .sort((e, t) => e - t), await this.Osf?.RefreshByDataAsync(e)) : Log_1.Log.CheckError() && Log_1
            .Log.Error("PhantomArena", 87, "difficultChallengeIdsMap为空")
    }
    async Xsf() {
        this.cs1 = new PhantomArenaMapEntranceDetailPanel_1.PhantomArenaMapEntranceDetailPanel, await this.cs1
            ?.CreateThenShowByResourceIdAsync("UiItem_SoundRemnantArenaMapTips", this.RootItem), this.cs1
            .BaseCloseCallBack = this.$sf, this.cs1.Close(void 0, !1)
    }
    Wsf() {
        this.Vsf = 0, this.GetItem(25)
            ?.SetUIActive(!0), this.TPf?.PlaySequence("Show"), this.qsf?.DeselectCurrentGridProxy(!0), this
            .ExtraUiPanelComponent.ClearClickItem(), this.hbi?.SetActive(!0)
    }
    async SIi() {
        this.hbi = new CommonDropDown_1.CommonDropDown(this.GetItem(29), this.m8e, this.c8e), await this.hbi
            .Init(), this.hbi.SetOnSelectCall(this.C8e), this.hbi.SetOnCanChangeCall(this.Ewu), this.hbi
            .SetShowType(0);
        var e = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetAllPhantomBattleMapParams();
        if (e) {
            for (const t of e) this.dIg.push(t.Id);
            this.hbi.InitScroll(this.dIg, this.$Du, this.dIg.indexOf(this.YUi))
        }
    }
    U3e() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .Usa), this.lqe.SetTitleLocalText("PhantomBattle_1151"), ControllerHolder_1.ControllerHolder
            .HomeBtnController.CreateHomeBtnFromUiItem(this.GetItem(28), "WorldMapView")
    }
    OnBeforeShow() {
        this.nOe(), this.eaf(), this.bDf(), this.ExtraUiPanelComponent.WorldMapUiComponent?.MultiFloorComponent
            .DeSelectMultiMapFloor(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnGuideTriggerEvent, "BvbMapPanelShow")
    }
    nOe() {
        var e, t, i = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData();
        i && (t = ModelManager_1.ModelManager.PhantomArenaModel?.GetMasterLevel(i.Id), this.GetText(6)
            ?.SetText(t.toString()), e = ModelManager_1.ModelManager.PhantomArenaModel?.GetMasterExpNow(i
                .Id), t = ModelManager_1.ModelManager.PhantomArenaModel?.GetMasterLevelConfig(t, i.Id)) && (
            i = e - t.ExpNeed, e = t.ExpNext, LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(7),
                "PhantomBattle_1152", i, e), t = t.TitleId, t = ConfigManager_1.ConfigManager
            .PhantomArenaConfig?.GetPhantomBattleMasterTitleById(t), i = i / e, this.GetSprite(15)
            .SetFillAmount(i), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(8), t?.Name))
    }
    bSf() {
        var e = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentFinishedChallengeCount(this.YUi),
            t = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentAllChallengeCount(this.YUi);
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(26), this.TSf ? "PhantomBattle_1160" :
            "PhantomBattle_1159", e, t)
    }
    eaf() {
        var e, t = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData();
        t && (this.GetItem(16)
            ?.SetUIActive(!0), e = ModelManager_1.ModelManager.PhantomArenaModel?.GetAllTaskProgress(t.Id),
            t = ModelManager_1.ModelManager.PhantomArenaModel?.GetAllTaskSecondCurrencyNum(t.Id), this
            .GetText(14)
            ?.SetText(t.toString()), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(10),
                "PhantomBattle_1153", e.Current, e.Target), this.IPf?.StopPrevSequence(!1, !0), this.TSf ?
            this.IPf?.PlaySequence("Hide") : (this.GetItem(16)
                ?.SetUIActive(!0), this.IPf?.PlaySequence("Show")))
    }
    bDf() {
        this.GetButton(11)
            ?.RootUIComp.SetUIActive(ModelManager_1.ModelManager.FunctionModel.IsOpen(10137)), this.GetButton(
                12)
            ?.RootUIComp.SetUIActive(ModelManager_1.ModelManager.FunctionModel.IsOpen(10136)), this.GetButton(
                13)
            ?.RootUIComp.SetUIActive(ModelManager_1.ModelManager.FunctionModel.IsOpen(10135))
    }
    Ksf() {
        var i = (ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData()
                ?.GetDifficultChallengeIdsMap(this.YUi))
            ?.get(this.Fsf);
        if (i) {
            let e = -1,
                t = !1;
            0 === this.Nsf ? e = i.indexOf(this.Vsf) : (e = i.indexOf(this.Nsf), this.Nsf = 0, t = !0), this.qsf
                ?.DeselectCurrentGridProxy(!1), this.qsf?.RefreshByData(i, void 0, () => {
                    -1 !== e && (this.qsf?.SelectGridProxy(e, t), this.qsf?.IsGridDisplaying(e) || this.qsf
                        ?.ScrollToGridIndex(e))
                })
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87,
            "RefreshNpcList:当前难度对应的ChallengeIdList为空", ["difficult", this.Fsf])
    }
    K8e() {
        var e = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData();
        e && (RedDotController_1.RedDotController.BindRedDot("RedDotPhantomArenaCollect", this.GetItem(24),
                void 0, e.Id), RedDotController_1.RedDotController.BindRedDot("RedDotPhantomArenaRole", this
                .GetItem(23), void 0, e.Id), this.GetItem(22)
            .SetUIActive(!1), RedDotController_1.RedDotController.BindRedDot("RedDotPhantomArenaTaskReward",
                this.GetItem(27), void 0, e.Id), this.GetItem(30)
            ?.SetUIActive(!1))
    }
    Ovt() {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomArenaCollect", this.GetItem(24)),
            RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomArenaRole", this.GetItem(23)),
            RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomArenaTaskReward", this.GetItem(27))
    }
    OnBeforeDestroy() {
        this.b3o?.OnDestroy(), this.q3o?.OnDestroy(), this.Ovt()
    }
    GetScaleSlider() {
        return this.GetSlider(1)
    }
    OnHandleShowParam(e) {
        this.OpenParam = e, this.OpenParam?.ChallengeId ? (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "PhantomArena", 87, "PhantomArenaMapEntrancePanel:OnHandleShowParam", ["ChallengeId", this
                    .OpenParam.ChallengeId
                ]), this.o71(this.OpenParam.ChallengeId, this.OpenParam.IsNeedSelect ?? !1)) : Log_1.Log
            .CheckError() && Log_1.Log.Error("PhantomArena", 87,
                "PhantomArenaMapEntrancePanel:OnHandleShowParam challengeId undefined")
    }
    async o71(e, t) {
        var i, a;
        this.Vsf !== e && ((i = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(
            e)) ? (t && (this.Nsf = e), a = this.fIg(e), i = i.Difficult, this.YUi !== a ? (this.YUi = a,
                    this.ExtraUiPanelComponent.RefreshDragAndScaleParam(), await this.gIg(), this.Osf
                    ?.SelectGridProxyByKey(i, !0)) : this.Fsf !== i ? this.Osf?.SelectGridProxyByKey(i, !
                0) : (a = (ModelManager_1.ModelManager.PhantomArenaModel
                        .GetPermanentPhantomArenaActivityData()
                        ?.GetDifficultChallengeIdsMap(this.YUi))
                    ?.get(i)) ? -1 !== (a = a.indexOf(e)) && t && (this.qsf?.SelectGridProxy(a, !0), this
                    .qsf?.IsGridDisplaying(a) || this.qsf?.ScrollToGridIndexWithTween(a)) : Log_1.Log
                .CheckError() && Log_1.Log.Error("PhantomArena", 87,
                    "SelectChallenge:当前难度对应的ChallengeIdList为空", ["difficult", i])) : Log_1.Log
        .CheckError() && Log_1.Log.Error("PhantomArena", 87, "对应ChallengeId的Challenge为空", ["challengeId",
                e]))
    }
    OnClickEmpty(e) {
        return this.taf && this.u4o(), !0
    }
    OnClickMarkItem(e) {
        this.ClickMarkItemRet.IsExtraUiLogic = !0;
        var t, e = e.MarkId;
        return e ? (t = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallengeByMarkId(
            e)) ? this.o71(t.Id, !0) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87,
                "对应markId的Challenge为空", ["markId", e]) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "PhantomArena", 87, "markItem.MarkId为空"), this.ClickMarkItemRet
    }
    OnClickMarks(e, t) {
        return this.u4o?.(() => {
            AudioSystem_1.AudioSystem.PostEvent("play_ui_ia_spl_map_click_com")
        }), !0
    }
    u4o(e, t = !0) {
        this.taf ? this.cs1?.Close(e, t) : e?.()
    }
    get taf() {
        return !this.cs1?.IsUiCloseComplete
    }
    GetIsEnableMapScale() {
        return !this.taf
    }
    GetIsEnableMapCursorButton() {
        return !this.taf
    }
    OnPointerDrag(e) {
        return this.taf && this.u4o(), !0
    }
    GetDefaultMapScale() {
        return (ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleMapParamById(this.YUi))
            ?.BigMapDefaultScale ?? 0
    }
    GetMaxMapScale() {
        return (ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleMapParamById(this.YUi))
            ?.BigMapMaxScale ?? 0
    }
    GetMinMapScale() {
        return (ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleMapParamById(this.YUi))
            ?.BigMapMinScale ?? 0
    }
    GetExtraMarkTypes() {
        return [45, 1]
    }
}
exports.PhantomArenaMapEntrancePanel = PhantomArenaMapEntrancePanel;
class PhantomArenaMapDropDownItem extends DropDownItemBase_1.DropDownItemBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    GetDropDownToggle() {
        return this.GetExtendToggle(0)
    }
    OnShowDropDownItemBase(e) {
        var t, i, a = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleMapParamById(e);
        a ? (a = a?.MapName, t = ModelManager_1.ModelManager.PhantomArenaModel
            ?.GetPermanentFinishedChallengeCount(e), i = ModelManager_1.ModelManager.PhantomArenaModel
            ?.GetPermanentAllChallengeCount(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), a, t,
                i), this.GetItem(2)
            ?.SetUIActive(!1)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87,
            "对应mapId的MapParam为空", ["mapId", e])
    }
}
exports.PhantomArenaMapDropDownItem = PhantomArenaMapDropDownItem;
class PhantomArenaMapDropDownTitleItem extends TitleItemBase_1.TitleItemBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    ShowTemp(e) {
        var t, i, a = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleMapParamById(e);
        a ? (a = a.MapName, t = ModelManager_1.ModelManager.PhantomArenaModel
            ?.GetPermanentFinishedChallengeCount(e), i = ModelManager_1.ModelManager.PhantomArenaModel
            ?.GetPermanentAllChallengeCount(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), a, t,
                i)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "对应mapId的MapParam为空", [
            "mapId", e
        ])
    }
}
exports.PhantomArenaMapDropDownTitleItem = PhantomArenaMapDropDownTitleItem;
//# sourceMappingURL=PhantomArenaMapEntrancePanel.js.map
