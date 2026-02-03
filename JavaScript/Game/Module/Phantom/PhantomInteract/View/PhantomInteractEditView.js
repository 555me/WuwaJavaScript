"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomGridGridTemplateData = exports.PhantomGridItem = exports.PhantomGridRowTitleTemplateData = exports.PhantomGridRowTitleItem = exports.PhantomInteractEditView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonDropDown_1 = require("../../../Common/DropDown/CommonDropDown"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    StaticTabComponent_1 = require("../../../Common/TabComponent/StaticTabComponent"),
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
        super(...arguments), this.Kda = void 0, this.ZSf = void 0, this._Qf = void 0, this.bs_ = void 0, this._wf = void 0, this.uwf = void 0, this.cwf = [], this.JPd = void 0, this.Hea = void 0, this.SGf = 0, this.dwf = [], this.mwf = [], this.USg = [], this.oWf = 0, this.o_g = !1, this.nwf = (t, ...e) => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, t, ...e)
        }, this.g8e = t => {
            return Number(t)
        }, this.C8e = t => {
            var e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
                t = allFilterOption[t];
            this.nWf(-1), e.SetFilterIsSpecial(t), this.o_g && e.RefreshFilterGridViewData(), this.Refresh(), this.fwf(), this.gwf(void 0, !0)
        }, this.fqe = (t, e) => {
            t = new CostTabItem_1.CostTabItem(t);
            return t.Init(), t
        }, this.pqe = t => {
            var e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
                t = allCostToggleInfo[t].CostValue;
            this.nWf(-1), e.SetFilterCost(t), this.o_g && e.RefreshFilterGridViewData(), this.Refresh(), this.fwf(), this.gwf(void 0, !0)
        }, this.tMf = () => {
            var t = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
                e = t.SelectedItemData?.MonsterId ?? 0,
                i = (t.ConfirmEquipHandler?.(), this.Refresh(), t.FindGridIndexInMultiTemplate(t.SelectedGridData?.MonsterId ?? 0));
            0 <= i && this.nWf(i), e <= 0 || 0 <= (i = t.FindGridIndexInMultiTemplate(e)) && this.nWf(i)
        }, this.Cwf = () => {
            const t = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel;
            t.SetEquipRecommendCallback(() => {
                this.Refresh();
                var e = t.GetFilteredRecommendedIdList()?.length ?? 0;
                for (let t = 0; t < e; t++) {
                    var i = t + 1;
                    this.nWf(i)
                }
                this.gwf(-1)
            }), t.EquipRecommendHandler?.()
        }, this.rMf = e => {
            var i = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
                s = e.ItemIndex !== i.SelectedItemData?.ItemIndex,
                r = e.MonsterId;
            if (s && 0 < r) {
                let t = i.FindGridIndexInMultiTemplate(e.MonsterId);
                t < 0 && (s = 0 !== this.uwf?.GetSelectedIndex(), r = 0 !== this.JPd?.GetSelectedIndex(), s && this.uwf?.SelectToggleByIndex(0, !0), r && this.JPd?.SetSelectedIndex(0), s || r) && (t = i.FindGridIndexInMultiTemplate(e.MonsterId)), this.gwf(t < 0 ? 0 : t, !0)
            }
            i.SelectItem(e.ItemIndex), this.Refresh()
        }, this.pwf = () => {
            var t = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
                t = (t.MoveNextSkinHandler?.(), this.Refresh(), t.FindGridIndexInMultiTemplate(t.SelectedGridData?.MonsterId ?? 0));
            0 <= t && this.nWf(t)
        }, this.m8e = t => {
            return new PhantomInteractDropDownItem_1.PhantomInteractDropDownItem(t)
        }, this.c8e = t => new PhantomInteractDropDownTitleItem_1.PhantomInteractDropDownTitleItem(t), this.vwf = (t, e) => {
            ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel.SelectGrid(t.MonsterId), this.Refresh()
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
            [6, this.pwf]
        ]
    }
    async OnBeforeStartAsync() {
        var t, e;
        this.OpenParam && (this.ZSf = new PhantomInteractListPanel_1.PhantomInteractListPanel(!1), t = [], e = this.GetItem(0), e = this.ZSf.CreateByActorAsync(e.GetOwner()), t.push(e), this._Qf = new PhantomInteractDetailPanel_1.PhantomInteractDetailPanelGroup, e = this._Qf.CreateWithParent(this.GetItem(8)), t.push(e), this.bs_ = new ButtonItem_1.ButtonItem(this.GetItem(5)), this.bs_.SetFunction(this.tMf), this._wf = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(1)), this.JPd = new CommonDropDown_1.CommonDropDown(this.GetItem(4), this.m8e, this.c8e), t.push(this.JPd.Init()), await Promise.all(t), this.ZSf.OnClickCb = this.rMf, this.ZSf?.SetUiActive(!0), this.GetItem(2)?.SetUIActive(!1), this.GetItem(14)?.SetUIActive(!1), this.GetItem(13)?.SetUIActive(!1), this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), e = allCostToggleInfo.map(t => this.GetItem(t.Component)), this.uwf = new StaticTabComponent_1.StaticTabComponent(this.fqe, this.pqe), this.uwf.Init(e), this.uwf.SelectToggleByIndex(0, !0), this.nwf("PhantomInteractEditView OnBeforeStartAsync finished"))
    }
    OnDestroy() {
        this.Hea?.Clear(), this.Hea = void 0
    }
    aHi() {
        this.JPd.SetOnSelectCall(this.C8e), this.JPd.SetShowType(1), this.JPd.InitScroll(allFilterOption, this.g8e, 0)
    }
    OnStart() {
        var t, e = this.OpenParam;
        e && (t = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel, this.Kda = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(7)), this.Kda.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.Kda.SetTitleByTextIdAndArgNew(CAPTION_TITLE_ID), this.Kda.SetTitleIcon(CAPTION_ICON_ID), this.Kda.SetHelpCallBack(() => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(CAPTION_HELP_ID)
        }), this.aHi(), this.ZSf?.Refresh(e.InfoData.EquippedVisionData, !0), this.fwf(), t = t.FindGridIndexInMultiTemplate(t.SelectedItemData?.MonsterId ?? 0), this.gwf(t), this.Refresh(), e.FromSummonView ? this.Hea?.PlayLevelSequenceByName("Start01") : this.Hea?.PlayLevelSequenceByName("Start02"), this.o_g = !0)
    }
    Refresh() {
        var t = ModelManager_1.ModelManager.PhantomInteractModel.InteractInfoData,
            e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel,
            t = (this.oMf(e.BtnState, e.BtnAvailable), this.ZSf?.Refresh(t.EquippedVisionData, !0), e.SelectedItemData),
            t = (t && this.ZSf.SetSelectedItem(t.ItemIndex), e.SelectedGridData),
            i = t?.IsUnlocked ?? !1,
            s = e.SelectedGridData?.HasSkin ?? !1,
            s = (this.GetButton(6)?.RootUIComp.SetUIActive(s && i), t?.MonsterId ?? 0),
            i = (this.SGf !== s && (this.SGf = s), e.SelectedGridData?.MonsterId ?? 0);
        this.sWf(i), this._Qf?.RefreshDetailPanel(e.ShowDetail, e.DetailViewModel)
    }
    sWf(t) {
        var e, i;
        t !== this.oWf && (i = (e = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel).FindGridIndexInMultiTemplate(this.oWf), this.nWf(i), i = e.FindGridIndexInMultiTemplate(t), this.nWf(i), this.oWf = t)
    }
    oMf(t, e) {
        this.bs_?.SetUiActive(!(0 === t)), this.nMf(t), this.bs_?.SetEnableClick(e)
    }
    nMf(t) {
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
    fwf() {
        this.cwf = [];
        let t = this.USg.length = 0,
            e = 0;
        var i, s = ModelManager_1.ModelManager.PhantomInteractModel.EditViewModel;
        for (const a of s.GridsDataList) {
            0 !== a.TitleType && ((i = this.ywf(e++)).Data = a.TitleType, i.ClickRecommendBtnCb = this.Cwf, this.USg.push(this.cwf.length), this.cwf.push(i));
            for (const h of a.MonsterIds) {
                var r, o = s.GridViewModelMap.get(h);
                o && ((r = this.Swf(t++)).Data = o, r.OnClickCb = this.vwf, o.GridIndex = this.cwf.length, this.cwf.push(r))
            }
        }
    }
    Swf(e) {
        for (let t = e - this.dwf.length; 0 <= t; t--) {
            var i = new PhantomGridGridTemplateData;
            this.dwf.push(i)
        }
        return this.dwf[e]
    }
    ywf(e) {
        for (let t = e - this.mwf.length; 0 <= t; t--) {
            var i = new PhantomGridRowTitleTemplateData;
            this.mwf.push(i)
        }
        return this.mwf[e]
    }
    gwf(t, e = !1) {
        var i = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.cwf);
        let s = t ?? 0;
        for (const r of this.USg)
            if (s > r && s <= r + GRID_FOCUS_CLAMP_TO_TITLE_RANGE) {
                s = r;
                break
            } i.ScrollToGridIndex = s, i.GridAnimName = "Start", i.PlayGridAnim = e, this._wf?.RefreshByData(i);
        t = this.cwf.length <= 0;
        this.GetItem(2)?.SetUIActive(t)
    }
    nWf(t) {
        var e;
        t < 0 || (e = this.cwf[t], (this._wf?.GetProxyByGridIndex(t))?.Refresh(e.Data))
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
        var t = this.GetExtendToggle(0)?.GetRootComponent();
        this.Q$l = new PhantomInteractGridMediumItemGrid_1.PhantomInteractGridMediumItemGrid, this.Q$l.CreateThenShowByActor(t.GetOwner()), this.Q$l.SetOnClickCallBack((t, e) => {
            this.OnClickCb(t, e)
        })
    }
    Refresh(t) {
        t && (t.IsSelected && PhantomInteractModel_1.PhantomInteractModel.CheckPhantomInteractUnlockRedDot(t.MonsterId) && PhantomInteractModel_1.PhantomInteractModel.SetPhantomInteractUnlockRedDot(t.MonsterId, !1), this.Q$l.Refresh(t, !1, this.GridIndex), this.SetToggleState(t.IsSelected))
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(t, !1, !1, !0)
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