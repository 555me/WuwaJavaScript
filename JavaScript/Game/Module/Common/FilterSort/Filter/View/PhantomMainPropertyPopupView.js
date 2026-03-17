"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomMainPropertyPopupView = exports.PropertyToggleGridProxy = exports.CostTabToggleGridProxy = exports.visionRefineCostTextIdRecord = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    CalabashDefine_1 = require("../../../../Calabash/CalabashDefine"),
    PhantomManagerConfigNewFetterItem_1 = require("../../../../Phantom/PhantomBattle/View/Item/PhantomManagerConfigNewFetterItem"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    FilterData_1 = require("../Model/FilterData");
exports.visionRefineCostTextIdRecord = {
    [1]: CalabashDefine_1.VISION_REFINE_TAB_COST1_TEXT_ID,
    3: CalabashDefine_1.VISION_REFINE_TAB_COST3_TEXT_ID,
    4: CalabashDefine_1.VISION_REFINE_TAB_COST4_TEXT_ID
};
class CostTabToggleGridProxy extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.j5e = void 0, this.Cost = 0, this.lhC = t => {
            1 === t && this.j5e && this.j5e(this.Cost)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.lhC]
        ]
    }
    Refresh(t, i, e) {
        this.Cost = t;
        var s = this.GetText(1),
            s = (s && (t = exports.visionRefineCostTextIdRecord[t]) && s.ShowTextNew(t), this.GetExtendToggle(0));
        s && s.SetToggleState(i ? 1 : 0, !1)
    }
    SetToggleFunction(t) {
        this.j5e = t
    }
    SetSelectedState(t) {
        var i = this.GetExtendToggle(0);
        i && i.SetToggleState(t ? 1 : 0, !1)
    }
    SetMarkVisible(t) {
        var i = this.GetItem(2);
        i && i.SetUIActive(t)
    }
}
exports.CostTabToggleGridProxy = CostTabToggleGridProxy;
class PropertyToggleGridProxy extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.j5e = void 0, this.Data = void 0, this.lhC = t => {
            this.j5e && this.j5e(1 === t, this.Data.FilterId, this.Data.Content ?? "")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.lhC]
        ]
    }
    OnStart() {
        this.GetTexture(2).SetUIActive(!0), this.GetSprite(3).SetUIActive(!1)
    }
    Refresh(t, i, e) {
        this.Data = t;
        var s = this.GetText(4),
            s = (s && s.SetText(t.Content ?? ""), this.GetTexture(2)),
            t = (s && this.SetTextureByPath(t.GetIconPath() ?? "", s), this.GetExtendToggle(0));
        t && t.SetToggleState(i ? 1 : 0)
    }
    SetToggleFunction(t) {
        this.j5e = t
    }
    SetSelectedState(t) {
        var i = this.GetExtendToggle(0);
        i && i.SetToggleState(t ? 1 : 0)
    }
}
exports.PropertyToggleGridProxy = PropertyToggleGridProxy;
class PhantomMainPropertyPopupView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.aho = void 0, this.C0t = void 0, this._Rg = void 0, this.Ihm = void 0, this.O5t = 4, this.FhC = new Map, this.NhC = [4, 3, 1], this.VhC = new Map, this.HhC = () => {
            var t = new CostTabToggleGridProxy;
            return t.SetToggleFunction(this.jhC), t
        }, this.$hC = () => {
            var t = new PropertyToggleGridProxy;
            return t.SetToggleFunction(this.WhC), t
        }, this.jhC = t => {
            this.KhC(t)
        }, this.WhC = (t, i, e) => {
            this.BuC(i, t, e), this.QhC(), this.XhC()
        }, this.YhC = t => {
            var i = 1 === t,
                t = this.Ihm?.GetScrollItemList();
            if (t) {
                for (const e of t) this.BuC(e.Data.FilterId, i, e.Data.Content ?? ""), e.SetSelectedState(i);
                this.XhC()
            }
        }, this.Fc_ = () => {
            this.FhC.clear();
            var t = this.Ihm?.GetScrollItemList();
            if (t)
                for (const i of t) i.SetSelectedState(!1);
            this.QhC(), this.XhC()
        }, this.p5t = () => {
            const e = new Map;
            this.FhC.forEach(t => {
                t.forEach((t, i) => {
                    e.set(i, t)
                })
            });
            var t = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId);
            t && t.SetSelectRuleData(26, e), this.C0t?.ConfirmFunction?.(), UiManager_1.UiManager.CloseView(this.Info.Name)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIExtendToggle],
            [3, UE.UIExtendToggle],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.YhC],
            [6, this.Fc_],
            [7, this.p5t]
        ]
    }
    async OnBeforeStartAsync() {
        this.C0t = this.OpenParam, await this.JhC(), this.zhC(), this.aho = new PhantomManagerConfigNewFetterItem_1.PhantomManagerConfigNewElementItem, await this.aho.CreateThenShowByActorAsync(this.GetItem(8).GetOwner()), this.FgC()
    }
    OnStart() {
        this.ZhC(), this.elC();
        var t = this.C0t?.DefaultSelectCostTab ?? 4;
        this.KhC(t)
    }
    async JhC() {
        var t = this.GetHorizontalLayout(0);
        t && (this._Rg = new GenericLayout_1.GenericLayout(t, this.HhC), await this._Rg.RefreshByDataAsync(this.NhC), this._Rg.SelectGridProxy(0))
    }
    FgC() {
        var t;
        this.aho.SetUiActive(void 0 !== this.C0t?.CurrentFetterId), void 0 !== this.C0t?.CurrentFetterId ? (t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this.C0t.CurrentFetterId), this.aho.Refresh(t.FetterElementPath), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "PhantomFilterSonataTips_1")) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "PhantomFilterSonataTips_2")
    }
    zhC() {
        var t = this.GetScrollViewWithScrollbar(4);
        t && (this.Ihm = new GenericScrollViewNew_1.GenericScrollViewNew(t, this.$hC))
    }
    KhC(t) {
        this.O5t = t, this.tlC(), this.ilC(), this.QhC(), this.XhC()
    }
    tlC() {
        var t = this._Rg?.GetLayoutItemList();
        if (t)
            for (const i of t) i.SetSelectedState(i.Cost === this.O5t)
    }
    elC() {
        var t = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId);
        t && (t = t.GetSelectRuleDataById(26)) && (this.FhC.clear(), t.forEach((t, i) => {
            for (const e of ConfigManager_1.ConfigManager.FilterConfig.GetCostByMainMainProp(i)) this.FhC.has(e) || this.FhC.set(e, new Map), this.FhC.get(e).set(i, t)
        }), this.XhC())
    }
    XhC() {
        var t = this._Rg?.GetLayoutItemList();
        if (t)
            for (const e of t) {
                var i = this.FhC.has(e.Cost) && 0 < this.FhC.get(e.Cost).size;
                e.SetMarkVisible(i)
            }
    }
    ZhC() {
        for (const s of this.NhC)
            if (!this.VhC.has(s)) {
                var t = [];
                for (const r of ConfigManager_1.ConfigManager.FilterConfig.GetMainPropIdsByCost(s)) {
                    var i = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleName(r, 4),
                        e = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleAttributeId(r, 4),
                        e = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexIcon(e);
                    t.push(new FilterData_1.FilterItemData(r, i, e))
                }
                this.VhC.set(s, t)
            }
    }
    ilC() {
        var t = this.VhC.get(this.O5t);
        t && this.Ihm?.RefreshByData(t, () => {
            this.rlC()
        })
    }
    rlC() {
        var t = this.FhC.get(this.O5t),
            i = this.Ihm?.GetScrollItemList();
        if (i)
            for (const s of i) {
                var e = t?.has(s.Data?.FilterId ?? 0) ?? !1;
                s.SetSelectedState(e)
            }
    }
    QhC() {
        var t = this.FhC.get(this.O5t);
        let i = !0;
        var e = this.VhC.get(this.O5t);
        if (e)
            for (const s of e)
                if (!t?.has(s.FilterId)) {
                    i = !1;
                    break
                } e = this.GetExtendToggle(3);
        e && e.SetToggleState(i ? 1 : 0, !1)
    }
    BuC(i, e, s) {
        for (const r of ConfigManager_1.ConfigManager.FilterConfig.GetCostByMainMainProp(i)) {
            let t = this.FhC.get(r);
            t || (t = new Map, this.FhC.set(r, t)), e ? t.set(i, s) : t.delete(i)
        }
    }
}
exports.PhantomMainPropertyPopupView = PhantomMainPropertyPopupView;
//# sourceMappingURL=PhantomMainPropertyPopupView.js.map