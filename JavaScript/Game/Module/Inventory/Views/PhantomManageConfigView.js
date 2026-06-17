"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManageConfigView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    PhantomManagePlanConfigAll_1 = require("../../../../Core/Define/ConfigQuery/PhantomManagePlanConfigAll"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    CommonInputViewController_1 = require("../../Common/InputView/Controller/CommonInputViewController"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    InventoryDefine_1 = require("../InventoryDefine"),
    PhantomManageConfigItem_1 = require("../Items/PhantomManageConfigItem"),
    PhantomManageConfigTypeItem_1 = require("../Items/PhantomManageConfigTypeItem"),
    PhantomManageSettingTitleItem_1 = require("../Items/PhantomManageSettingTitleItem"),
    PhantomManageConfigViewModel_1 = require("./PhantomManageConfigViewModel");
class PhantomManageConfigView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.yil = void 0, this.nGu = void 0, this.sGu = void 0, this.aGu = void 0, this
            .Drd = void 0, this.xrd = void 0, this.hGu = void 0, this.lGu = void 0, this.Vxe = void 0, this
            .Gdd = !1, this.fFd = !0, this.OnPlayingStartSequenceAsync = () => {
                this.Drd?.Play(), this.xrd?.Play()
            }, this.fTu = t => {
                if (0 === t) {
                    this.iw1();
                    var i = this.yil.GetSelectType(),
                        e = this.yil.GetSelectIndex(i);
                    const t = ModelManager_1.ModelManager.InventoryModel.GetPhantomManageConfigByTypeAndIndex(i,
                        e);
                    this._Gu(!0, t)
                } else 2 === t ? (this.Fwi(), this.mGe(), this.Bgt()) : 3 === t ? (this.uGu(), this.cjc(), this
                        .cGu(), this.dGu(), this.Bgt(), this.Fwi(), this.yil.GetEditState() || this.mGe()) :
                    5 === t && this.mGe()
            }, this.mGu = t => {
                var i = this.yil.GetSelectConfig();
                i.GetIndex() === t.GetIndex() && t.GetType() === i.GetType() || (this.Gdd = !0, this._Gu(!1, t))
            }, this.fGu = () => {
                var t = this.yil.GetSelectConfig();
                CommonInputViewController_1.CommonInputViewController.OpenSetPhantomManageConfigName(t
                .GetName(), this.gGu)
            }, this.CGu = () => {
                this.yil.GetEditState() ? this.pGu() : this.Wn()
            }, this.X4u = t => {
                var i = this.yil.GetEditState();
                let e = this.yil.GetSelectConfig()
                    .IsEmpty();
                return i && (i = this.yil.GetEditData(), e = this.DGu(i)), 0 !== t || !e || (
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(InventoryDefine_1
                        .EMPTY_CHECK_TEXT_ID), !1)
            }, this.UNu = t => {
                if (this.yil.GetEditState()) return i = this.yil.GetEditData(), 1 === t && this.DGu(i) ?
                    void this.DNu() : void this.yil.SetEditSwitch(1 === t);
                var i = this.yil.GetSelectConfig();
                1 === t && i.IsEmpty() ? this.DNu() : this.yGu(t)
            }, this.SGu = () => {
                this.yil.GetEditState() ? this.MGu() : this.yil.SetEditState(!0)
            }, this.EGu = (t, i) => {
                t && (this.yil.SetEditState(!1), ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsByTextId("PhantomProject_Warning11"), i) && this.IGu()
            }, this.TGu = () => {
                this.yil.GetEditState() ? this.bGu() : this.RGu()
            }, this.wGu = t => {
                t && UiManager_1.UiManager.OpenView("PhantomManageView")
            }, this.wWu = () => {
                var t = this.yil.GetSelectConfig(),
                    i = this.yil.GetEditData(),
                    e = this.yil.GetEditSwitch();
                t.IsEqual(e, i) ? this.LWu() : ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(346))
                    .FunctionMap.set(2, () => {
                        this.LWu()
                    }), t.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(t))
            }, this.djc = () => {
                var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(347);
                t.FunctionMap.set(2, () => {
                    var t = [];
                    for (const s of PhantomManagePlanConfigAll_1.configPhantomManagePlanConfigAll
                            .GetConfigList()) {
                        var i, e, o = new Protocol_1.Aki.Protocol.tZu,
                            r = (o.Pxu = s.Type, []);
                        for ([i, e] of s.RuleMap) r.push({
                            Bxu: i,
                            kxu: e.ArrayInt
                        });
                        var n = {
                            c5n: s.SlotIndex,
                            qjn: s.IsEnable,
                            H8n: MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s.Name),
                            Dxu: r
                        };
                        o.Axu = n, t.push(o)
                    }
                    ControllerHolder_1.ControllerHolder.InventoryController
                        .PhantomSettingBatchUpdateRequestAsync(t)
                        .then(t => {
                            t && (ScrollingTipsController_1.ScrollingTipsController
                                .ShowTipsByTextId("PhantomProject_Warning12"), this.Fwi(), this
                                .mGe(), this.Bgt(), this._Gu(!0))
                        })
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
            }, this.gGu = async t => {
                var i = this.yil.GetSelectConfig(),
                    e = i.Clone(),
                    t = (e.SetName(t), await ControllerHolder_1.ControllerHolder.InventoryController
                        .PhantomManageConfigUpdateRequest(i.GetType(), e.Integrate()));
                return t === Protocol_1.Aki.Protocol.Q4n.KRs && this._Gu(!1, i), t
            }, this.yGu = async t => {
                UiLayer_1.UiLayer.SetShowMaskLayer("ManageConfigSwitchClick", !0);
                var i = this.yil.GetSelectConfig(),
                    t = 1 === t,
                    e = i.Clone(),
                    e = (e.SetIsOn(t), await ControllerHolder_1.ControllerHolder.InventoryController
                        .PhantomManageConfigUpdateRequest(i.GetType(), e.Integrate()));
                e === Protocol_1.Aki.Protocol.Q4n.KRs ? (ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsByTextId(t ? "PhantomProject_Warning09" :
                        "PhantomProject_Warning10"), this._Gu(!1, i)) : (this.Vxe.SetConfigState(!
                    t), (e = this.GetTexture(12))
                    .SetChangeColor(!t, e.changeColor)), UiLayer_1.UiLayer.SetShowMaskLayer(
                    "ManageConfigSwitchClick", !1)
            }, this.AGu = () => {
                return new PhantomManageConfigTypeItem_1.PhantomManageConfigTypeItem
            }, this.PGu = () => {
                return new PhantomManageConfigItem_1.PhantomManageConfigItem
            }, this.xGu = () => {
                return new PhantomManageSettingTitleItem_1.PhantomManageSettingTitleItem
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UITexture],
            [13, UE.UIButtonComponent],
            [14, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.fGu],
            [9, this.CGu],
            [13, this.wWu],
            [14, this.djc]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [],
            i = (this.hGu = new ButtonItem_1.ButtonItem, t.push(this.hGu.CreateThenShowByActorAsync(this
                    .GetItem(11)
                    .GetOwner())), this.hGu.SetFunction(this.SGu), this.hGu.SetLocalTextNew(
                    "PhantomProject_EditButton"), this.lGu = new ButtonItem_1.ButtonItem, t.push(this.lGu
                    .CreateThenShowByActorAsync(this.GetItem(10)
                        .GetOwner())), this.lGu.SetFunction(this.TGu), this.lGu.SetLocalTextNew(
                    "PhantomProject_SiftButton"), this.Vxe = new ToggleSwitch, t.push(this.Vxe
                    .CreateThenShowByActorAsync(this.GetItem(6)
                        .GetOwner())), this.Vxe.OnClickedSwitch = this.UNu, this.Vxe.OnCheckCanChange = this
                .X4u, ModelManager_1.ModelManager.InventoryModel.GetPhantomManageConfigClear());
        i && t.push(ControllerHolder_1.ControllerHolder.InventoryController.PhantomManageConfigRequestAsync()),
            await Promise.all(t)
    }
    OnStart() {
        this.yil = new PhantomManageConfigViewModel_1.PhantomManageConfigViewModel, this.yil.Bind(this.fTu),
            this.nGu = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.AGu),
            PhantomManageConfigTypeItem_1.PhantomManageConfigTypeItem.ViewModel = this.yil, this.sGu =
            new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this.GetItem(2)
                .GetOwner(), this.PGu), PhantomManageConfigItem_1.PhantomManageConfigItem.CallbackBtnSelect =
            this.mGu, PhantomManageConfigItem_1.PhantomManageConfigItem.ViewModel = this.yil, this.aGu =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7), this.xGu,
                void 0, !0), PhantomManageSettingTitleItem_1.PhantomManageSettingTitleItem.ViewModel = this.yil,
            this.Drd = this.sGu.GetUiAnimController(), this.xrd = this.GetScrollViewWithScrollbar(7)
            .GetContent()
            .GetComponentByClass(UE.UIInturnAnimController.StaticClass()), this.yil.SetSelectType(Protocol_1.Aki
                .Protocol.Oxu.Proto_AutoLock), this.UiViewSequence?.AddSequenceFinishEvent("Start", this
                .OnPlayingStartSequenceAsync), this.UiViewSequence?.AddSequenceFinishEvent("UnSelect", () => {
                this.yil.GetEditState() || this.GetItem(3)
                    .SetUIActive(!1)
            })
    }
    OnBeforeDestroy() {
        this.yil.UnBind(this.fTu)
    }
    iw1() {
        var t = [],
            i = {
                Type: Protocol_1.Aki.Protocol.Oxu.Proto_AutoLock,
                Name: "PhantomProject_LockProject"
            },
            e = {
                Type: Protocol_1.Aki.Protocol.Oxu.Proto_AutoDisuse,
                Name: "PhantomProject_DiscardProject"
            };
        t.push(i), t.push(e), this.nGu.RefreshByData(t)
    }
    async Fwi() {
        var t = this.yil.GetSelectType(),
            t = ModelManager_1.ModelManager.InventoryModel.GetPhantomManageConfigByType(t),
            t = (await this.sGu?.RefreshByDataAsync(t), this.yil.GetSelectConfig());
        this.Gdd ? (Info_1.Info.IsInGamepad() || this.sGu?.ScrollToDisplayingIndex(t.GetDisplayIndex()), this
            .Gdd = !1) : this.fFd && this.sGu?.ScrollToGridIndex(t.GetIndex(), !1)
    }
    mGe() {
        var t = this.yil.GetSelectType(),
            i = this.yil.GetSelectConfig(),
            t = (this.Vxe.SetConfigType(t), this.yil.GetEditState()),
            t = t ? this.yil.GetEditSwitch() : i.GetIsOn(),
            e = (this.Vxe.SetConfigState(t), this.GetTexture(12));
        e.SetChangeColor(t, e.changeColor), this.GetText(4)
            .SetText(i.GetName())
    }
    Bgt() {
        var t = ModelManager_1.ModelManager.InventoryModel.GetSettingTitleItemDataList();
        this.aGu.RefreshByDataAsync(t)
    }
    cGu() {
        var t = this.yil.GetEditState();
        this.hGu.SetLocalTextNew(t ? "PhantomProject_SaveButton02" : "PhantomProject_EditButton")
    }
    uGu() {
        var t = this.yil.GetEditState(),
            t = (t && this.GetItem(3)
                .SetUIActive(!0), this.SetButtonUiActive(13, t), t ? "Select" : "UnSelect");
        this.UiViewSequence?.PlaySequence(t)
    }
    cjc() {
        var t = this.yil.GetEditState();
        this.SetButtonUiActive(14, !t)
    }
    dGu() {
        var t = this.yil.GetSelectConfig();
        this.yil.GetEditState() && this.yil.InitEditDataSwitch(t)
    }
    _Gu(t, i) {
        var e = this.yil.GetSelectType();
        i ? (this.yil.SetSelectConfig(i), this.yil.SetSelectIndex(e, i.GetIndex())) : (i = ModelManager_1
            .ModelManager.InventoryModel.GetPhantomManageConfigByType(e), this.yil.SetSelectConfig(i[0]),
            this.yil.SetSelectIndex(e, 0)), this.fFd = t
    }
    pGu() {
        const t = this.yil.GetSelectConfig();
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(337);
        i.FunctionMap.set(2, () => {
            t.Reset(!1, !1), this.yil.InitEditDataSwitch(t)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    Wn() {
        const t = this.yil.GetSelectType(),
            i = this.yil.GetSelectConfig();
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(336);
        e.FunctionMap.set(2, () => {
            i.Reset(!1, !0), this.UGu(t, i, !1, this.EGu)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    DNu() {
        this.Vxe.SetConfigState(!1);
        var t = this.GetTexture(12);
        t.SetChangeColor(!1, t.changeColor), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
            InventoryDefine_1.EMPTY_CHECK_TEXT_ID)
    }
    MGu() {
        const t = this.yil.GetEditSwitch();
        var i = this.yil.GetEditData();
        const e = this.yil.GetSelectType();
        var o = this.yil.GetSelectConfig(),
            r = this.DGu(i);
        const n = this.EGu,
            s = o.Clone();
        s.SetRuleIdMapValueList(i), r ? this.UGu(e, s, !1, n) : (!r && t && this.UGu(e, s, t, n), r || t || ((
                o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(335))
            .FunctionMap.set(2, () => {
                this.UGu(e, s, !0, n)
            }), o.FunctionMap.set(1, () => {
                this.UGu(e, s, t, n)
            }), o.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder
            .ConfirmBoxController.ShowConfirmBoxNew(o)))
    }
    async UGu(t, i, e, o) {
        UiLayer_1.UiLayer.SetShowMaskLayer("ManageConfigRequestUpdate", !0);
        i = i.Integrate(), void 0 !== e && (i.qjn = e), e = await ControllerHolder_1.ControllerHolder
            .InventoryController.PhantomManageConfigUpdateRequest(t, i);
        o && o(e === Protocol_1.Aki.Protocol.Q4n.KRs), UiLayer_1.UiLayer.SetShowMaskLayer(
            "ManageConfigRequestUpdate", !1)
    }
    DGu(t) {
        for (const i of t.values())
            if (0 !== i.length) return !1;
        return !0
    }
    BGu() {
        var t, i, e = this.yil.GetEditState(),
            o = new Map;
        let r = this.yil.GetSelectConfig()
            .GetRuleIdMapValueList();
        for ([t, i] of r = e ? this.yil.GetEditData() : r) {
            var n = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(t)
                .FilterType;
            o.set(n, i)
        }
        return o
    }
    bGu() {
        var t = this.yil.GetEditData();
        this.DGu(t) ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(InventoryDefine_1
            .EMPTY_CHECK_TEXT_ID) : (this.kGu(), this.IGu())
    }
    RGu() {
        var t = this.yil.GetSelectConfig();
        this.DGu(t.GetRuleIdMapValueList()) ? ScrollingTipsController_1.ScrollingTipsController
            .ShowTipsByTextId(InventoryDefine_1.EMPTY_CHECK_TEXT_ID) : (this.kGu(), this.IGu())
    }
    kGu() {
        var t = {
            ConfigId: ModelManager_1.ModelManager.InventoryModel.GetFilterIdConst(),
            SelectRuleMap: this.BGu()
        };
        ModelManager_1.ModelManager.FilterModel.SetFilterConfigData(4, 43, t, "")
    }
    LWu() {
        var t = this.yil.GetSelectConfig();
        this.yil.InitEditDataSwitch(t, !0), this.yil.SetEditState(!1)
    }
    IGu() {
        UiManager_1.UiManager.IsViewOpen("PhantomManageView") || UiManager_1.UiManager.IsViewHide(
                "PhantomManageView") ? UiManager_1.UiManager.CloseView("PhantomManageView", this.wGu) : this
            .wGu(!0)
    }
}
exports.PhantomManageConfigView = PhantomManageConfigView;
class ToggleSwitch extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickedSwitch = void 0, this.OnCheckCanChange = void 0, this.Y4u = () => {
            var t;
            return !this.OnCheckCanChange || (t = this.GetExtendToggle(0)
                .GetToggleState(), this.OnCheckCanChange(t))
        }, this.vGu = () => {
            var t;
            this.OnClickedSwitch && (t = this.GetExtendToggle(0)
                .GetToggleState(), this.OnClickedSwitch(t))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.vGu]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.Y4u)
    }
    SetConfigType(t) {
        t = t === Protocol_1.Aki.Protocol.Oxu.Proto_AutoLock ? "PhantomProject_LockProjectTip" :
            "PhantomProject_DiscardProjectTip";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t)
    }
    SetConfigState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(t)
    }
}
//# sourceMappingURL=PhantomManageConfigView.js.map
