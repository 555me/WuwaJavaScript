"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.PhantomFilterPopupView = exports.MainPropertyItem = exports.StateToggleGridProxy = exports
    .QualityToggleGridProxy = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    CalabashDefine_1 = require("../../../../Calabash/CalabashDefine"),
    VisionEquipmentDropDownItem_1 = require("../../../../Phantom/Vision/View/VisionEquipmentDropDownItem"),
    VisionEquipmentDropDownTitleItem_1 = require("../../../../Phantom/Vision/View/VisionEquipmentDropDownTitleItem"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ButtonItem_1 = require("../../../Button/ButtonItem"),
    CommonDropDown_1 = require("../../../DropDown/CommonDropDown"),
    FilterData_1 = require("../Model/FilterData");
class QualityToggleGridProxy extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.j5e = void 0, this.Data = void 0, this.C1C = t => {
            var i, t = 1 === t;
            this.ScrollViewDelegate && this.j5e && (i = this.ScrollViewDelegate.TryGetCachedData(this
                .GridIndex)) && this.j5e(t, i.FilterId, i.Content ?? "")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.C1C]
        ]
    }
    Refresh(t, i, e) {
        this.Data = t;
        var s = this.GetText(1),
            s = (s && s.SetText(t.Content ?? ""), this.GetExtendToggle(0));
        s && s.SetToggleState(i ? 1 : 0)
    }
    SetToggleFunction(t) {
        this.j5e = t
    }
    SetSelectedState(t) {
        var i = this.GetExtendToggle(0);
        i && i.SetToggleState(t ? 1 : 0)
    }
}
exports.QualityToggleGridProxy = QualityToggleGridProxy;
class StateToggleGridProxy extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.j5e = void 0, this.Data = void 0, this.C1C = t => {
            this.j5e && this.j5e(1 === t, this.Data.FilterId, this.Data.Content ?? "")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.C1C]
        ]
    }
    Refresh(t, i, e) {
        this.Data = t;
        var s = this.GetText(1),
            s = (s && s.SetText(t.Content ?? ""), this.GetExtendToggle(0));
        s && s.SetToggleState(i ? 1 : 0, !1)
    }
    SetToggleFunction(t) {
        this.j5e = t
    }
    SetSelectedState(t) {
        var i = this.GetExtendToggle(0);
        i && i.SetToggleState(t ? 1 : 0, !1)
    }
}
exports.StateToggleGridProxy = StateToggleGridProxy;
class MainPropertyItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.OnDeleteCallback = void 0, this.co = () => {
            this.Data && this.OnDeleteCallback && this.OnDeleteCallback(this.Data.FilterId)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [2, UE.UIText],
            [1, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.co]
        ]
    }
    Refresh(t, i, e) {
        this.Data = t;
        var s = this.GetText(2),
            r = (s && s.SetText(t.Content ?? ""), this.GetText(1));
        if (r) {
            s = ConfigManager_1.ConfigManager.FilterConfig.GetCostByMainMainProp(t.FilterId);
            if (1 < s.length) r.SetText("-");
            else switch (s[0]) {
                case 1:
                    r.ShowTextNew(CalabashDefine_1.VISION_REFINE_TAB_COST1_TEXT_ID);
                    break;
                case 3:
                    r.ShowTextNew(CalabashDefine_1.VISION_REFINE_TAB_COST3_TEXT_ID);
                    break;
                case 4:
                    r.ShowTextNew(CalabashDefine_1.VISION_REFINE_TAB_COST4_TEXT_ID)
            }
        }
    }
    SetDeleteCallback(t) {
        this.OnDeleteCallback = t
    }
}
exports.MainPropertyItem = MainPropertyItem;
class PhantomFilterPopupView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.C0t = void 0, this.p1C = void 0, this.hql = void 0, this.v1C = void 0, this
            .h8e = void 0, this.i7i = new Array, this.uZf = new Map, this.Z9i = 0, this.y1C = void 0, this.S1C =
            void 0, this.CaptionItem = void 0, this.Ife = !1, this.M1C = !1, this.E1C = 26, this.I5t = () => {
                this.C0t.OnFilterViewClose?.(), UiManager_1.UiManager.CloseView(this.Info.Name)
            }, this.I1C = () => {
                this.C0t.ConfirmFunction?.(), this.R1C(), this.b1C() || this.T1C()
            }, this.L1C = () => {
                var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
                t && (t.ClearSelectRuleData(), this.w1C(), this.P1C(), 0 !== this.Z9i ? (this.Z9i = 0, this.h8e
                    ?.SetSelectedIndex(0)) : this.C0t.ConfirmFunction?.(), this.R1C(), this.b1C())
            }, this.A1C = () => {
                var t = new QualityToggleGridProxy;
                return t.SetToggleFunction(this.D1C), t
            }, this.U1C = () => {
                var t = new StateToggleGridProxy;
                return t.SetToggleFunction(this.x1C), t
            }, this.B1C = () => {
                var t = new MainPropertyItem;
                return t.SetDeleteCallback(this.k1C), t
            }, this.D1C = (t, i, e) => {
                var s = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
                    r = s.GetSelectRuleDataById(24) ?? new Map;
                t ? r.set(i, e) : r.delete(i), s.SetSelectRuleData(24, r), this.I1C()
            }, this.x1C = (t, i, e) => {
                var s = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
                    r = s?.GetSelectRuleDataById(28) ?? new Map;
                if (r.clear(), t && r.set(i, e), s.SetSelectRuleData(28, r), this.hql)
                    for (const a of this.hql.GetLayoutItemList()) a.Data?.FilterId === i && t ? a
                        .SetSelectedState(!0) : a.SetSelectedState(!1);
                this.I1C()
            }, this.AIf = (t, i) => {
                "Sequence_Change_Number" === i && this.T1C()
            }, this.q1C = () => {
                let t = 4;
                switch (this.C0t?.GroupId) {
                    case 54:
                        t = 3;
                        break;
                    case 55:
                        t = 1
                }
                var i = this.i7i[this.Z9i],
                    i = {
                        UniqueId: this.C0t.UniqueId,
                        DefaultSelectCostTab: t,
                        ConfirmFunction: () => {
                            this.P1C(), this.I1C()
                        },
                        CurrentFetterId: 0 === i ? void 0 : i
                    };
                UiManager_1.UiManager.OpenView("PhantomMainPropertyPopupView", i)
            }, this.k1C = t => {
                var i = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
                    e = i?.GetSelectRuleDataById(this.E1C) ?? new Map;
                e.delete(t), i.SetSelectRuleData(this.E1C, e), this.P1C(), this.I1C()
            }, this.C8e = t => {
                this.Z9i = t, this.Ife && (this.O1C(), this.I1C())
            }, this.g8e = t => {
                return Number(t)
            }, this.m8e = t => {
                return new VisionEquipmentDropDownItem_1.VisionEquipmentDropDownItem(t)
            }, this.c8e = t => new VisionEquipmentDropDownTitleItem_1.VisionEquipmentDropDownTitleItem(t), this
            .G1C = () => {
                var t;
                const i = 2 === this.i4u(),
                    e = this.F1C();
                0 !== e.length && (t = {
                    Title: i ? "PhantomFilterCancelDiscardConfirmTitle" :
                        "PhantomFilterDiscardConfirmTitle",
                    SubTitle: i ? "PhantomFilterCancelDiscardDisplayTips" :
                        "PhantomFilterDiscardDisplayTips",
                    PhantomUniqueIdList: e.map(t => t.GetUniqueId()),
                    OnLeft: () => {},
                    OnMiddle: () => {
                        this.N1C(e.map(t => t.GetUniqueId()), !i)
                            .then(this.I1C)
                    },
                    LeftTxtKey: "PhantomFilterButtonText_Cancel",
                    MiddleTxtKey: "PhantomFilterButtonText_Confirm"
                }, UiManager_1.UiManager.OpenView("PhantomBatchConfirmPopupView", t))
            }, this.V1C = () => {
                var t;
                const i = 1 === this.i4u(),
                    e = this.F1C();
                0 !== e.length && (t = {
                    Title: i ? "PhantomFilterCancelLockConfirmTitle" : "PhantomFilterLockConfirmTitle",
                    SubTitle: i ? "PhantomFilterCancelLockDisplayTips" : "PhantomFilterLockDisplayTips",
                    PhantomUniqueIdList: e.map(t => t.GetUniqueId()),
                    OnLeft: () => {},
                    OnMiddle: () => {
                        this.H1C(e.map(t => t.GetUniqueId()), !i)
                            .then(this.I1C)
                    },
                    LeftTxtKey: "PhantomFilterButtonText_Cancel",
                    MiddleTxtKey: "PhantomFilterButtonText_Confirm"
                }, UiManager_1.UiManager.OpenView("PhantomBatchConfirmPopupView", t))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.q1C],
            [9, this.L1C],
            [12, this.I5t]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.C0t = this.OpenParam, this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)),
            this.CaptionItem.SetHelpBtnActive(!1), this.CaptionItem.SetCloseCallBack(this.I5t), t.push(this
            .j1C()), this.y1C = new ButtonItem_1.ButtonItem, t.push(this.y1C.CreateThenShowByActorAsync(this
                .GetItem(10)
                .GetOwner())), this.S1C = new ButtonItem_1.ButtonItem, t.push(this.S1C
                .CreateThenShowByActorAsync(this.GetItem(11)
                    .GetOwner())), this.y1C?.SetFunction(this.G1C), this.S1C?.SetFunction(this.V1C), this.$1C(),
            this.W1C(), this.K1C(), await Promise.all(t)
    }
    OnStart() {
        this.RootActor.OnSequencePlayEvent.Bind(this.AIf), this.aHi(), this.w1C();
        var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId)
            ?.GetSelectRuleDataById(41);
        t && 0 < t.size && (this.E1C = 41), this.P1C(), this.R1C(), this.T1C(), this.Ife = !0
    }
    OnBeforeShow() {
        this.b1C()
    }
    T1C() {
        var t = this.F1C(),
            i = this.GetText(8);
        i && LguiUtil_1.LguiUtil.SetLocalTextNew(i, "PhantomFilterCount", t.length)
    }
    v() {
        var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
        if (t)
            for (const i of t.GetSelectRuleData()
                    .values())
                if (0 < i.size) return !0;
        return !1
    }
    b1C() {
        var t = this.v();
        if (t !== this.M1C) {
            if (!(this.M1C = t)) return this.UiViewSequence?.PlaySequence("filtrate_Out"), !0;
            this.UiViewSequence?.PlaySequence("filtrate_In")
        }
        return !1
    }
    $1C() {
        var t = this.GetHorizontalLayout(2);
        t && (this.p1C = new GenericLayout_1.GenericLayout(t, this.A1C))
    }
    W1C() {
        var t = this.GetHorizontalLayout(1);
        t && (this.hql = new GenericLayout_1.GenericLayout(t, this.U1C))
    }
    K1C() {
        var t = this.GetVerticalLayout(6);
        t && (this.v1C = new GenericLayout_1.GenericLayout(t, this.B1C))
    }
    w1C() {
        const s = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
        var t, i;
        s && (i = ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(s.ConfigId)) && ((t = (i = i
                .RuleList)
            .find(t => 24 === ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(t)
                .FilterType)) && (t = ModelManager_1.ModelManager.FilterModel.GetFilterItemDataList(t, s
            .ConfigId)) && 0 < t.length && this.p1C?.RefreshByData(t, () => {
            var t = s.GetSelectRuleDataById(24),
                i = this.p1C?.GetLayoutItemList();
            if (i)
                for (const e of i) t?.has(e.Data?.FilterId ?? 0) ? e.SetSelectedState(!0) : e
                    .SetSelectedState(!1)
        }), t = i.find(t => 28 === ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(t)
            .FilterType)) && (i = ModelManager_1.ModelManager.FilterModel.GetFilterItemDataList(t, s
            .ConfigId)) && 0 < i.length && this.hql?.RefreshByData(i, () => {
            var t = s.GetSelectRuleDataById(28),
                i = this.hql?.GetLayoutItemList();
            if (i)
                for (const e of i) t?.has(e.Data?.FilterId ?? 0) ? e.SetSelectedState(!0) : e
                    .SetSelectedState(!1)
        })
    }
    P1C() {
        var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
        if (t) {
            t = t.GetSelectRuleDataById(this.E1C);
            const e = [];
            t?.forEach((t, i) => {
                e.push(new FilterData_1.FilterItemData(i, t))
            }), this.v1C?.RefreshByData(e)
        }
    }
    async j1C() {
        this.h8e = new CommonDropDown_1.CommonDropDown(this.GetItem(4), this.m8e, this.c8e), await this.h8e
            .Init()
    }
    aHi() {
        var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupArray();
        this.uZf.clear(), this.i7i.length = 0, t.forEach(t => {
            this.i7i.push(t.Id), this.uZf.set(t.Id, t.SortId)
        }), this.i7i.sort((t, i) => this.uZf.get(i) - this.uZf.get(t)), this.i7i.unshift(0);
        t = (ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId))
            ?.GetSelectRuleDataById(25);
        if (t && 0 < t.size) {
            const i = t.keys()
                .next()
                .value;
            t = this.i7i.findIndex(t => t === i); - 1 !== t && (this.Z9i = t)
        } else this.Z9i = 0;
        this.h8e.SetOnSelectCall(this.C8e), this.h8e.SetShowType(0), this.h8e.InitScroll(this.i7i, this.g8e,
            this.Z9i)
    }
    O1C() {
        var t, i = this.i7i[this.Z9i],
            e = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
            s = e?.GetSelectRuleDataById(25) ?? new Map;
        s.clear(), 0 < i && (t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(i), t =
                ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(t?.FetterGroupName, ""), s.set(i, t)
                ), e.SetSelectRuleData(25, s)
    }
    i4u() {
        var i = this.F1C();
        if (0 !== i.length) {
            let t = void 0;
            for (const s of i) {
                var e = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(s.GetUniqueId());
                if (e) {
                    e = e.GetFunctionValueType();
                    if (void 0 === t) t = e;
                    else if (e !== t) return
                }
            }
            return t
        }
    }
    R1C() {
        var t = this.i4u();
        2 === t ? this.y1C?.SetShowText("PhantomFilterQuickCancelDiscard") : this.y1C?.SetShowText(
                "PhantomFilterQuickDiscard"), 1 === t ? this.S1C?.SetShowText("PhantomFilterQuickCancelLock") :
            this.S1C?.SetShowText("PhantomFilterQuickLock")
    }
    F1C() {
        return this.C0t?.GetFilteredDataListFunc ? this.C0t.GetFilteredDataListFunc() : []
    }
    async N1C(t, i) {
        var e = i ? Protocol_1.Aki.Protocol.Fxu.Proto_Disuse : Protocol_1.Aki.Protocol.Fxu.UTs;
        await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(t, e) && (t =
            i ? "PhantomProject_Warning07" : "PhantomProject_Warning08", ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId(t))
    }
    async H1C(t, i) {
        var e = i ? Protocol_1.Aki.Protocol.Fxu.Z6n : Protocol_1.Aki.Protocol.Fxu.UTs;
        await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(t, e) && (t =
            i ? "PhantomProject_Warning05" : "PhantomProject_Warning06", ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId(t))
    }
}
exports.PhantomFilterPopupView = PhantomFilterPopupView;
//# sourceMappingURL=PhantomFilterPopupView.js.map
