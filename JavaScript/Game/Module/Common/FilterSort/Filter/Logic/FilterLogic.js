"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FilterLogic = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
FilterTypeFunctionLibrary_1 = require("./FilterTypeFunctionLibrary");
CalabashCollectFilter_1 = require("./Rule/CalabashCollectFilter");
ComposeFilter_1 = require("./Rule/ComposeFilter");
CookFilter_1 = require("./Rule/CookFilter");
DangoAbyssPluginFilter_1 = require("./Rule/DangoAbyssPluginFilter");
DungeonDetectFilter_1 = require("./Rule/DungeonDetectFilter");
FishingItemFilter_1 = require("./Rule/FishingItemFilter");
InventoryFilter_1 = require("./Rule/InventoryFilter");
ItemFilter_1 = require("./Rule/ItemFilter");
MonsterDetectFilter_1 = require("./Rule/MonsterDetectFilter");
MonsterHandBookFilter_1 = require("./Rule/MonsterHandBookFilter");
PhantomFetterFilter_1 = require("./Rule/PhantomFetterFilter");
PhantomFilter_1 = require("./Rule/PhantomFilter");
PinballFormationFilter_1 = require("./Rule/PinballFormationFilter");
PinballRoleSelectFilter_1 = require("./Rule/PinballRoleSelectFilter");
PinballWeaponFilter_1 = require("./Rule/PinballWeaponFilter");
RoleFilter_1 = require("./Rule/RoleFilter");
SilentAreaDetectFilter_1 = require("./Rule/SilentAreaDetectFilter");
VisionAssembleFilter_1 = require("./Rule/VisionAssembleFilter");
VisionDestroyFilter_1 = require("./Rule/VisionDestroyFilter");
WeaponHandBookFilter_1 = require("./Rule/WeaponHandBookFilter");
WeaponSkinHandBookFilter_1 = require("./Rule/WeaponSkinHandBookFilter");
class FilterLogic
{
    constructor()
    {
        this.VLt = {
            [1]: new RoleFilter_1.RoleFilter,
            2: new PhantomFilter_1.PhantomFilter,
            3: new PhantomFetterFilter_1.PhantomFetterFilter,
            4: new CalabashCollectFilter_1.CalabashCollectFilter,
            5: new ItemFilter_1.ItemFilter,
            6: new MonsterDetectFilter_1.MonsterDetectFilter,
            7: new SilentAreaDetectFilter_1.SilentAreaDetectFilter,
            8: new DungeonDetectFilter_1.DungeonDetectFilter,
            9: new CookFilter_1.CookFilter,
            10: new ComposeFilter_1.ComposeFilter,
            11: new ComposeFilter_1.ComposeFilter,
            12: new InventoryFilter_1.InventoryFilter,
            13: new VisionDestroyFilter_1.VisionDestroyFilter,
            14: new VisionAssembleFilter_1.VisionAssembleFilter,
            15: new FishingItemFilter_1.FishingItemFilter,
            16: new RoleFilter_1.EditFormationRoleFilter,
            17: new DangoAbyssPluginFilter_1.DangoAbyssPluginFilter,
            18: new MonsterHandBookFilter_1.MonsterHandBookFilter,
            19: new WeaponHandBookFilter_1.WeaponHandBookFilter,
            20: new WeaponSkinHandBookFilter_1.WeaponSkinHandBookFilter,
            21: new PinballFormationFilter_1.PinballFormationFilter,
            22: new PinballWeaponFilter_1.PinballWeaponFilter,
            23: new PinballRoleSelectFilter_1.PinballRoleSelectFilter
        };
        this.HLt = {
            [1]: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetElementFilterData,
            2: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetWeaponFilterData,
            3: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomFilterData,
            4: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomFilterData,
            7: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetDetectFilterData,
            8: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetDetectFilterData,
            9: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetDetectFilterData,
            10: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetCookMenuFilterData,
            11: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetCookTypeFilterData,
            12: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetComposeFilterData,
            13: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetComposeFilterData,
            14: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomRarityFilterData,
            15: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomFettersEquipFilterData,
            16: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomFettersHasFilterData,
            17: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetDetectFilterData,
            18: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomRarityZeroFilterData,
            19: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomRarityOneFilterData,
            20: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomRarityTwoFilterData,
            21: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomRarityThreeFilterData,
            22: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetItemQualityFilterData,
            23: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetVisionDestroyCostData,
            24: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetVisionDestroyQualityData,
            25: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetVisionDestroyFetterGroupData,
            26: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetVisionDestroyAttribute,
            27: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetRoleTagFilterList,
            28: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetItemDeprecateFilterList,
            29: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetVisionGroupAttributeFilterList,
            31: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetFishingTechData,
            33: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetFishingAreaData,
            32: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetFishingTimeData,
            34: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetFishingTypeData,
            35: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetDangoAbyssPluginQualityData,
            36: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetDangoAbyssPluginPropData,
            37: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetDangoAbyssPluginTagData,
            38: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomFettersEquipFilterData,
            39: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetDangoAbyssPluginLockStateData,
            40: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetItemDeprecateFilterList,
            41: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomManageFirstMainPropData,
            42: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPhantomManageCostData,
            43: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPinballRoleBdData,
            44: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPinballRoleClassData,
            45: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPinballWeaponTypeData,
            46: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetPinballWeaponQualityData,
            47: FilterTypeFunctionLibrary_1.FilterTypeFunctionLibrary.GetRoleLangCustomData
        }
    }
    GetDataFuncByType(e)
    {
        var r = this.HLt[e];
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Filter", 75, "GetDataFuncByType not found " + e), r
    }
    jLt(e)
    {
        return this.VLt[e].DefaultFilterList()
    }
    WLt(e, r)
    {
        var i = this.VLt[e];
        i = (i.InitFilterMap(); i.GetFilterFunction(r));
        if (i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Filter", 10, "传入的筛选项id查找不到对应方法", ["数据类型", e], ["筛选表格类型", r])
    }
    KLt(e, r, i, t)
    {
        var n = this.WLt(r, i);
        if (!n) return e;
        var l = [];
        for (const F of e)
        {
            var o = n(F, t);
            if (o instanceof Array)
            {
                for (const a of o)
                    if (t.has(a))
                    {
                        l.push(F);
                        break
                    }
            }
            else t.has(o) && l.push(F)
        }
        return l
    }
    QLt(e, r, i, t)
    {
        var n = this.WLt(r, i);
        if (!n) return {
            FindList: [],
            UnFindList: e
        };
        var l = [];
        o = [];
        for (const a of e)
        {
            var F = n(a, t);
            if (F instanceof Array)
            {
                let e = !1;
                for (const u of F)
                    if (t.has(u))
                    {
                        l.push(a);
                        e = !0;
                        break
                    } e || o.push(a)
            }
            else(t.has(F) ? l : o).push(a)
        }
        return {
            FindList: l,
            UnFindList: o
        }
    }
    GetFilterList(e, i, r, t, n)
    {
        var l = [];
        let o = [];
        var F, a;
        u = this.jLt(i);
        0 === u.length && (o = e);
        for (const b of u)
            for (const L of e)(b(L) ? l : o).push(L);
        if (r && t)
        {
            let e = o;
            var y, _, c;
            s = [];
            let r = !1;
            for ([y, _] of n) _.size <= 0 || (r = !0; c = this.QLt(e, i, y, _); e = c.UnFindList, s.push(...c.FindList));
            return r ? s.concat(l) : e.concat(l)
        }
        let p = o;
        for ([F, a] of n) a.size <= 0 || (p = this.KLt(p, i, F, a));
        return p.concat(l)
    }
    GetFilterItemDataList(e, r)
    {
        var i = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(e);
        e = i.FilterType;
        t = this.HLt[e];
        if (t)
        {
            var n = ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(r);
            r = t(i.IdList);
            for (const l of r) l.SetIsShowIcon(n.IsShowIcon);
            l.NeedChangeColor = i.NeedChangeColor;
            return r
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Filter", 10, "传入的筛选表格类型未进行枚举定义以及方法实现", ["EFilterType", e])
    }
}
exports.FilterLogic = FilterLogic;
//# sourceMappingURL=FilterLogic.js.map
