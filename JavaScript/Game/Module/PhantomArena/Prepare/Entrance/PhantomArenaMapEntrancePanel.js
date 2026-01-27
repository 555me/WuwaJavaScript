"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaMapEntrancePanel = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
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
        super(...arguments), this.lqe = void 0, this.iof = void 0, this.rof = void 0, this.cs1 = void 0, this.oof = void 0, this.b3o = void 0, this.q3o = void 0, this.nof = -1, this.sof = 0, this.aof = 0, this.wpf = !1, this.MTf = void 0, this.ETf = void 0, this.hof = e => {
            var t;
            this.aof !== e && (this.aof = e, this.ETf?.PlaySequence("Hide"), this.cs1?.ShowPanel(e), this.lqe?.SetUiActive(!1), void 0 === (t = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(e).MarkId) ? Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "找不到challenge对应的MarkId", ["challengeId", e]) : ModelManager_1.ModelManager.WorldMapModel?.GetIsMarkFocal(t, 45) || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate, {
                MarkId: t,
                MarkType: 45,
                Focal: !0
            }))
        }, this.lof = e => {
            this.nof = e, this.oof?.PlayOrReplaySequenceByName("Switch")
        }, this._of = () => {
            this.uof(), this.lqe?.SetUiActive(!0)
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
        }, this.cof = t => {
            if (this.wpf = 1 === t, this.vof(), this.wpf ? (this.GetItem(17)?.SetUIActive(!0), this.oof?.StopPrevSequence(!1, !0), this.oof?.PlaySequence("Show")) : (this.oof?.StopPrevSequence(!1, !0), this.oof?.PlaySequence("Hide")), 0 === this.aof) {
                t = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentSortedDifficultList();
                if (!t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "difficultList为空"));
                let e = 0;
                for (const i of t)
                    if (e = i, !ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentIsDifficultCompleted(i)) break;
                0 !== e && this.rof?.SelectGridProxyByKey(e, !0)
            }
            this.Rpf()
        }, this.ITf = e => {
            "Hide" === e && this.GetItem(17)?.SetUIActive(!1)
        }, this.TTf = e => {
            "Hide" === e && this.GetItem(16)?.SetUIActive(!1)
        }, this.bTf = e => {
            "Hide" === e && this.GetItem(25)?.SetUIActive(!1)
        }, this.Wpu = (e, t) => {
            "Switch" === e && "Switch" === t && this.dof()
        }, this.P4o = () => {
            AudioSystem_1.AudioSystem.PostEvent("play_ui_com_slider_tick"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapZoomBtnInput, -WorldMapDefine_1.SCALE_STEP, 1)
        }, this.w4o = () => {
            AudioSystem_1.AudioSystem.PostEvent("play_ui_com_slider_tick"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapZoomBtnInput, WorldMapDefine_1.SCALE_STEP, 1)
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
            [28, UE.UIItem]
        ], this.BtnBindInfo = [
            [9, this.R2e],
            [11, this.ZW1],
            [12, this.Ath],
            [13, this.tQ1],
            [5, this.cof]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.mof(), this.fof()])
    }
    OnStart() {
        this.U3e(), this.gof(), this.Cof(), this.kyr(), this.K8e()
    }
    gof() {
        var e = this.GetButton(2),
            e = (e && (this.b3o = new LongPressButton_1.LongPressButton(e, this.w4o)), this.GetButton(3));
        e && (this.q3o = new LongPressButton_1.LongPressButton(e, this.P4o))
    }
    Cof() {
        this.GetExtendToggle(5)?.SetToggleState(0, !1), this.GetItem(17)?.SetUIActive(!1), this.oof = new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(17)), this.oof.BindOnEndSequenceEvent(this.ITf);
        var e = this.GetItem(20)?.GetOwner(),
            e = (e?.OnSequencePlayEvent.Bind(this.Wpu), e.GetComponentByClass(UE.UILoopScrollViewComponent.StaticClass()));
        this.iof = new LoopScrollView_1.LoopScrollView(e, this.GetItem(21)?.GetOwner(), () => {
            var e = new PhantomArenaMapEntranceNpcListItem_1.PhantomArenaMapEntranceNpcListItem;
            return e.SelectCallBack = this.hof, e
        }), this.GetItem(21)?.SetUIActive(!1)
    }
    kyr() {
        this.MTf = new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(16)), this.MTf.BindOnEndSequenceEvent(this.TTf), this.ETf = new UiSequencePlayer_1.UiSequencePlayer(this.GetItem(25)), this.ETf.BindOnEndSequenceEvent(this.bTf)
    }
    async fof() {
        this.rof = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(18), () => {
            var e = new PhantomArenaMapEntranceDifficultItem_1.PhantomArenaMapEntranceDifficultItem;
            return e.SelectCallBack = this.lof, e
        });
        var e = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData()?.GetDifficultChallengeIdsMap();
        if (e) {
            const t = new CustomPromise_1.CustomPromise;
            e = Array.from(e.keys());
            e.sort((e, t) => e - t), this.rof.RefreshByData(e, () => {
                t.SetResult()
            }), await t.Promise
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "difficultChallengeIdsMap为空")
    }
    async mof() {
        this.cs1 = new PhantomArenaMapEntranceDetailPanel_1.PhantomArenaMapEntranceDetailPanel, await this.cs1?.CreateThenShowByResourceIdAsync("UiItem_SoundRemnantArenaMapTips", this.RootItem), this.cs1.BaseCloseCallBack = this._of, this.cs1.Close(void 0, !1)
    }
    uof() {
        this.aof = 0, this.GetItem(25)?.SetUIActive(!0), this.ETf?.PlaySequence("Show"), this.iof?.DeselectCurrentGridProxy(!0), this.ExtraUiPanelComponent.ClearClickItem()
    }
    U3e() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.Usa), this.lqe.SetTitleLocalText("PhantomBattle_1151"), ControllerHolder_1.ControllerHolder.HomeBtnController.CreateHomeBtnFromUiItem(this.GetItem(28), "WorldMapView")
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapExtraMarkTypeVisibleChange, 45, !0), this.nOe(), this.vof(), this.ewf(), this.ExtraUiPanelComponent.WorldMapUiComponent?.MultiFloorComponent.DeSelectMultiMapFloor()
    }
    nOe() {
        var e, t, i = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData();
        i && (t = ModelManager_1.ModelManager.PhantomArenaModel?.GetMasterLevel(i.Id), this.GetText(6)?.SetText(t.toString()), e = ModelManager_1.ModelManager.PhantomArenaModel?.GetMasterExpNow(i.Id), t = ModelManager_1.ModelManager.PhantomArenaModel?.GetMasterLevelConfig(t, i.Id)) && (i = e - t.ExpNeed, e = t.ExpNext, LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(7), "PhantomBattle_1152", i, e), t = t.TitleId, t = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleMasterTitleById(t), i = i / e, this.GetSprite(15).SetFillAmount(i), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(8), t?.Name), this.Rpf())
    }
    Rpf() {
        var e = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentFinishedChallengeCount(),
            t = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentAllChallengeCount();
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(26), this.wpf ? "PhantomBattle_1160" : "PhantomBattle_1159", e, t)
    }
    vof() {
        var e, t = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData();
        t && (this.GetItem(16)?.SetUIActive(!0), e = ModelManager_1.ModelManager.PhantomArenaModel?.GetAllTaskProgress(t.Id), t = ModelManager_1.ModelManager.PhantomArenaModel?.GetAllTaskSecondCurrencyNum(t.Id), this.GetText(14)?.SetText(t.toString()), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(10), "PhantomBattle_1153", e.Current, e.Target), this.MTf?.StopPrevSequence(!1, !0), this.wpf ? this.MTf?.PlaySequence("Hide") : (this.GetItem(16)?.SetUIActive(!0), this.MTf?.PlaySequence("Show")))
    }
    ewf() {
        this.GetButton(11)?.RootUIComp.SetUIActive(ModelManager_1.ModelManager.FunctionModel.IsOpen(10137)), this.GetButton(12)?.RootUIComp.SetUIActive(ModelManager_1.ModelManager.FunctionModel.IsOpen(10136)), this.GetButton(13)?.RootUIComp.SetUIActive(ModelManager_1.ModelManager.FunctionModel.IsOpen(10135))
    }
    dof() {
        var i = (ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData()?.GetDifficultChallengeIdsMap())?.get(this.nof);
        if (i) {
            let e = -1,
                t = !1;
            0 === this.sof ? e = i.indexOf(this.aof) : (e = i.indexOf(this.sof), this.sof = 0, t = !0), this.iof?.DeselectCurrentGridProxy(!1), this.iof?.RefreshByData(i, void 0, () => {
                -1 !== e && (this.iof?.SelectGridProxy(e, t), this.iof?.IsGridDisplaying(e) || this.iof?.ScrollToGridIndex(e))
            })
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "RefreshNpcList:当前难度对应的ChallengeIdList为空", ["difficult", this.nof])
    }
    K8e() {
        var e = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData();
        e && (RedDotController_1.RedDotController.BindRedDot("RedDotPhantomArenaCollect", this.GetItem(24), void 0, e.Id), RedDotController_1.RedDotController.BindRedDot("RedDotPhantomArenaRole", this.GetItem(23), void 0, e.Id), this.GetItem(22).SetUIActive(!1), RedDotController_1.RedDotController.BindRedDot("RedDotPhantomArenaTaskReward", this.GetItem(27), void 0, e.Id))
    }
    Ovt() {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomArenaCollect", this.GetItem(24)), RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomArenaRole", this.GetItem(23)), RedDotController_1.RedDotController.UnBindGivenUi("RedDotPhantomArenaTaskReward", this.GetItem(27))
    }
    OnBeforeDestroy() {
        this.b3o?.OnDestroy(), this.q3o?.OnDestroy(), this.Ovt(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapExtraMarkTypeVisibleChange, 45, !1)
    }
    GetScaleSlider() {
        return this.GetSlider(1)
    }
    OnHandleShowParam(e) {
        e && (e = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 87, "PhantomArenaMapEntrancePanel:OnHandleShowParam", ["targetChallengeId", e]), this.o71(e))
    }
    o71(e) {
        var t, i;
        this.aof !== e && ((t = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(e)) ? (t = t.Difficult, this.nof === t ? (i = (ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentPhantomArenaActivityData()?.GetDifficultChallengeIdsMap())?.get(t)) ? -1 !== (i = i.indexOf(e)) && (this.iof?.SelectGridProxy(i, !0), this.iof?.IsGridDisplaying(i) || this.iof?.ScrollToGridIndexWithTween(i)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "SelectChallenge:当前难度对应的ChallengeIdList为空", ["difficult", t]) : (this.sof = e, this.rof?.SelectGridProxyByKey(t, !0))) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "对应ChallengeId的Challenge为空", ["challengeId", e]))
    }
    OnClickEmpty(e) {
        this.yof && this.u4o()
    }
    OnClickMarkItem(e) {
        var t, e = e.MarkId;
        e ? (t = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallengeByMarkId(e)) ? this.o71(t.Id) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "对应markId的Challenge为空", ["markId", e]) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "markItem.MarkId为空")
    }
    OnClickMarks(e, t) {
        this.u4o?.(() => {
            AudioSystem_1.AudioSystem.PostEvent("play_ui_ia_spl_map_click_com")
        })
    }
    u4o(e, t = !0) {
        this.yof ? this.cs1?.Close(e, t) : e?.()
    }
    get yof() {
        return !this.cs1?.IsUiCloseComplete
    }
    GetIsEnableMapScale() {
        return !this.yof
    }
    GetIsEnableMapCursorButton() {
        return !this.yof
    }
    OnPointerDrag(e) {
        this.yof && this.u4o()
    }
    GetDefaultMapScale(e) {
        return (ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleMapParamByMapId(e))?.BigMapDefaultScale ?? 0
    }
    GetMaxMapScale(e) {
        return (ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleMapParamByMapId(e))?.BigMapMaxScale ?? 0
    }
    GetMinMapScale(e) {
        return (ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleMapParamByMapId(e))?.BigMapMinScale ?? 0
    }
    GetTileNum(e) {
        e = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleMapParamByMapId(e);
        if (e) {
            var t = {
                MaxX: -1,
                MinX: 1,
                MaxY: -1,
                MinY: 1
            };
            for (const n of e.TileRange) {
                var i = n.split("_"),
                    a = Number(i[0]),
                    i = Number(i[1]);
                t.MaxX = Math.max(a, t.MaxX), t.MinX = Math.min(a, t.MinX), t.MaxY = Math.max(i, t.MaxY), t.MinY = Math.min(i, t.MinY)
            }
            return t
        }
    }
}
exports.PhantomArenaMapEntrancePanel = PhantomArenaMapEntrancePanel;
//# sourceMappingURL=PhantomArenaMapEntrancePanel.js.map