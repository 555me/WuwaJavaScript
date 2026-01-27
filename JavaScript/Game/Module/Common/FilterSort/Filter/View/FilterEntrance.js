"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FilterEntrance = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    FilterSortController_1 = require("../../FilterSortController"),
    FilterSortDefine_1 = require("../../FilterSortDefine"),
    FilterViewData_1 = require("../Model/FilterViewData");
class FilterEntrance extends UiPanelBase_1.UiPanelBase {
    constructor(t, i) {
        super(), this.UpdateDataListFunction = i, this.kCm = new Map, this.rRt = FilterSortDefine_1.FILTER_SORT_UNVALUE_UNIQUE_ID, this.hDt = void 0, this.ypt = [], this.lDt = [], this._Dt = void 0, this.Mne = 0, this.$Fa = void 0, this._7c = "", this.OnBtnClearClickCallback = void 0, this.uDt = () => {
            var t = new FilterViewData_1.FilterViewData(this.hDt.UniqueId, this.vTt);
            FilterSortController_1.FilterSortController.OpenFilterView(t)
        }, this.vTt = () => {
            this.XFa(), this.P5e(), this.qpt(!1)
        }, this.Ncm = () => {
            this.OnBtnClearClickCallback?.(), this.gPe()
        }, this.gPe = () => {
            ModelManager_1.ModelManager.FilterModel.ClearData(this.hDt.UniqueId), this.GetItem(1).SetUIActive(!1), this.XFa(), this.qpt(!1)
        }, this.cDt = t => {
            this.Mne === t && (this.qpt(!0), this.P5e())
        }, this.CreateThenShowByActor(t.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.uDt],
            [3, this.Ncm]
        ]
    }
    TryClearData() {
        var t;
        return !(this.Mne <= 0 || (t = this.hDt.ShowAllFilterContent(), StringUtils_1.StringUtils.IsBlank(t)) || (this.gPe(), 0))
    }
    OnStart() {
        this.GetItem(1).SetUIActive(!1), this.AddEventListener()
    }
    OnBeforeDestroy() {
        for (const t of this.kCm.values()) ModelManager_1.ModelManager.FilterModel.DeleteFilterResultData(t);
        this.kCm.clear(), this.RemoveEventListener()
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFilterDataUpdate, this.cDt)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFilterDataUpdate, this.cDt)
    }
    P5e() {
        var t = this.hDt.ShowAllFilterContent(),
            i = this.GetItem(1);
        StringUtils_1.StringUtils.IsBlank(t) ? i.SetUIActive(!1) : (i.SetUIActive(!0), this.GetText(2).SetText(t))
    }
    qpt(t) {
        var i, e = this.hDt.GetSelectRuleData(),
            e = ModelManager_1.ModelManager.FilterModel.GetFilterList(this.ypt, this.Mne, e),
            s = ModelManager_1.ModelManager.SortModel.GetSortResultData(this.rRt);
        s && (i = ConfigManager_1.ConfigManager.SortConfig.GetSortId(this._Dt), ModelManager_1.ModelManager.SortModel.SortDataList(e, i, s, ...this.lDt)), this.UpdateDataListFunction?.(e, t, 0)
    }
    GetSelectRuleDataMap() {
        return this.hDt.GetSelectRuleData()
    }
    mDt(t, i, e) {
        this._Dt = t, this.Mne = ConfigManager_1.ConfigManager.FilterConfig.GetFilterId(t), this.$Fa = i ?? void 0, this._7c = e ?? ""
    }
    XFa() {
        var t;
        this.$Fa && 0 !== this._Dt && (t = this.hDt.ConvertToStorageData(), ModelManager_1.ModelManager.FilterModel.SetFilterConfigData(this.$Fa, this._Dt, t, this._7c))
    }
    dDt(t) {
        var i = this.GetUniqueIdByGroupId(this._Dt);
        if (this.hDt = ModelManager_1.ModelManager.FilterModel.GetFilterResultData(i), !this.hDt) {
            this.hDt = new FilterViewData_1.FilterResultData, this.hDt.SetConfigId(this.Mne);
            const s = new Map;
            t?.SelectRuleMap.forEach((t, i) => {
                const e = new Map;
                ModelManager_1.ModelManager.FilterModel.GetFilterDataFuncByFilterType(i)(t).forEach(t => {
                    e.set(t.FilterId, t.Content)
                }), s.set(i, e)
            }), this.hDt.SetRuleData(s), ModelManager_1.ModelManager.FilterModel.SetFilterResultData(this.hDt), this.kCm.set(this._Dt, this.hDt.UniqueId)
        }
    }
    CDt() {
        this.SetActive(0 < this.Mne)
    }
    UpdateData(t, i, ...e) {
        this.mDt(t), this.CDt(), this.Mne <= 0 || (this.ypt = i, this.lDt = e, this.dDt(), this.P5e(), 0 === ConfigManager_1.ConfigManager.SortConfig.GetSortId(this._Dt) && this.qpt(!0))
    }
    UpdateDataWithConfig(t, i, e, s = "", ...r) {
        var h = ConfigManager_1.ConfigManager.SortConfig.GetSortFilterConfig(i);
        1 === h.SaveMode || 3 === h.SaveMode ? this.UpdateData(t, e, ...r) : (this.XFa(), this.mDt(t, i, s), this.CDt(), this.Mne <= 0 || (this.ypt = e, this.lDt = r, h = ModelManager_1.ModelManager.FilterModel.GetFilterConfigData(i, this._Dt, s), this.dDt(h), this.P5e(), 0 === ConfigManager_1.ConfigManager.SortConfig.GetSortId(this._Dt) && this.qpt(!0)))
    }
    SelectSingleById(i) {
        this.hDt?.ClearSelectRuleData();
        for (const s of ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(this.Mne).RuleList) {
            var t = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(s).FilterType,
                e = ModelManager_1.ModelManager.FilterModel.GetFilterItemDataList(s, this.Mne).find(t => t.FilterId === i);
            if (e) return this.hDt.AddSingleRuleData(t, i, e.Content ?? ""), this.vTt(), !0
        }
        return !1
    }
    GetUniqueIdByGroupId(t) {
        return this.kCm.get(t) ?? FilterSortDefine_1.FILTER_SORT_UNVALUE_UNIQUE_ID
    }
    SetSortUniqueId(t) {
        this.rRt = t
    }
}
exports.FilterEntrance = FilterEntrance;
//# sourceMappingURL=FilterEntrance.js.map