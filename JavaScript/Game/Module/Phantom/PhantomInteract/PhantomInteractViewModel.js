"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomInteractDetailViewModel = exports.PhantomInteractEditViewModel = exports.PhantomInteractEditGridViewModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager");
PhantomInteractDefine_1 = require("./PhantomInteractDefine");
class PhantomInteractEditGridViewModel
{

    constructor(t)
    {

        this.Pe = void 0;
        this.IsSelected = !1;
        this.GridIndex = -1;
        this.IsInArea = !1;
        this.Pe = t
    }
    get MonsterId()
    {

        return this.Pe?.MonsterId ?? 0
    }
    get MonsterInfoId()
    {

        return this.Pe?.MonsterInfoId ?? 0
    }
    get SkinIds()
    {

        return this.Pe?.SkinIds ?? []
    }
    get EquippedSkin()
    {

        return this.Pe?.EquippedSkin ?? 0
    }
    get IsSpecial()
    {

        return this.Pe?.IsSpecial ?? !1
    }
    get Name()
    {

        return this.Pe?.Name ?? void 0
    }
    get Cost()
    {

        return this.Pe?.Cost ?? 0
    }
    get IsUnlocked()
    {

        return this.Pe?.IsUnlocked ?? !1
    }
    get InteractAreaList()
    {

        return this.Pe?.InteractAreaList ?? []
    }
    get InSlotIndex()
    {

        return this.Pe?.InSlotIndex ?? -1
    }
    get IconPath()
    {

        return this.Pe?.IconPath ?? void 0
    }
    get HasSkin()
    {

        return this.Pe?.HasSkin ?? !1
    }
    get GetWayConfigId()
    {

        return this.Pe?.GetWayConfigId ?? 0
    }
    get SortId()
    {

        return this.Pe?.SortId ?? 0
    }
}
exports.PhantomInteractEditGridViewModel = PhantomInteractEditGridViewModel;
class PhantomInteractEditViewModel
{

    constructor()
    {

        this.SelectedItemIndex = 0;
        this.BtnState = 2;
        this.BtnAvailable = !0;
        this.SelectedItemData = void 0;
        this.DetailViewModel = new PhantomInteractDetailViewModel;
        this.ShowDetail = !1;
        this.GridsDataList = [];
        this.SelectedGridItemIndex = [-1, -1];
        this.GridViewModelMap = new Map;
        this.I0g = [];
        this.ejm = void 0;
        this.b5d = new PhantomInteractDefine_1.PhantomInteractInfoData;
        this.Jbf = void 0;
        this.Zbf = void 0;
        this.T0g = [];
        this.twf = [];
        this.iwf = [];
        this.rwf = [];
        this.vGf = new Set;
        this.hMf = void 0;
        this.owf = void 0;
        this.nwf = void 0;
        this.cZf = void 0;
        this.swf = (t, ...i) =>
        {

            Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomInteraction", 95, t, ...i)
        }
    }
    ConfirmEquipHandler()
    {

        this.hMf && this.hMf(this)
    }
    SetConfirmEquipHandler(t)
    {

        this.hMf = t
    }
    EquipRecommendHandler()
    {

        this.owf && this.owf(this)
    }
    SetEquipRecommendHandler(t)
    {

        this.owf = t
    }
    EquipRecommendCallback()
    {

        this.cZf && (this.cZf(); this.cZf = void 0)
    }
    SetEquipRecommendCallback(t)
    {

        this.cZf = t
    }
    MoveNextSkinHandler()
    {

        this.nwf && (this.nwf(this); this.Wjt())
    }
    SetMoveNextSkinHandler(t)
    {

        this.nwf = t
    }
    get SelectedGridData()
    {

        return this.ejm
    }
    GetFilteredRecommendedIdList()
    {

        return this.iwf
    }
    InitData(t, i)
    {

        this.b5d = t;
        var e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId();
        this.twf = this.yGf(e);
        this.hwf(t.GridItemDataList);
        this.RefreshFilterGridViewData();
        this.SelectItem(i);
        0 === this.SelectedItemData?.MonsterId && (e = this.GridsDataList?.at(0)?.MonsterIds?.at(0)) && 0 < e && this.SelectGrid(e)
    }
    SelectItem(t)
    {

        this.SelectedItemIndex = t;
        this.SelectedItemData = this.b5d.EquippedVisionData[t];
        0 === this.SelectedItemData.MonsterId ? this.Wjt() : this.SelectGrid(this.SelectedItemData.MonsterId);
        this.brd()
    }
    SelectGrid(t)
    {

        this.SelectedGridItemIndex = this.lwf(t);
        0 === this.SelectedItemData?.MonsterId ? this.BtnState = 2 : this.BtnState = 3;
        this.Wjt();
        this.brd()
    }
    FindGridIndexInMultiTemplate(i)
    {

        var t;
        return this.iwf.length <= 0 ? this.rwf.findIndex(t => t === i) : 0 <= (t = this.iwf.findIndex(t => t === i)) ? t + 1 : 0 <= (t = this.rwf.findIndex(t => t === i)) ? t + this.iwf.length + 2 : -1
    }
    brd()
    {

        var t;
        void 0 === this.SelectedGridData ? (this.BtnState = 0; this.BtnAvailable = !1) : (this.BtnAvailable = this.SelectedGridData.IsUnlocked; 0 === this.SelectedItemData?.MonsterId ? this.BtnState = 2 : (t = this.SelectedItemData?.MonsterId === this.SelectedGridData?.MonsterId; this.BtnState = t ? 1 : 3))
    }
    hwf(t)
    {

        this.GridViewModelMap.clear();
        for (const h of t)
        {

            var i = new PhantomInteractEditGridViewModel(h);
            i.IsInArea = this.qEp(h.InteractAreaList);
            this.GridViewModelMap.set(h.MonsterId, i)
        }
        var e, s;
        for (const r of this.twf) this.GridViewModelMap.has(r) || ((e = new PhantomInteractDefine_1.PhantomInteractGridData).LoadLockData(r), (s = new PhantomInteractEditGridViewModel(e)).IsInArea = !0; this.GridViewModelMap.set(e.MonsterId, s));
        this.I0g = [...this.GridViewModelMap.values()].sort((t, i) => t.SortId - i.SortId).map(t => t.MonsterId)
    }
    lwf(e)
    {

        if (!this.GridsDataList) return [-1, -1];
        let s = void 0;
        for (let i = 0; i < this.GridsDataList.length; i++)
        {

            var h = this.GridsDataList[i];
            for (let t = 0; t < h.MonsterIds.length; t++)
            {

                var r = h.MonsterIds[t];
                n = this.GridViewModelMap.get(r);
                n && (n.IsSelected = r === e, !s) && n.IsSelected && (s = [i, t]; this.ejm = n)
            }
        }
        return s ?? [-1, -1]
    }
    Wjt()
    {

        let t = void 0;
        this.SelectedGridData ? t = this.SelectedGridData.MonsterId : this.SelectedItemData && (t = this.SelectedItemData.MonsterId), t ? (this.ShowDetail = !0; this.DetailViewModel.RefreshData(this.SelectedGridData)) : this.ShowDetail = !1
    }
    SetFilterCost(t)
    {

        this.Jbf = 0 < t ? t : void 0
    }
    SetFilterIsSpecial(t)
    {

        let i = void 0;
        1 === t ? i = !0 : 2 === t && (i = !1);
        this.Zbf = i
    }
    RefreshFilterGridViewData()
    {

        this.T0g.length = 0;
        this.iwf.length = 0;
        let t = this.rwf.length = 0;
        for (const s of this.I0g)
        {

            var i = this.GridViewModelMap.get(s);
            i && this._wf(i) && (this.T0g.push(i.MonsterId); this.qEp(i.InteractAreaList) ? (this.iwf.push(i.MonsterId), i.IsUnlocked && t++) : this.rwf.push(i.MonsterId))
        }
        0 === this.iwf.length ? this.GridsDataList = [
        {

            TitleType: 0,
            MonsterIds: this.rwf
}] : (this.GridsDataList = [
        {

            TitleType: 0 < t ? 1 : 2,
            MonsterIds: this.iwf
}], 0 < this.rwf.length && this.GridsDataList.push(
        {

            TitleType: 3,
            MonsterIds: this.rwf
        }));
        var e = this.GridsDataList?.at(0)?.MonsterIds?.at(0);
        e && 0 < e && this.SelectGrid(e)
    }
    _wf(t)
    {

        return !(void 0 !== this.Jbf && t.Cost !== this.Jbf || void 0 !== this.Zbf && t.IsSpecial !== this.Zbf)
    }
    yGf(t)
    {

        this.vGf.clear();
        t = ModelManager_1.ModelManager.AreaModel.GetAllAreaIdInheritableById(t);
        for (const s of t) this.vGf.add(s);
        var i = [];
        e = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopList();
        if (e)
            for (const h of e) this.qEp(h.InteractAreaList) && i.push(h.MonsterId);
        return this.swf("[声骸显像]加载当前地区推荐声骸", ["当前所属的所有区域", t], ["推荐声骸列表", i]), i
    }
    qEp(t)
    {

        for (const i of t)
            if (this.vGf.has(i)) return !0;
        return !1
    }
}
exports.PhantomInteractEditViewModel = PhantomInteractEditViewModel;
class PhantomInteractDetailViewModel
{

    constructor()
    {

        this.MonsterId = 0;
        this.IconPath = void 0;
        this.Name = void 0;
        this.IsSpecial = !1;
        this.IsInArea = !1;
        this.IsUnlocked = !1;
        this.SkillPicturePath = void 0;
        this.SkillName = void 0;
        this.SkillDescription = void 0;
        this.GetWayItemData = void 0;
        this.KDf = 0
    }
    get NeedGetWay()
    {

        return this.IsSpecial && !this.IsUnlocked
    }
    RefreshData(t)
    {

        if (t)
        {

            this.MonsterId = t.MonsterId;
            var i = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(this.MonsterId);
            if (i && (this.Name = t.Name; this.IconPath = t.IconPath; this.IsSpecial = t.IsSpecial; this.IsInArea = t.IsInArea; this.IsUnlocked = t.IsUnlocked; this.SkillPicturePath = i.SpecialSkillPicturePath; this.SkillName = i.SpecialSkillName; this.SkillDescription = i.SpecialSkillDescription; this.NeedGetWay) && this.KDf !== t.GetWayConfigId && (this.GetWayItemData = void 0; this.KDf = t.GetWayConfigId, 0 < this.KDf))
            {

                const e = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(this.KDf);
                e && (this.GetWayItemData = {

                    Id: e.Id,
                    Type: 2,
                    SortIndex: 0,
                    Text: "PhantomDisplay_AccessTips",
                    Function: () =>
                    {

                        SkipTaskManager_1.SkipTaskManager.RunByConfigId(e.Id)
                    }
                })
            }
        }
    }
}
exports.PhantomInteractDetailViewModel = PhantomInteractDetailViewModel;
//# sourceMappingURL=PhantomInteractViewModel.js.map
