"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomInteractDetailViewModel = exports.PhantomInteractEditViewModel = exports.PhantomInteractEditGridViewModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager"),
    PhantomInteractDefine_1 = require("./PhantomInteractDefine");
class PhantomInteractEditGridViewModel {
    constructor(t) {
        this.Pe = void 0, this.IsSelected = !1, this.GridIndex = -1, this.IsInArea = !1, this.Pe = t
    }
    get MonsterId() {
        return this.Pe?.MonsterId ?? 0
    }
    get MonsterInfoId() {
        return this.Pe?.MonsterInfoId ?? 0
    }
    get SkinIds() {
        return this.Pe?.SkinIds ?? []
    }
    get EquippedSkin() {
        return this.Pe?.EquippedSkin ?? 0
    }
    get IsSpecial() {
        return this.Pe?.IsSpecial ?? !1
    }
    get Name() {
        return this.Pe?.Name ?? void 0
    }
    get Cost() {
        return this.Pe?.Cost ?? 0
    }
    get IsUnlocked() {
        return this.Pe?.IsUnlocked ?? !1
    }
    get InteractAreaId() {
        return this.Pe?.InteractAreaId ?? 0
    }
    get InSlotIndex() {
        return this.Pe?.InSlotIndex ?? -1
    }
    get IconPath() {
        return this.Pe?.IconPath ?? void 0
    }
    get HasSkin() {
        return this.Pe?.HasSkin ?? !1
    }
    get GetWayConfigId() {
        return this.Pe?.GetWayConfigId ?? 0
    }
    get SortId() {
        return this.Pe?.SortId ?? 0
    }
}
exports.PhantomInteractEditGridViewModel = PhantomInteractEditGridViewModel;
class PhantomInteractEditViewModel {
    constructor() {
        this.SelectedItemIndex = 0, this.BtnState = 2, this.BtnAvailable = !0, this.SelectedItemData = void 0, this.DetailViewModel = new PhantomInteractDetailViewModel, this.ShowDetail = !1, this.GridsDataList = [], this.SelectedGridItemIndex = [-1, -1], this.GridViewModelMap = new Map, this.qJf = [], this.vEf = void 0, this.b5d = new PhantomInteractDefine_1.PhantomInteractInfoData, this.yEf = void 0, this.SEf = void 0, this.OJf = [], this.EEf = [], this.IEf = [], this.TEf = [], this.qUf = new Set, this.agf = void 0, this.bEf = void 0, this.wEf = void 0, this._9f = void 0, this.REf = (t, ...i) => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, t, ...i)
        }
    }
    ConfirmEquipHandler() {
        this.agf && this.agf(this)
    }
    SetConfirmEquipHandler(t) {
        this.agf = t
    }
    EquipRecommendHandler() {
        this.bEf && this.bEf(this)
    }
    SetEquipRecommendHandler(t) {
        this.bEf = t
    }
    EquipRecommendCallback() {
        this._9f && (this._9f(), this._9f = void 0)
    }
    SetEquipRecommendCallback(t) {
        this._9f = t
    }
    MoveNextSkinHandler() {
        this.wEf && this.wEf(this)
    }
    SetMoveNextSkinHandler(t) {
        this.wEf = t
    }
    get SelectedGridData() {
        return this.vEf
    }
    GetFilteredRecommendedIdList() {
        return this.IEf
    }
    InitData(t, i) {
        this.b5d = t;
        var e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId();
        this.EEf = this.OUf(e), this.PEf(t.GridItemDataList), this.RefreshFilterGridViewData(), this.SelectItem(i), 0 === this.SelectedItemData?.MonsterId && (e = this.GridsDataList?.at(0)?.MonsterIds?.at(0)) && 0 < e && this.SelectGrid(e)
    }
    SelectItem(t) {
        this.SelectedItemIndex = t, this.SelectedItemData = this.b5d.EquippedVisionData[t], 0 === this.SelectedItemData.MonsterId ? this.Wjt() : this.SelectGrid(this.SelectedItemData.MonsterId), this.brd()
    }
    SelectGrid(t) {
        this.SelectedGridItemIndex = this.AEf(t), 0 === this.SelectedItemData?.MonsterId ? this.BtnState = 2 : this.BtnState = 3, this.Wjt(), this.brd()
    }
    FindGridIndexInMultiTemplate(i) {
        var t;
        return this.IEf.length <= 0 ? this.TEf.findIndex(t => t === i) : 0 <= (t = this.IEf.findIndex(t => t === i)) ? t + 1 : 0 <= (t = this.TEf.findIndex(t => t === i)) ? t + this.IEf.length + 2 : -1
    }
    brd() {
        var t;
        void 0 === this.SelectedGridData ? (this.BtnState = 0, this.BtnAvailable = !1) : (this.BtnAvailable = this.SelectedGridData.IsUnlocked, 0 === this.SelectedItemData?.MonsterId ? this.BtnState = 2 : (t = this.SelectedItemData?.MonsterId === this.SelectedGridData?.MonsterId, this.BtnState = t ? 1 : 3))
    }
    PEf(t) {
        this.GridViewModelMap.clear();
        for (const h of t) {
            var i = new PhantomInteractEditGridViewModel(h);
            i.IsInArea = this.GUf(h.InteractAreaId), this.GridViewModelMap.set(h.MonsterId, i)
        }
        var e, s;
        for (const r of this.EEf) this.GridViewModelMap.has(r) || ((e = new PhantomInteractDefine_1.PhantomInteractGridData).LoadLockData(r), (s = new PhantomInteractEditGridViewModel(e)).IsInArea = !0, this.GridViewModelMap.set(e.MonsterId, s));
        this.qJf = [...this.GridViewModelMap.values()].sort((t, i) => t.SortId - i.SortId).map(t => t.MonsterId)
    }
    AEf(e) {
        if (!this.GridsDataList) return [-1, -1];
        let s = void 0;
        for (let i = 0; i < this.GridsDataList.length; i++) {
            var h = this.GridsDataList[i];
            for (let t = 0; t < h.MonsterIds.length; t++) {
                var r = h.MonsterIds[t],
                    n = this.GridViewModelMap.get(r);
                n && (n.IsSelected = r === e, !s) && n.IsSelected && (s = [i, t], this.vEf = n)
            }
        }
        return s ?? [-1, -1]
    }
    Wjt() {
        let t = void 0;
        this.SelectedGridData ? t = this.SelectedGridData.MonsterId : this.SelectedItemData && (t = this.SelectedItemData.MonsterId), t ? (this.ShowDetail = !0, this.DetailViewModel.RefreshData(this.SelectedGridData)) : this.ShowDetail = !1
    }
    SetFilterCost(t) {
        this.yEf = 0 < t ? t : void 0
    }
    SetFilterIsSpecial(t) {
        let i = void 0;
        1 === t ? i = !0 : 2 === t && (i = !1), this.SEf = i
    }
    RefreshFilterGridViewData() {
        this.OJf.length = 0, this.IEf.length = 0;
        let t = this.TEf.length = 0;
        for (const s of this.qJf) {
            var i = this.GridViewModelMap.get(s);
            i && this.DEf(i) && (this.OJf.push(i.MonsterId), this.GUf(i.InteractAreaId) ? (this.IEf.push(i.MonsterId), i.IsUnlocked && t++) : this.TEf.push(i.MonsterId))
        }
        0 === this.IEf.length ? this.GridsDataList = [{
            TitleType: 0,
            MonsterIds: this.TEf
        }] : (this.GridsDataList = [{
            TitleType: 0 < t ? 1 : 2,
            MonsterIds: this.IEf
        }], 0 < this.TEf.length && this.GridsDataList.push({
            TitleType: 3,
            MonsterIds: this.TEf
        }));
        var e = this.GridsDataList?.at(0)?.MonsterIds?.at(0);
        e && 0 < e && this.SelectGrid(e)
    }
    DEf(t) {
        return !(void 0 !== this.yEf && t.Cost !== this.yEf || void 0 !== this.SEf && t.IsSpecial !== this.SEf)
    }
    OUf(t) {
        this.qUf.clear();
        t = ModelManager_1.ModelManager.AreaModel.GetAllAreaIdInheritableById(t);
        for (const h of t) this.qUf.add(h);
        var i, e = [];
        for (const r of t) {
            var s = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashRewardListByAreaId(r);
            s && e.push(...s)
        }
        return e ? (i = e.map(t => t.MonsterId), this.REf("[声骸显像]加载当前地区推荐声骸", ["当前所属的所有区域", t], ["推荐声骸列表", i]), i) : []
    }
    GUf(t) {
        return this.qUf.has(t)
    }
}
exports.PhantomInteractEditViewModel = PhantomInteractEditViewModel;
class PhantomInteractDetailViewModel {
    constructor() {
        this.MonsterId = 0, this.IconPath = void 0, this.Name = void 0, this.IsSpecial = !1, this.IsInArea = !1, this.IsUnlocked = !1, this.SkillPicturePath = void 0, this.SkillName = void 0, this.SkillDescription = void 0, this.GetWayItemData = void 0, this.Mwf = 0
    }
    get NeedGetWay() {
        return this.IsSpecial && !this.IsUnlocked
    }
    RefreshData(t) {
        if (t) {
            this.MonsterId = t.MonsterId;
            var i = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(this.MonsterId);
            if (i && (this.Name = t.Name, this.IconPath = t.IconPath, this.IsSpecial = t.IsSpecial, this.IsInArea = t.IsInArea, this.IsUnlocked = t.IsUnlocked, this.SkillPicturePath = i.SpecialSkillPicturePath, this.SkillName = i.SpecialSkillName, this.SkillDescription = i.SpecialSkillDescription, this.NeedGetWay) && this.Mwf !== t.GetWayConfigId && (this.GetWayItemData = void 0, this.Mwf = t.GetWayConfigId, 0 < this.Mwf)) {
                const e = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(this.Mwf);
                e && (this.GetWayItemData = {
                    Id: e.Id,
                    Type: 2,
                    SortIndex: 0,
                    Text: "PhantomDisplay_AccessTips",
                    Function: () => {
                        SkipTaskManager_1.SkipTaskManager.RunByConfigId(e.Id)
                    }
                })
            }
        }
    }
}
exports.PhantomInteractDetailViewModel = PhantomInteractDetailViewModel;
//# sourceMappingURL=PhantomInteractViewModel.js.map