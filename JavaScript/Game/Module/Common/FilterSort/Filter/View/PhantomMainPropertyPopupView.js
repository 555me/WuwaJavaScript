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
        super(...arguments), this.j5e = void 0, this.Cost = 0, this.alC = t => {
            1 === t && this.j5e && this.j5e(this.Cost)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.alC]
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
        super(...arguments), this.j5e = void 0, this.Data = void 0, this.alC = t => {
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
            [0, this.alC]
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
        super(...arguments), this.aho = void 0, this.C0t = void 0, this._Rg = void 0, this.Ihm = void 0, this.O5t = 4, this.OlC = new Map, this.GlC = [4, 3, 1], this.FlC = new Map, this.NlC = () => {
            var t = new CostTabToggleGridProxy;
            return t.SetToggleFunction(this.VlC), t
        }, this.HlC = () => {
            var t = new PropertyToggleGridProxy;
            return t.SetToggleFunction(this.jlC), t
        }, this.VlC = t => {
            this.$lC(t)
        }, this.jlC = (t, i, e) => {
            this.zcC(i, t, e), this.WlC(), this.KlC()
        }, this.QlC = t => {
            var i = 1 === t,
                t = this.Ihm?.GetScrollItemList();
            if (t) {
                for (const e of t) this.zcC(e.Data.FilterId, i, e.Data.Content ?? ""), e.SetSelectedState(i);
                this.KlC()
            }
        }, this.Fc_ = () => {
            this.OlC.clear();
            var t = this.Ihm?.GetScrollItemList();
            if (t)
                for (const i of t) i.SetSelectedState(!1);
            this.WlC(), this.KlC()
        }, this.p5t = () => {
            const e = new Map;
            this.OlC.forEach(t => {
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
            [3, this.QlC],
            [6, this.Fc_],
            [7, this.p5t]
        ]
    }
    async OnBeforeStartAsync() {
        this.C0t = this.OpenParam, await this.XlC(), this.YlC(), this.aho = new PhantomManagerConfigNewFetterItem_1.PhantomManagerConfigNewElementItem, await this.aho.CreateThenShowByActorAsync(this.GetItem(8).GetOwner()), this.V0C()
    }
    OnStart() {
        this.JlC(), this.zlC();
        var t = this.C0t?.DefaultSelectCostTab ?? 4;
        this.$lC(t)
    }
    async XlC() {
        var t = this.GetHorizontalLayout(0);
        t && (this._Rg = new GenericLayout_1.GenericLayout(t, this.NlC), await this._Rg.RefreshByDataAsync(this.GlC), this._Rg.SelectGridProxy(0))
    }
    V0C() {
        var t;
        this.aho.SetUiActive(void 0 !== this.C0t?.CurrentFetterId), void 0 !== this.C0t?.CurrentFetterId ? (t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this.C0t.CurrentFetterId), this.aho.Refresh(t.FetterElementPath), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "PhantomFilterSonataTips_1")) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "PhantomFilterSonataTips_2")
    }
    YlC() {
        var t = this.GetScrollViewWithScrollbar(4);
        t && (this.Ihm = new GenericScrollViewNew_1.GenericScrollViewNew(t, this.HlC))
    }
    $lC(t) {
        this.O5t = t, this.ZlC(), this.e1C(), this.WlC(), this.KlC()
    }
    ZlC() {
        var t = this._Rg?.GetLayoutItemList();
        if (t)
            for (const i of t) i.SetSelectedState(i.Cost === this.O5t)
    }
    zlC() {
        var t = ModelManager_1.ModelManager.FilterModel?.GetFilterResultData(this.C0t.UniqueId);
        t && (t = t.GetSelectRuleDataById(26)) && (this.OlC.clear(), t.forEach((t, i) => {
            for (const e of ConfigManager_1.ConfigManager.FilterConfig.GetCostByMainMainProp(i)) this.OlC.has(e) || this.OlC.set(e, new Map), this.OlC.get(e).set(i, t)
        }), this.KlC())
    }
    KlC() {
        var t = this._Rg?.GetLayoutItemList();
        if (t)
            for (const e of t) {
                var i = this.OlC.has(e.Cost) && 0 < this.OlC.get(e.Cost).size;
                e.SetMarkVisible(i)
            }
    }
    JlC() {
        for (const s of this.GlC)
            if (!this.FlC.has(s)) {
                var t = [];
                for (const r of ConfigManager_1.ConfigManager.FilterConfig.GetMainPropIdsByCost(s)) {
                    var i = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleName(r, 4),
                        e = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleAttributeId(r, 4),
                        e = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexIcon(e);
                    t.push(new FilterData_1.FilterItemData(r, i, e))
                }
                this.FlC.set(s, t)
            }
    }
    e1C() {
        var t = this.FlC.get(this.O5t);
        t && this.Ihm?.RefreshByData(t, () => {
            this.t1C()
        })
    }
    t1C() {
        var t = this.OlC.get(this.O5t),
            i = this.Ihm?.GetScrollItemList();
        if (i)
            for (const s of i) {
                var e = t?.has(s.Data?.FilterId ?? 0) ?? !1;
                s.SetSelectedState(e)
            }
    }
    WlC() {
        var t = this.OlC.get(this.O5t);
        let i = !0;
        var e = this.FlC.get(this.O5t);
        if (e)
            for (const s of e)
                if (!t?.has(s.FilterId)) {
                    i = !1;
                    break
                } e = this.GetExtendToggle(3);
        e && e.SetToggleState(i ? 1 : 0, !1)
    }
    zcC(i, e, s) {
        for (const r of ConfigManager_1.ConfigManager.FilterConfig.GetCostByMainMainProp(i)) {
            let t = this.OlC.get(r);
            t || (t = new Map, this.OlC.set(r, t)), e ? t.set(i, s) : t.delete(i)
        }
    }
}
exports.PhantomMainPropertyPopupView = PhantomMainPropertyPopupView;
//# sourceMappingURL=PhantomMainPropertyPopupView.js.map