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
        super(...arguments), this.j5e = void 0, this.Data = void 0, this.alC = t => {
            var i, t = 1 === t;
            this.ScrollViewDelegate && this.j5e && (i = this.ScrollViewDelegate.TryGetCachedData(this.GridIndex)) && this.j5e(t, i.FilterId, i.Content ?? "")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.alC]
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
        super(...arguments), this.j5e = void 0, this.Data = void 0, this.alC = t => {
            this.j5e && this.j5e(1 === t, this.Data.FilterId, this.Data.Content ?? "")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.alC]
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
        super(...arguments), this.C0t = void 0, this.hlC = void 0, this.hql = void 0, this.llC = void 0, this.h8e = void 0, this.i7i = new Array, this.uZf = new Map, this.Z9i = 0, this._lC = void 0, this.ulC = void 0, this.CaptionItem = void 0, this.Ife = !1, this.clC = !1, this.dlC = 26, this.I5t = () => {
            this.C0t.OnFilterViewClose?.(), UiManager_1.UiManager.CloseView(this.Info.Name)
        }, this.mlC = () => {
            this.C0t.ConfirmFunction?.(), this.glC(), this.ClC() || this.flC()
        }, this.plC = () => {
            var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
            t && (t.ClearSelectRuleData(), this.vlC(), this.ylC(), 0 !== this.Z9i ? (this.Z9i = 0, this.h8e?.SetSelectedIndex(0)) : this.C0t.ConfirmFunction?.(), this.glC(), this.ClC())
        }, this.SlC = () => {
            var t = new QualityToggleGridProxy;
            return t.SetToggleFunction(this.MlC), t
        }, this.ElC = () => {
            var t = new StateToggleGridProxy;
            return t.SetToggleFunction(this.IlC), t
        }, this.TlC = () => {
            var t = new MainPropertyItem;
            return t.SetDeleteCallback(this.RlC), t
        }, this.MlC = (t, i, e) => {
            var s = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
                r = s.GetSelectRuleDataById(24) ?? new Map;
            t ? r.set(i, e) : r.delete(i), s.SetSelectRuleData(24, r), this.mlC()
        }, this.IlC = (t, i, e) => {
            var s = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
                r = s?.GetSelectRuleDataById(28) ?? new Map;
            if (r.clear(), t && r.set(i, e), s.SetSelectRuleData(28, r), this.hql)
                for (const a of this.hql.GetLayoutItemList()) a.Data?.FilterId === i && t ? a.SetSelectedState(!0) : a.SetSelectedState(!1);
            this.mlC()
        }, this.AIf = (t, i) => {
            "Sequence_Change_Number" === i && this.flC()
        }, this.LlC = () => {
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
                        this.ylC(), this.mlC()
                    },
                    CurrentFetterId: 0 === i ? void 0 : i
                };
            UiManager_1.UiManager.OpenView("PhantomMainPropertyPopupView", i)
        }, this.RlC = t => {
            var i = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
                e = i?.GetSelectRuleDataById(this.dlC) ?? new Map;
            e.delete(t), i.SetSelectRuleData(this.dlC, e), this.ylC(), this.mlC()
        }, this.C8e = t => {
            this.Z9i = t, this.Ife && (this.blC(), this.mlC())
        }, this.g8e = t => {
            return Number(t)
        }, this.m8e = t => {
            return new VisionEquipmentDropDownItem_1.VisionEquipmentDropDownItem(t)
        }, this.c8e = t => new VisionEquipmentDropDownTitleItem_1.VisionEquipmentDropDownTitleItem(t), this.wlC = () => {
            var t;
            const i = 2 === this.i4u(),
                e = this.PlC();
            0 !== e.length && (t = {
                Title: i ? "PhantomFilterCancelDiscardConfirmTitle" : "PhantomFilterDiscardConfirmTitle",
                SubTitle: i ? "PhantomFilterCancelDiscardDisplayTips" : "PhantomFilterDiscardDisplayTips",
                PhantomUniqueIdList: e.map(t => t.GetUniqueId()),
                OnLeft: () => {},
                OnMiddle: () => {
                    this.AlC(e.map(t => t.GetUniqueId()), !i).then(this.mlC)
                },
                LeftTxtKey: "PhantomFilterButtonText_Cancel",
                MiddleTxtKey: "PhantomFilterButtonText_Confirm"
            }, UiManager_1.UiManager.OpenView("PhantomBatchConfirmPopupView", t))
        }, this.DlC = () => {
            var t;
            const i = 1 === this.i4u(),
                e = this.PlC();
            0 !== e.length && (t = {
                Title: i ? "PhantomFilterCancelLockConfirmTitle" : "PhantomFilterLockConfirmTitle",
                SubTitle: i ? "PhantomFilterCancelLockDisplayTips" : "PhantomFilterLockDisplayTips",
                PhantomUniqueIdList: e.map(t => t.GetUniqueId()),
                OnLeft: () => {},
                OnMiddle: () => {
                    this.UlC(e.map(t => t.GetUniqueId()), !i).then(this.mlC)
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
            [5, this.LlC],
            [9, this.plC],
            [12, this.I5t]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.C0t = this.OpenParam, this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.CaptionItem.SetHelpBtnActive(!1), this.CaptionItem.SetCloseCallBack(this.I5t), t.push(this.xlC()), this._lC = new ButtonItem_1.ButtonItem, t.push(this._lC.CreateThenShowByActorAsync(this.GetItem(10).GetOwner())), this.ulC = new ButtonItem_1.ButtonItem, t.push(this.ulC.CreateThenShowByActorAsync(this.GetItem(11).GetOwner())), this._lC?.SetFunction(this.wlC), this.ulC?.SetFunction(this.DlC), this.BlC(), this.klC(), this.qlC(), await Promise.all(t)
    }
    OnStart() {
        this.RootActor.OnSequencePlayEvent.Bind(this.AIf), this.aHi(), this.vlC();
        var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId)?.GetSelectRuleDataById(41);
        t && 0 < t.size && (this.dlC = 41), this.ylC(), this.glC(), this.flC(), this.Ife = !0
    }
    OnBeforeShow() {
        this.ClC()
    }
    flC() {
        var t = this.PlC(),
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
    ClC() {
        var t = this.v();
        if (t !== this.clC) {
            if (!(this.clC = t)) return this.UiViewSequence?.PlaySequence("filtrate_Out"), !0;
            this.UiViewSequence?.PlaySequence("filtrate_In")
        }
        return !1
    }
    BlC() {
        var t = this.GetHorizontalLayout(2);
        t && (this.hlC = new GenericLayout_1.GenericLayout(t, this.SlC))
    }
    klC() {
        var t = this.GetHorizontalLayout(1);
        t && (this.hql = new GenericLayout_1.GenericLayout(t, this.ElC))
    }
    qlC() {
        var t = this.GetVerticalLayout(6);
        t && (this.llC = new GenericLayout_1.GenericLayout(t, this.TlC))
    }
    vlC() {
        const s = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
        var t, i;
        s && (i = ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(s.ConfigId)) && ((t = (i = i.RuleList).find(t => 24 === ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(t).FilterType)) && (t = ModelManager_1.ModelManager.FilterModel.GetFilterItemDataList(t, s.ConfigId)) && 0 < t.length && this.hlC?.RefreshByData(t, () => {
            var t = s.GetSelectRuleDataById(24),
                i = this.hlC?.GetLayoutItemList();
            if (i)
                for (const e of i) t?.has(e.Data?.FilterId ?? 0) ? e.SetSelectedState(!0) : e.SetSelectedState(!1)
        }), t = i.find(t => 28 === ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(t).FilterType)) && (i = ModelManager_1.ModelManager.FilterModel.GetFilterItemDataList(t, s.ConfigId)) && 0 < i.length && this.hql?.RefreshByData(i, () => {
            var t = s.GetSelectRuleDataById(28),
                i = this.hql?.GetLayoutItemList();
            if (i)
                for (const e of i) t?.has(e.Data?.FilterId ?? 0) ? e.SetSelectedState(!0) : e.SetSelectedState(!1)
        })
    }
    ylC() {
        var t = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.C0t.UniqueId);
        if (t) {
            t = t.GetSelectRuleDataById(this.dlC);
            const e = [];
            t?.forEach((t, i) => {
                e.push(new FilterData_1.FilterItemData(i, t))
            }), this.llC?.RefreshByData(e)
        }
    }
    async xlC() {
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
    blC() {
        var t, i = this.i7i[this.Z9i],
            e = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId),
            s = e?.GetSelectRuleDataById(25) ?? new Map;
        s.clear(), 0 < i && (t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(i), t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(t?.FetterGroupName, ""), s.set(i, t)), e.SetSelectRuleData(25, s)
    }
    i4u() {
        var i = this.PlC();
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
    glC() {
        var t = this.i4u();
        2 === t ? this._lC?.SetShowText("PhantomFilterQuickCancelDiscard") : this._lC?.SetShowText("PhantomFilterQuickDiscard"), 1 === t ? this.ulC?.SetShowText("PhantomFilterQuickCancelLock") : this.ulC?.SetShowText("PhantomFilterQuickLock")
    }
    PlC() {
        return this.C0t?.GetFilteredDataListFunc ? this.C0t.GetFilteredDataListFunc() : []
    }
    async AlC(t, i) {
        var e = i ? Protocol_1.Aki.Protocol.Fxu.Proto_Disuse : Protocol_1.Aki.Protocol.Fxu.UTs;
        await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(t, e) && (t = i ? "PhantomProject_Warning07" : "PhantomProject_Warning08", ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(t))
    }
    async UlC(t, i) {
        var e = i ? Protocol_1.Aki.Protocol.Fxu.Z6n : Protocol_1.Aki.Protocol.Fxu.UTs;
        await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(t, e) && (t = i ? "PhantomProject_Warning05" : "PhantomProject_Warning06", ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(t))
    }
}
exports.PhantomFilterPopupView = PhantomFilterPopupView;
//# sourceMappingURL=PhantomFilterPopupView.js.map