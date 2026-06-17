"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.PhantomGridGridTemplateData = exports.PhantomGridItem = exports.PhantomGridRowTitleTemplateData =
    exports.PhantomGridRowTitleItem = exports.PhantomInteractEditView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonDropDown_1 = require("../../../Common/DropDown/CommonDropDown"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    StaticTabComponent_1 = require("../../../Common/TabComponent/StaticTabComponent"),
    SceneTeamEvent_1 = require("../../../SceneTeam/SceneTeamEvent"),
    SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MultiTemplateScrollView_1 = require("../../../Util/ScrollView/MultiTemplateScrollView"),
    CostTabItem_1 = require("../../Vision/View/CostTabItem"),
    PhantomInteractModel_1 = require("../PhantomInteractModel"),
    PhantomInteractDetailPanel_1 = require("./PhantomInteractDetailPanel"),
    PhantomInteractDropDownItem_1 = require("./PhantomInteractDropDownItem"),
    PhantomInteractDropDownTitleItem_1 = require("./PhantomInteractDropDownTitleItem"),
    PhantomInteractGridMediumItemGrid_1 = require("./PhantomInteractGridMediumItemGrid"),
    PhantomInteractListPanel_1 = require("./PhantomInteractListPanel"),
    allCostToggleInfo = [{
        Component: 9,
        CostValue: -1
    }, {
        Component: 10,
        CostValue: 1
    }, {
        Component: 11,
        CostValue: 3
    }, {
        Component: 12,
        CostValue: 4
    }],
    allFilterOption = [0, 1, 2],
    CAPTION_ICON_ID = "/Game/Aki/UI/UIResources/Common/Atlas/SkillIcon/SkillIconNor/SP_IconT29.SP_IconT29",
    CAPTION_TITLE_ID = "ExploreTools_1007_Name",
    CAPTION_HELP_ID = 473,
    GRID_FOCUS_CLAMP_TO_TITLE_RANGE = 3;
class PhantomInteractEditView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Kda = void 0, this.mMf = void 0, this.uQf = void 0, this.bs_ = void 0, this
            .uwf = void 0, this.cwf = void 0, this.dwf = [], this.JPd = void 0, this.Hea = void 0, this.MGf = 0,
            this.mwf = [], this.fwf = [], this.ASg = [], this.nWf = 0, this.X1g = !1, this.g_p = new Map, this
            .swf = (t, ...e) => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, t, ...e)
            }, this.g8e = t => {
                return Number(t)
            }, this.C8e = t => {
                var e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
                    t = allFilterOption[t];
                this.sWf(-1), e.SetFilterIsSpecial(t), this.X1g && e.RefreshFilterGridViewData(), this
                .Refresh(), this.gwf(), this.Cwf(void 0, !0)
            }, this.fqe = (t, e) => {
                t = new CostTabItem_1.CostTabItem(t);
                return t.Init(), t
            }, this.pqe = t => {
                var e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
                    t = allCostToggleInfo[t].CostValue;
                this.sWf(-1), e.SetFilterCost(t), this.X1g && e.RefreshFilterGridViewData(), this.Refresh(),
                    this.gwf(), this.Cwf(void 0, !0)
            }, this.gMf = () => {
                var t = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
                    e = t.SelectedItemData?.MonsterId ?? 0,
                    i = (t.ConfirmEquipHandler?.(), this.Refresh(), t.FindGridIndexInMultiTemplate(t
                        .SelectedGridData?.MonsterId ?? 0));
                0 <= i && this.sWf(i), e <= 0 || 0 <= (i = t.FindGridIndexInMultiTemplate(e)) && this.sWf(i)
            }, this.pwf = () => {
                const t = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel;
                t.SetEquipRecommendCallback(() => {
                    this.Refresh();
                    var e = t.GetFilteredRecommendedIdList()
                        ?.length ?? 0;
                    for (let t = 0; t < e; t++) {
                        var i = t + 1;
                        this.sWf(i)
                    }
                    this.Cwf(-1)
                }), t.EquipRecommendHandler?.()
            }, this.pMf = e => {
                var i = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
                    s = e.ItemIndex !== i.SelectedItemData?.ItemIndex,
                    r = e.MonsterId;
                if (s && 0 < r) {
                    let t = i.FindGridIndexInMultiTemplate(e.MonsterId);
                    t < 0 && (s = 0 !== this.cwf?.GetSelectedIndex(), r = 0 !== this.JPd?.GetSelectedIndex(),
                        s && this.cwf?.SelectToggleByIndex(0, !0), r && this.JPd?.SetSelectedIndex(0), s ||
                        r) && (t = i.FindGridIndexInMultiTemplate(e.MonsterId)), this.Cwf(t < 0 ? 0 : t, !0)
                }
                i.SelectItem(e.ItemIndex), this.Refresh()
            }, this.vwf = () => {
                var t = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
                    t = (t.MoveNextSkinHandler?.(), this.Refresh(), t.FindGridIndexInMultiTemplate(t
                        .SelectedGridData?.MonsterId ?? 0));
                0 <= t && this.sWf(t)
            }, this.m8e = t => {
                return new PhantomInteractDropDownItem_1.PhantomInteractDropDownItem(t)
            }, this.c8e = t => new PhantomInteractDropDownTitleItem_1.PhantomInteractDropDownTitleItem(t), this
            .ywf = (t, e) => {
                ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel.SelectGrid(t.MonsterId), this
                    .Refresh()
            }, this.Lwe = () => {
                this.prp(), UiManager_1.UiManager.ResetToBattleView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIMultiTemplateScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem]
        ];
        for (const t of allCostToggleInfo) this.ComponentRegisterInfos.push([t.Component, UE.UIItem]);
        this.BtnBindInfo = [
            [6, this.vwf]
        ]
    }
    async OnBeforeStartAsync() {
        var t, e;
        this.OpenParam && (this.mMf = new PhantomInteractListPanel_1.PhantomInteractListPanel(!1), t = [], e =
            this.GetItem(0), e = this.mMf.CreateByActorAsync(e.GetOwner()), t.push(e), this.uQf =
            new PhantomInteractDetailPanel_1.PhantomInteractDetailPanelGroup, e = this.uQf.CreateWithParent(
                this.GetItem(8)), t.push(e), this.bs_ = new ButtonItem_1.ButtonItem(this.GetItem(5)), this
            .bs_.SetFunction(this.gMf), this.uwf = new MultiTemplateScrollView_1.MultiTemplateScrollView(
                this.GetMultiTemplateScrollViewComponent(1)), this.JPd = new CommonDropDown_1
            .CommonDropDown(this.GetItem(4), this.m8e, this.c8e), t.push(this.JPd.Init()), await Promise
            .all(t), this.mMf.OnClickCb = this.pMf, this.mMf?.SetUiActive(!0), this.GetItem(2)
            ?.SetUIActive(!1), this.GetItem(14)
            ?.SetUIActive(!1), this.GetItem(13)
            ?.SetUIActive(!1), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), e =
            allCostToggleInfo.map(t => this.GetItem(t.Component)), this.cwf = new StaticTabComponent_1
            .StaticTabComponent(this.fqe, this.pqe), this.cwf.Init(e), this.cwf.SelectToggleByIndex(0, !0),
            this.swf("PhantomInteractEditView OnBeforeStartAsync finished"))
    }
    OnDestroy() {
        this.Hea?.Clear(), this.Hea = void 0
    }
    OnBeforeShow() {
        this.f_p(!1)
    }
    OnAfterHide() {
        this.f_p(!0)
    }
    aHi() {
        this.JPd.SetOnSelectCall(this.C8e), this.JPd.SetShowType(1), this.JPd.InitScroll(allFilterOption, this
            .g8e, 0)
    }
    OnStart() {
        var t, e = this.OpenParam;
        e && (t = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel, this.Kda =
            new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(7)), this.Kda.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.Kda.SetTitleByTextIdAndArgNew(CAPTION_TITLE_ID), this.Kda.SetTitleIcon(
            CAPTION_ICON_ID), this.Kda.SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(CAPTION_HELP_ID)
            }), this.aHi(), this.mMf?.Refresh(e.InfoData.EquippedVisionData, !0), this.gwf(), t = t
            .FindGridIndexInMultiTemplate(t.SelectedItemData?.MonsterId ?? 0), this.Cwf(t), this.Refresh(),
            e.FromSummonView ? this.Hea?.PlayLevelSequenceByName("Start01") : this.Hea
            ?.PlayLevelSequenceByName("Start02"), this.X1g = !0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.HasWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName
            .CharBeHitLocal, this.Lwe) || EventSystem_1.EventSystem.AddWithTarget(SceneTeamEvent_1.SceneTeam
            .Local, EventDefine_1.EEventName.CharBeHitLocal, this.Lwe)
    }
    OnRemoveEventListener() {
        this.prp()
    }
    Refresh() {
        var t = ModelManager_1.ModelManager.PhantomInteractModel.InteractInfoData,
            e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
            t = (this.vMf(e.BtnState, e.BtnAvailable), this.mMf?.Refresh(t.EquippedVisionData, !0), e
                .SelectedItemData),
            t = (t && this.mMf.SetSelectedItem(t.ItemIndex), e.SelectedGridData),
            i = t?.IsUnlocked ?? !1,
            s = e.SelectedGridData?.HasSkin ?? !1,
            s = (this.GetButton(6)
                ?.RootUIComp.SetUIActive(s && i), t?.MonsterId ?? 0),
            i = (this.MGf !== s && (this.MGf = s), e.SelectedGridData?.MonsterId ?? 0);
        this.aWf(i), this.uQf?.RefreshDetailPanel(e.ShowDetail, e.DetailViewModel)
    }
    aWf(t) {
        var e, i;
        t !== this.nWf && (i = (e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel)
            .FindGridIndexInMultiTemplate(this.nWf), this.sWf(i), i = e.FindGridIndexInMultiTemplate(t),
            this.sWf(i), this.nWf = t)
    }
    vMf(t, e) {
        this.bs_?.SetUiActive(!(0 === t)), this.yMf(t), this.bs_?.SetEnableClick(e)
    }
    yMf(t) {
        let e = void 0;
        switch (t) {
            case 2:
                e = "Text_PhantomPutOn_Text";
                break;
            case 1:
                e = "Text_PhantomTakeOff_Text";
                break;
            case 3:
                e = "Text_PhantomReplace_Text";
                break;
            default:
                e = void 0
        }
        e && this.bs_?.SetLocalTextNew(e)
    }
    gwf() {
        this.dwf = [];
        let t = this.ASg.length = 0,
            e = 0;
        var i, s = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel;
        for (const n of s.GridsDataList) {
            0 !== n.TitleType && ((i = this.Swf(e++))
                .Data = n.TitleType, i.ClickRecommendBtnCb = this.pwf, this.ASg.push(this.dwf.length), this
                .dwf.push(i));
            for (const a of n.MonsterIds) {
                var r, o = s.GridViewModelMap.get(a);
                o && ((r = this.Mwf(t++))
                    .Data = o, r.OnClickCb = this.ywf, o.GridIndex = this.dwf.length, this.dwf.push(r))
            }
        }
    }
    Mwf(e) {
        for (let t = e - this.mwf.length; 0 <= t; t--) {
            var i = new PhantomGridGridTemplateData;
            this.mwf.push(i)
        }
        return this.mwf[e]
    }
    Swf(e) {
        for (let t = e - this.fwf.length; 0 <= t; t--) {
            var i = new PhantomGridRowTitleTemplateData;
            this.fwf.push(i)
        }
        return this.fwf[e]
    }
    Cwf(t, e = !1) {
        var i = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.dwf);
        let s = t ?? 0;
        for (const r of this.ASg)
            if (s > r && s <= r + GRID_FOCUS_CLAMP_TO_TITLE_RANGE) {
                s = r;
                break
            } i.ScrollToGridIndex = s, i.GridAnimName = "Start", i.PlayGridAnim = e, this.uwf?.RefreshByData(i);
        t = this.dwf.length <= 0;
        this.GetItem(2)
            ?.SetUIActive(t)
    }
    sWf(t) {
        var e;
        t < 0 || (e = this.dwf[t], (this.uwf?.GetProxyByGridIndex(t))
            ?.Refresh(e.Data))
    }
    prp() {
        EventSystem_1.EventSystem.HasWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName
            .CharBeHitLocal, this.Lwe) && EventSystem_1.EventSystem.RemoveWithTarget(SceneTeamEvent_1
            .SceneTeam.Local, EventDefine_1.EEventName.CharBeHitLocal, this.Lwe)
    }
    f_p(t) {
        for (const s of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities()) {
            var e, i = s.Entity;
            i && !i.GetComponent(3)
                ?.IsAutonomousProxy && (t ? void 0 !== (e = this.g_p.get(i.Id)) && (i.Enable(e,
                    "PhantomInteractEditView_Show"), this.g_p.delete(i.Id)) : (e = i.Disable(
                    "PhantomInteractEditView_Show"), this.g_p.set(i.Id, e)))
        }
        t && this.g_p.clear()
    }
}
exports.PhantomInteractEditView = PhantomInteractEditView;
class PhantomGridRowTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.ClickRecommendBtnCb = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, () => {
                this.ClickRecommendBtnCb?.()
            }]
        ]
    }
    Refresh(t) {
        let e = "",
            i = !1;
        switch (t) {
            case 2:
            case 1:
                i = !0, e = "PhantomDisplay_RecommendingTitle";
                break;
            case 3:
                e = "PhantomDisplay_ElseTitle";
                break;
            default:
                e = ""
        }
        var t = 2 !== t,
            s = this.GetText(0),
            s = (LguiUtil_1.LguiUtil.SetLocalTextNew(s, e), this.GetButton(1));
        s?.RootUIComp?.SetUIActive(i), s?.SetSelfInteractive(t)
    }
}
exports.PhantomGridRowTitleItem = PhantomGridRowTitleItem;
class PhantomGridRowTitleTemplateData {
    constructor() {
        this.Data = 0, this.ClickRecommendBtnCb = void 0
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        var t = new PhantomGridRowTitleItem;
        return t.ClickRecommendBtnCb = () => {
            this.ClickRecommendBtnCb?.()
        }, t
    }
}
exports.PhantomGridRowTitleTemplateData = PhantomGridRowTitleTemplateData;
class PhantomGridItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Q$l = void 0, this.OnClickCb = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle]
        ]
    }
    OnStart() {
        var t = this.GetExtendToggle(0)
            ?.GetRootComponent();
        this.Q$l = new PhantomInteractGridMediumItemGrid_1.PhantomInteractGridMediumItemGrid, this.Q$l
            .CreateThenShowByActor(t.GetOwner()), this.Q$l.SetOnClickCallBack((t, e) => {
                this.OnClickCb(t, e)
            })
    }
    Refresh(t) {
        t && (t.IsSelected && PhantomInteractModel_1.PhantomInteractModel.CheckPhantomInteractUnlockRedDot(t
            .MonsterId) && PhantomInteractModel_1.PhantomInteractModel.SetPhantomInteractUnlockRedDot(t
            .MonsterId, !1), this.Q$l.Refresh(t, !1, this.GridIndex), this.SetToggleState(t.IsSelected))
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(t, !1, !1, !0)
    }
}
exports.PhantomGridItem = PhantomGridItem;
class PhantomGridGridTemplateData {
    constructor() {
        this.Data = void 0, this.OnClickCb = void 0
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        var t = new PhantomGridItem;
        return t.OnClickCb = (t, e) => {
            this.OnClickCb(t, e)
        }, t
    }
}
exports.PhantomGridGridTemplateData = PhantomGridGridTemplateData;
//# sourceMappingURL=PhantomInteractEditView.js.map
