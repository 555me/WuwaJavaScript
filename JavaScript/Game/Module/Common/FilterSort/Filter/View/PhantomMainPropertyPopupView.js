"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.PhantomMainPropertyPopupView = exports.PropertyToggleGridProxy = exports.CostTabToggleGridProxy =
    exports.visionRefineCostTextIdRecord = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    CalabashDefine_1 = require("../../../../Calabash/CalabashDefine"),
    PhantomManagerConfigNewFetterItem_1 = require(
        "../../../../Phantom/PhantomBattle/View/Item/PhantomManagerConfigNewFetterItem"),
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
        super(...arguments), this.j5e = void 0, this.Cost = 0, this.C1C = t => {
            1 === t && this.j5e && this.j5e(this.Cost)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.C1C]
        ]
    }
    Refresh(t, i, e) {
        this.Cost = t;
        var s = this.GetText(1),
            s = (s && (t = exports.visionRefineCostTextIdRecord[t]) && s.ShowTextNew(t), this.GetExtendToggle(
                0));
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
        super(...arguments), this.j5e = void 0, this.Data = void 0, this.C1C = t => {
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
            [0, this.C1C]
        ]
    }
    OnStart() {
        this.GetTexture(2)
            .SetUIActive(!0), this.GetSprite(3)
            .SetUIActive(!1)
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
        super(...arguments), this.aho = void 0, this.C0t = void 0, this._Rg = void 0, this.Ihm = void 0, this
            .O5t = 4, this.Q1C = new Map, this.X1C = [4, 3, 1], this.Y1C = new Map, this.J1C = () => {
                var t = new CostTabToggleGridProxy;
                return t.SetToggleFunction(this.z1C), t
            }, this.Z1C = () => {
                var t = new PropertyToggleGridProxy;
                return t.SetToggleFunction(this.e_C), t
            }, this.z1C = t => {
                this.t_C(t)
            }, this.e_C = (t, i, e) => {
                this.SgC(i, t, e), this.i_C(), this.r_C()
            }, this.o_C = t => {
                var i = 1 === t,
                    t = this.Ihm?.GetScrollItemList();
                if (t) {
                    for (const e of t) this.SgC(e.Data.FilterId, i, e.Data.Content ?? ""), e.SetSelectedState(
                    i);
                    this.r_C()
                }
            }, this.Fc_ = () => {
                this.Q1C.clear();
                var t = this.Ihm?.GetScrollItemList();
                if (t)
                    for (const i of t) i.SetSelectedState(!1);
                this.i_C(), this.r_C()
            }, this.p5t = () => {
                const e = new Map;
                this.Q1C.forEach(t => {
                    t.forEach((t, i) => {
                        e.set(i, t)
                    })
                });
                var t = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId);
                t && t.SetSelectRuleData(26, e), this.C0t?.ConfirmFunction?.(), UiManager_1.UiManager.CloseView(
                    this.Info.Name)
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
            [3, this.o_C],
            [6, this.Fc_],
            [7, this.p5t]
        ]
    }
    async OnBeforeStartAsync() {
        this.C0t = this.OpenParam, await this.n_C(), this.s_C(), this.aho =
            new PhantomManagerConfigNewFetterItem_1.PhantomManagerConfigNewElementItem, await this.aho
            .CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner()), this.CSC()
    }
    OnStart() {
        this.a_C(), this.h_C();
        var t = this.C0t?.DefaultSelectCostTab ?? 4;
        this.t_C(t)
    }
    async n_C() {
        var t = this.GetHorizontalLayout(0);
        t && (this._Rg = new GenericLayout_1.GenericLayout(t, this.J1C), await this._Rg.RefreshByDataAsync(this
            .X1C), this._Rg.SelectGridProxy(0))
    }
    CSC() {
        var t;
        this.aho.SetUiActive(void 0 !== this.C0t?.CurrentFetterId), void 0 !== this.C0t?.CurrentFetterId ? (t =
            ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this.C0t.CurrentFetterId),
            this.aho.Refresh(t.FetterElementPath), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9),
                "PhantomFilterSonataTips_1")) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9),
            "PhantomFilterSonataTips_2")
    }
    s_C() {
        var t = this.GetScrollViewWithScrollbar(4);
        t && (this.Ihm = new GenericScrollViewNew_1.GenericScrollViewNew(t, this.Z1C))
    }
    t_C(t) {
        this.O5t = t, this.l_C(), this.__C(), this.i_C(), this.r_C()
    }
    l_C() {
        var t = this._Rg?.GetLayoutItemList();
        if (t)
            for (const i of t) i.SetSelectedState(i.Cost === this.O5t)
    }
    h_C() {
        var t = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId);
        t && (t = t.GetSelectRuleDataById(26)) && (this.Q1C.clear(), t.forEach((t, i) => {
            for (const e of ConfigManager_1.ConfigManager.FilterConfig.GetCostByMainMainProp(i))
                this.Q1C.has(e) || this.Q1C.set(e, new Map), this.Q1C.get(e)
                .set(i, t)
        }), this.r_C())
    }
    r_C() {
        var t = this._Rg?.GetLayoutItemList();
        if (t)
            for (const e of t) {
                var i = this.Q1C.has(e.Cost) && 0 < this.Q1C.get(e.Cost)
                    .size;
                e.SetMarkVisible(i)
            }
    }
    a_C() {
        for (const s of this.X1C)
            if (!this.Y1C.has(s)) {
                var t = [];
                for (const r of ConfigManager_1.ConfigManager.FilterConfig.GetMainPropIdsByCost(s)) {
                    var i = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleName(r, 4),
                        e = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleAttributeId(r, 4),
                        e = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexIcon(e);
                    t.push(new FilterData_1.FilterItemData(r, i, e))
                }
                this.Y1C.set(s, t)
            }
    }
    __C() {
        var t = this.Y1C.get(this.O5t);
        t && this.Ihm?.RefreshByData(t, () => {
            this.u_C()
        })
    }
    u_C() {
        var t = this.Q1C.get(this.O5t),
            i = this.Ihm?.GetScrollItemList();
        if (i)
            for (const s of i) {
                var e = t?.has(s.Data?.FilterId ?? 0) ?? !1;
                s.SetSelectedState(e)
            }
    }
    i_C() {
        var t = this.Q1C.get(this.O5t);
        let i = !0;
        var e = this.Y1C.get(this.O5t);
        if (e)
            for (const s of e)
                if (!t?.has(s.FilterId)) {
                    i = !1;
                    break
                } e = this.GetExtendToggle(3);
        e && e.SetToggleState(i ? 1 : 0, !1)
    }
    SgC(i, e, s) {
        for (const r of ConfigManager_1.ConfigManager.FilterConfig.GetCostByMainMainProp(i)) {
            let t = this.Q1C.get(r);
            t || (t = new Map, this.Q1C.set(r, t)), e ? t.set(i, s) : t.delete(i)
        }
    }
}
exports.PhantomMainPropertyPopupView = PhantomMainPropertyPopupView;
//# sourceMappingURL=PhantomMainPropertyPopupView.js.map
