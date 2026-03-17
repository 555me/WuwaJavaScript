"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomFilterPopupView = exports.MainPropertyItem = exports.StateToggleGridProxy = exports.QualityToggleGridProxy = void 0;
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
        super(...arguments), this.j5e = void 0, this.Data = void 0, this.lhC = t => {
            var i, t = 1 === t;
            this.ScrollViewDelegate && this.j5e && (i = this.ScrollViewDelegate.TryGetCachedData(this.GridIndex)) && this.j5e(t, i.FilterId, i.Content ?? "")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.lhC]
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
        super(...arguments), this.j5e = void 0, this.Data = void 0, this.lhC = t => {
            this.j5e && this.j5e(1 === t, this.Data.FilterId, this.Data.Content ?? "")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.lhC]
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
        super(...arguments), this.C0t = void 0, this._hC = void 0, this.hql = void 0, this.uhC = void 0, this.h8e = void 0, this.i7i = new Array, this.uZf = new Map, this.Z9i = 0, this.chC = void 0, this.dhC = void 0, this.CaptionItem = void 0, this.Ife = !1, this.mhC = !1, this.fhC = 26, this.I5t = () => {
            this.C0t.OnFilterViewClose?.(), UiManager_1.UiManager.CloseView(this.Info.Name)
        }, this.ghC = () => {
            this.C0t.ConfirmFunction?.(), this.phC(), this.vhC() || this.ChC()
        }, this.yhC = () => {
            var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
            t && (t.ClearSelectRuleData(), this.ShC(), this.MhC(), 0 !== this.Z9i ? (this.Z9i = 0, this.h8e?.SetSelectedIndex(0)) : this.C0t.ConfirmFunction?.(), this.phC(), this.vhC())
        }, this.EhC = () => {
            var t = new QualityToggleGridProxy;
            return t.SetToggleFunction(this.IhC), t
        }, this.ThC = () => {
            var t = new StateToggleGridProxy;
            return t.SetToggleFunction(this.RhC), t
        }, this.LhC = () => {
            var t = new MainPropertyItem;
            return t.SetDeleteCallback(this.bhC), t
        }, this.IhC = (t, i, e) => {
            var s = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
                r = s.GetSelectRuleDataById(24) ?? new Map;
            t ? r.set(i, e) : r.delete(i), s.SetSelectRuleData(24, r), this.ghC()
        }, this.RhC = (t, i, e) => {
            var s = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
                r = s?.GetSelectRuleDataById(28) ?? new Map;
            if (r.clear(), t && r.set(i, e), s.SetSelectRuleData(28, r), this.hql)
                for (const a of this.hql.GetLayoutItemList()) a.Data?.FilterId === i && t ? a.SetSelectedState(!0) : a.SetSelectedState(!1);
            this.ghC()
        }, this.AIf = (t, i) => {
            "Sequence_Change_Number" === i && this.ChC()
        }, this.whC = () => {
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
                        this.MhC(), this.ghC()
                    },
                    CurrentFetterId: 0 === i ? void 0 : i
                };
            UiManager_1.UiManager.OpenView("PhantomMainPropertyPopupView", i)
        }, this.bhC = t => {
            var i = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
                e = i?.GetSelectRuleDataById(this.fhC) ?? new Map;
            e.delete(t), i.SetSelectRuleData(this.fhC, e), this.MhC(), this.ghC()
        }, this.C8e = t => {
            this.Z9i = t, this.Ife && (this.PhC(), this.ghC())
        }, this.g8e = t => {
            return Number(t)
        }, this.m8e = t => {
            return new VisionEquipmentDropDownItem_1.VisionEquipmentDropDownItem(t)
        }, this.c8e = t => new VisionEquipmentDropDownTitleItem_1.VisionEquipmentDropDownTitleItem(t), this.AhC = () => {
            var t;
            const i = 2 === this.i4u(),
                e = this.DhC();
            0 !== e.length && (t = {
                Title: i ? "PhantomFilterCancelDiscardConfirmTitle" : "PhantomFilterDiscardConfirmTitle",
                SubTitle: i ? "PhantomFilterCancelDiscardDisplayTips" : "PhantomFilterDiscardDisplayTips",
                PhantomUniqueIdList: e.map(t => t.GetUniqueId()),
                OnCancel: () => {
                    i || this.UhC(e.map(t => t.GetUniqueId()), !i).then(this.ghC)
                },
                OnConfirm: () => {
                    var t;
                    i ? this.UhC(e.map(t => t.GetUniqueId()), !i).then(this.ghC) : (t = e.map(t => t.GetUniqueId()), ControllerHolder_1.ControllerHolder.InventoryController.ShowPhantomDiscardFusionTip(t).then(t => {
                        t && (this.ghC(), this.CloseMe())
                    }))
                },
                LeftTxtKey: i ? "PhantomFilterButtonText_Cancel" : "PhantomFilterButtonText_Confirm",
                RightTxtKey: i ? "PhantomFilterButtonText_Confirm" : "PhantomFilterButtonText_Merge"
            }, UiManager_1.UiManager.OpenView("PhantomBatchConfirmPopupView", t))
        }, this.xhC = () => {
            var t;
            const i = 1 === this.i4u(),
                e = this.DhC();
            0 !== e.length && (t = {
                Title: i ? "PhantomFilterCancelLockConfirmTitle" : "PhantomFilterLockConfirmTitle",
                SubTitle: i ? "PhantomFilterCancelLockDisplayTips" : "PhantomFilterLockDisplayTips",
                PhantomUniqueIdList: e.map(t => t.GetUniqueId()),
                OnConfirm: () => {
                    this.BhC(e.map(t => t.GetUniqueId()), !i).then(this.ghC)
                },
                LeftTxtKey: "PhantomFilterButtonText_Cancel",
                RightTxtKey: "PhantomFilterButtonText_Confirm"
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
            [5, this.whC],
            [9, this.yhC],
            [12, this.I5t]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.C0t = this.OpenParam, this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.CaptionItem.SetHelpBtnActive(!1), this.CaptionItem.SetCloseCallBack(this.I5t), t.push(this.khC()), this.chC = new ButtonItem_1.ButtonItem, t.push(this.chC.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())), this.dhC = new ButtonItem_1.ButtonItem, t.push(this.dhC.CreateThenShowByActorAsync(this.GetItem(11).GetOwner())), this.chC?.SetFunction(this.AhC), this.dhC?.SetFunction(this.xhC), this.qhC(), this.OhC(), this.GhC(), await Promise.all(t)
    }
    OnStart() {
        this.RootActor.OnSequencePlayEvent.Bind(this.AIf), this.aHi(), this.ShC();
        var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId)?.GetSelectRuleDataById(41);
        t && 0 < t.size && (this.fhC = 41), this.MhC(), this.phC(), this.ChC(), this.Ife = !0
    }
    OnBeforeShow() {
        this.vhC()
    }
    ChC() {
        var t = this.DhC(),
            i = this.GetText(8);
        i && LguiUtil_1.LguiUtil.SetLocalTextNew(i, "PhantomFilterCount", t.length)
    }
    v() {
        var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
        if (t)
            for (const i of t.GetSelectRuleData().values())
                if (0 < i.size) return !0;
        return !1
    }
    vhC() {
        var t = this.v();
        if (t !== this.mhC) {
            if (!(this.mhC = t)) return this.UiViewSequence?.PlaySequence("filtrate_Out"), !0;
            this.UiViewSequence?.PlaySequence("filtrate_In")
        }
        return !1
    }
    qhC() {
        var t = this.GetHorizontalLayout(2);
        t && (this._hC = new GenericLayout_1.GenericLayout(t, this.EhC))
    }
    OhC() {
        var t = this.GetHorizontalLayout(1);
        t && (this.hql = new GenericLayout_1.GenericLayout(t, this.ThC))
    }
    GhC() {
        var t = this.GetVerticalLayout(6);
        t && (this.uhC = new GenericLayout_1.GenericLayout(t, this.LhC))
    }
    ShC() {
        const s = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
        var t, i;
        s && (i = ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(s.ConfigId)) && ((t = (i = i.RuleList).find(t => 24 === ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(t).FilterType)) && (t = ModelManager_1.ModelManager.FilterModel.GetFilterItemDataList(t, s.ConfigId)) && 0 < t.length && this._hC?.RefreshByData(t, () => {
            var t = s.GetSelectRuleDataById(24),
                i = this._hC?.GetLayoutItemList();
            if (i)
                for (const e of i) t?.has(e.Data?.FilterId ?? 0) ? e.SetSelectedState(!0) : e.SetSelectedState(!1)
        }), t = i.find(t => 28 === ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(t).FilterType)) && (i = ModelManager_1.ModelManager.FilterModel.GetFilterItemDataList(t, s.ConfigId)) && 0 < i.length && this.hql?.RefreshByData(i, () => {
            var t = s.GetSelectRuleDataById(28),
                i = this.hql?.GetLayoutItemList();
            if (i)
                for (const e of i) t?.has(e.Data?.FilterId ?? 0) ? e.SetSelectedState(!0) : e.SetSelectedState(!1)
        })
    }
    MhC() {
        var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
        if (t) {
            t = t.GetSelectRuleDataById(this.fhC);
            const e = [];
            t?.forEach((t, i) => {
                e.push(new FilterData_1.FilterItemData(i, t))
            }), this.uhC?.RefreshByData(e)
        }
    }
    async khC() {
        this.h8e = new CommonDropDown_1.CommonDropDown(this.GetItem(4), this.m8e, this.c8e), await this.h8e.Init()
    }
    aHi() {
        var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupArray();
        this.uZf.clear(), this.i7i.length = 0, t.forEach(t => {
            this.i7i.push(t.Id), this.uZf.set(t.Id, t.SortId)
        }), this.i7i.sort((t, i) => this.uZf.get(i) - this.uZf.get(t)), this.i7i.unshift(0);
        t = (ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId))?.GetSelectRuleDataById(25);
        if (t && 0 < t.size) {
            const i = t.keys().next().value;
            t = this.i7i.findIndex(t => t === i); - 1 !== t && (this.Z9i = t)
        } else this.Z9i = 0;
        this.h8e.SetOnSelectCall(this.C8e), this.h8e.SetShowType(0), this.h8e.InitScroll(this.i7i, this.g8e, this.Z9i)
    }
    PhC() {
        var t, i = this.i7i[this.Z9i],
            e = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
            s = e?.GetSelectRuleDataById(25) ?? new Map;
        s.clear(), 0 < i && (t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(i), t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(t?.FetterGroupName, ""), s.set(i, t)), e.SetSelectRuleData(25, s)
    }
    i4u() {
        var i = this.DhC();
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
    phC() {
        var t = this.i4u();
        2 === t ? this.chC?.SetShowText("PhantomFilterQuickCancelDiscard") : this.chC?.SetShowText("PhantomFilterQuickDiscard"), 1 === t ? this.dhC?.SetShowText("PhantomFilterQuickCancelLock") : this.dhC?.SetShowText("PhantomFilterQuickLock")
    }
    DhC() {
        return this.C0t?.GetFilteredDataListFunc ? this.C0t.GetFilteredDataListFunc() : []
    }
    async UhC(t, i) {
        i = i ? Protocol_1.Aki.Protocol.Fxu.Proto_Disuse : Protocol_1.Aki.Protocol.Fxu.UTs;
        await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(t, i)
    }
    async BhC(t, i) {
        i = i ? Protocol_1.Aki.Protocol.Fxu.Z6n : Protocol_1.Aki.Protocol.Fxu.UTs;
        await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(t, i)
    }
}
exports.PhantomFilterPopupView = PhantomFilterPopupView;
//# sourceMappingURL=PhantomFilterPopupView.js.map