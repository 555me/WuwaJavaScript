"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SortEntrance = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    DynamicMaskButton_1 = require("../../../../DynamicMask/DynamicMaskButton"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    FilterSortController_1 = require("../../FilterSortController"),
    FilterSortDefine_1 = require("../../FilterSortDefine"),
    SortViewData_1 = require("../Model/SortViewData");
class SortItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.BUt = void 0, this.he = "", this.j5e = void 0, this.MUt = void 0, this.gDt =
            t => {
                1 === t && this.j5e?.(this.BUt.RuleId, this.he)
            }, this.Lke = () => !this.MUt || this.MUt(this.BUt.RuleId)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [1, this.gDt]
        ]
    }
    OnStart() {
        this.GetExtendToggle(1)
            .CanExecuteChange.Bind(this.Lke)
    }
    qWe() {
        this.he = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleName(this.BUt.RuleId, this.BUt.DataType),
            this.GetText(0)
            .SetText(this.he)
    }
    bUt(t) {
        this.GetExtendToggle(1)
            .SetToggleStateForce(t ? 1 : 0, !1)
    }
    SetToggleFunction(t) {
        this.j5e = t
    }
    SetCanExecuteChange(t) {
        this.MUt = t
    }
    SetToggleStateForce(t) {
        this.GetExtendToggle(1)
            .SetToggleStateForce(t ? 1 : 0, !1)
    }
    Refresh(t, i, s) {
        this.BUt = t, this.qWe(), this.bUt(this.BUt.SelectedRule === this.BUt.RuleId)
    }
    GetKey(t, i) {
        return t.RuleId
    }
}
class SortEntrance extends UiPanelBase_1.UiPanelBase {
    constructor(t, i) {
        super(), this.UpdateDataListFunction = i, this.kCm = new Map, this.OCm = FilterSortDefine_1
            .FILTER_SORT_UNVALUE_UNIQUE_ID, this.hDt = void 0, this.Ufa = !1, this._Dt = 1, this.Mne = 0, this
            .$Fa = void 0, this._7c = "", this.vUt = 1, this.ypt = [], this.lDt = [], this.qUt = void 0, this
            .GUt = !1, this.lLt = void 0, this.NUt = () => {
                var t;
                this.GUt ? (this.GetExtendToggle(0)
                    .SetToggleState(0), t = new SortViewData_1.SortViewData(this.hDt.UniqueId, this.vTt),
                    FilterSortController_1.FilterSortController.OpenSortView(t)) : (t = this
                    .GetScrollViewWithScrollbar(3)
                    .RootUIComp.bIsUIActive, this.OUt(!t))
            }, this.vTt = () => {
                this.kUt(), this.qpt(!1)
            }, this.BUt = t => {
                this.hDt.SetIsAscending(1 === t), this.qpt(!1)
            }, this.FUt = () => {
                this.GetExtendToggle(0)
                    .SetToggleState(0, !0)
            }, this.IUt = () => {
                var t = new SortItem;
                return t.SetToggleFunction(this.TUt), t.SetCanExecuteChange(this.Lke), t
            }, this.TUt = (t, i) => {
                this.xUt(), this.hDt.SetSelectBaseSort([t, i]), this.kUt(), this.qpt(!1), this.GetExtendToggle(
                        0)
                    .SetToggleState(0, !0)
            }, this.Lke = t => {
                return this.hDt.GetSelectBaseSort()[0] !== t
            }, this.CreateThenShowByActor(t.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIExtendToggle],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.NUt],
            [2, this.BUt]
        ]
    }
    OnStart() {
        this.qUt = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this.IUt,
                this.GetItem(4)
                .GetOwner()), this.GetExtendToggle(0)
            .SetToggleStateForce(0, !1)
    }
    OnBeforeDestroy() {
        this.lLt?.Destroy(), this.XFa();
        for (const t of this.kCm.values()) ModelManager_1.ModelManager.SortModel.DeleteSortResultData(t);
        this.kCm.clear()
    }
    XFa() {
        var t;
        this.$Fa && 0 !== this._Dt && (t = this.hDt.ConvertToStorageData(), ModelManager_1.ModelManager
            .SortModel.SetSortConfigData(this.$Fa, this._Dt, t, this._7c))
    }
    mDt(t, i, s) {
        this._Dt = t, this.Mne = ConfigManager_1.ConfigManager.SortConfig.GetSortId(t), this.$Fa = i ?? void 0,
            this._7c = s ?? ""
    }
    VUt() {
        var t = ConfigManager_1.ConfigManager.SortConfig.GetSortConfig(this.Mne);
        this.GUt = 0 < t.AttributeSortList.length
    }
    HUt() {
        var t = ConfigManager_1.ConfigManager.SortConfig.GetSortConfig(this.Mne);
        this.vUt = t.DataId
    }
    dDt(t) {
        var i = this.GetUniqueIdByGroupId(this._Dt);
        if (this.hDt = ModelManager_1.ModelManager.SortModel.GetSortResultData(i), !this.hDt || this.Ufa) {
            if (!this.hDt) {
                var i = ConfigManager_1.ConfigManager.SortConfig.GetSortConfig(this.Mne),
                    i = t?.SelectBaseSort ?? i.BaseSortList[0],
                    s = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleName(i, this.vUt),
                    i = (this.hDt = new SortViewData_1.SortResultData, this.hDt.SetConfigId(this.Mne), this.hDt
                        .SetSelectBaseSort([i, s]), this.GetExtendToggle(2));
                if (void 0 !== t?.IsAscending ? this.hDt.SetIsAscending(t?.IsAscending) : this.hDt
                    .SetIsAscending(1 === i.GetToggleState()), t?.SelectAttributeSort && 0 < t
                    .SelectAttributeSort.length) {
                    var e = new Map;
                    for (const r of t.SelectAttributeSort) {
                        var h = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleName(r, this.vUt);
                        e.set(r, h)
                    }
                    this.hDt.SetSelectAttributeSort(e)
                }
                ModelManager_1.ModelManager.SortModel.SetSortResultData(this.hDt), this.kCm.set(this._Dt, this
                    .hDt.UniqueId)
            }
            this.Ufa && ((s = this.hDt.GetSelectBaseSort()) && (i = ConfigManager_1.ConfigManager.SortConfig
                .GetSortRuleName(s[0], this.vUt), s[1] = i), this.Ufa = !1)
        }
    }
    OUt(t) {
        this.qUt.SetActive(t), t ? this.MLt() : this.TLt()
    }
    AUt() {
        if (this.OUt(!1), !this.GUt) {
            var t = ConfigManager_1.ConfigManager.SortConfig.GetSortConfig(this.Mne),
                i = [],
                s = this.hDt.GetSelectBaseSort()[0];
            for (const e of t.BaseSortList) i.push({
                RuleId: e,
                DataType: this.vUt,
                SelectedRule: s
            });
            this.qUt.RefreshByData(i)
        }
    }
    jUt() {
        var t = this.GetExtendToggle(2),
            i = this.hDt.GetIsAscending() ? 1 : 0;
        t.SetToggleState(i, !1)
    }
    xUt() {
        var t = this.hDt.GetSelectBaseSort();
        this.qUt.GetScrollItemByKey(t[0])
            .SetToggleStateForce(!1)
    }
    kUt() {
        var t = this.hDt.ShowAllSortContent();
        this.GetText(1)
            .SetText(t)
    }
    qpt(t) {
        let i = this.ypt;
        var s, e = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(this.OCm);
        e && (s = ConfigManager_1.ConfigManager.FilterConfig.GetFilterId(this._Dt), e = e.GetSelectRuleData(),
                i = ModelManager_1.ModelManager.FilterModel.GetFilterList(i, s, e)), ModelManager_1.ModelManager
            .SortModel.SortDataList(i, this.Mne, this.hDt, ...this.lDt), this.UpdateDataListFunction?.(i, t, 1)
    }
    async MLt() {
        this.lLt || (this.lLt = new DynamicMaskButton_1.DynamicMaskButton, this.lLt.SetButtonFunction(this.FUt),
            await this.lLt.Init()), this.lLt.SetAttachChildItem(this.RootItem), this.lLt.SetActive(!0)
    }
    TLt() {
        this.lLt && (this.lLt.ResetItemParent(), this.lLt.SetActive(!1))
    }
    WUt() {
        this.SetActive(0 < this.Mne)
    }
    UpdateData(t, i, ...s) {
        this.mDt(t), this.WUt(), this.Mne <= 0 || (this.ypt = i, this.lDt = s, this.VUt(), this.HUt(), this
        .dDt(), this.AUt(), this.jUt(), this.kUt(), this.qpt(!0))
    }
    UpdateDataWithConfig(t, i, s, e = "", ...h) {
        var r = ConfigManager_1.ConfigManager.SortConfig.GetSortFilterConfig(i);
        2 === r.SaveMode || 3 === r.SaveMode ? this.UpdateData(t, s, ...h) : (this.XFa(), this.mDt(t, i, e),
            this.WUt(), this.Mne <= 0 || (this.ypt = s, this.lDt = h, r = ModelManager_1.ModelManager
                .SortModel.GetSortConfigData(i, this._Dt, e), this.VUt(), this.HUt(), this.dDt(r), this
                .AUt(), this.jUt(), this.kUt(), this.qpt(!0)))
    }
    SetResultDataDirty() {
        this.Ufa = !0
    }
    SetSortToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(2)
            .SetToggleStateForce(t)
    }
    GetUniqueIdByGroupId(t) {
        return this.kCm.get(t) ?? FilterSortDefine_1.FILTER_SORT_UNVALUE_UNIQUE_ID
    }
    DeleteUniqueIdByGroupId(t) {
        var i = this.kCm.get(t);
        i && (ModelManager_1.ModelManager.SortModel.DeleteSortResultData(i), this.kCm.delete(t))
    }
    SetFilterUniqueId(t) {
        this.OCm = t
    }
}
exports.SortEntrance = SortEntrance;
//# sourceMappingURL=SortEntrance.js.map
