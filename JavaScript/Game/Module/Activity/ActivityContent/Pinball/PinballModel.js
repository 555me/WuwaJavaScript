"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballModel = void 0;
const ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
PinballDefine_1 = require("./PinballDefine");
class PinballModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.yof = -1;
        this.CurLevelConfigId = 0;
        this.CurLevelId = 0;
        this.avp = void 0;
        this.SelectRoleHandleList = [];
        this.CurrentFormationLevel = 0
    }
    SetActivityId(e)
    {

        this.yof = e
    }
    get ActivityData()
    {

        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.yof)
    }
    GetActivityDataByActivityId(e)
    {

        e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        if (e) return e
    }
    GetAllWeaponDataList()
    {

        return this.ActivityData.GetWeaponDataAll()
    }
    GetWeaponDataByIncId(e)
    {

        return this.ActivityData.GetWeaponDataByIncId(e)
    }
    RemoveWeaponData(e)
    {

        this.ActivityData.RemoveWeaponData(e);
        this.ActivityData.UpdateRoleWeaponRedDot()
    }
    GetWeaponItemCount(e)
    {

        return this.ActivityData.GetWeaponCountByConfigId(e)
    }
    GetFormatAttributeValueString(e, t; r = !1)
    {

        let n = t;
        return 1 < e.ShowCoefficient && (n /= e.ShowCoefficient), e.IsPercent ? MathUtils_1.MathUtils.GetFloatPointFloorString(n / 100, 1) + "%" : r ? MathUtils_1.MathUtils.GetFloatPointFloorString(100 * n, 1) + "%" : Math.floor(n).toString()
    }
    GetMaxLevelByGroupId(e)
    {

        let t = 0;
        for (const r of ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleLevelConfigListByGroupId(e)) t = Math.max(t, r.Level);
        return t
    }
    GetMaxLevelByPinballRoleConfig(e)
    {

        return this.GetMaxLevelByGroupId(e.GradeUpGroup)
    }
    GetMaxLevelByPinballByRoleId(e)
    {

        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e);
        return e ? this.GetMaxLevelByPinballRoleConfig(e) : 0
    }
    GetRoleNameByPinballRoleConfig(e)
    {

        return ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.RoleId)?.Name ?? ""
    }
    GetRoleNameByPinballRoleId(e)
    {

        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e);
        return e ? this.GetRoleNameByPinballRoleConfig(e) : ""
    }
    GetRoleLevelUpCostItemId(e)
    {

        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballActivityConfigByActivityId(e);
        return e ? e.ExpItemId : 0
    }
    GetRoleLevelUpCostCount(t, r, n)
    {

        let a = 0;
        for (let e = r; e < n; e++)
        {

            var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleLevelConfigByGroupIdAndLevel(t, e);
            i && (a += i.Consume)
        }
        return a
    }
    IsRoleMaxLevel(e)
    {

        var t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e);
        return !!t && (t = this.GetMaxLevelByPinballRoleConfig(t), !!(e = ModelManager_1.ModelManager.PinballModel.ActivityData.GetRoleData(e))) && e.GetLevel() >= t
    }
    GetPinballWeaponPackageCapacity()
    {

        var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(10).PackageId;
        return ConfigManager_1.ConfigManager.InventoryConfig.GetPackageConfig(e).Capacity
    }
    SetBattleCenterRootItem(e)
    {

        this.avp = e
    }
    GetBattleCenterRootItem()
    {

        return this.avp
    }
    ClearBattleCenterRootItem()
    {

        this.avp = void 0
    }
    GetSelectRoleFormationNumber(e)
    {

        return this.SelectRoleHandleList.indexOf(e) + 1
    }
    UnSelectRoleInHandleList(t)
    {

        this.SelectRoleHandleList = this.SelectRoleHandleList.filter(e => e !== t)
    }
    SelectRoleInHandleList(e)
    {

        this.SelectRoleHandleList.push(e)
    }
    GetPinballCanSelectRoleList()
    {

        return this.ActivityData?.GetUnlockRoleList() ?? []
    }
    GetPinballSelectRoleLevelAverage(e)
    {

        if (e.length <= 0) return 0;
        let t = 0;
        for (const r of e) t += this.GetRoleLevel(r);
        return t / e.length
    }
    GetPinballLevelLastSelectedRoleList(e)
    {

        return this.ActivityData?.LevelFormationMap.get(e) ?? []
    }
    GetRoleData(e)
    {

        return this.ActivityData?.GetRoleData(e)
    }
    IsRoleUnlock(e)
    {

        return void 0 !== this.ActivityData?.GetRoleData(e)
    }
    GetRoleLevel(e)
    {

        return this.ActivityData?.GetRoleData(e)?.GetLevel() ?? 0
    }
    GetRoleWeapon(e)
    {

        return this.ActivityData?.GetRoleData(e)?.GetWeaponData()
    }
    IsRecommendRole(e)
    {

        return !!this.CurrentFormationLevel && (ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(this.CurrentFormationLevel)?.RecommendRole?.includes(e) ?? !1)
    }
    IsRoleFunctionOpen()
    {

        return this.ActivityData?.IsRoleFunctionOpen() ?? !1
    }
    GetRoleRedDot(e, t)
    {

        var r = this.GetActivityDataByActivityId(e);
        return !!r && !!(r = r.GetRoleData(t)) && !r.IsLocked() && (t = r.GetConfig().SubId; 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(e, 0, t, PinballDefine_1.PINBALL_ACTIVITY_CACHE_KEY2_ROLE_RED_DOT, PinballDefine_1.PINBALL_ACTIVITY_CACHE_KEY3_ROLE))
    }
    CollectMonsterTypesByLevel(e)
    {

        var t = new Set;
        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballWaveConfigListByLevel(e);
        if (e)
            for (const a of e)
                for (const i of a.MonsterSpawnGroup)
                {

                    var r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballSpawnConfigById(i);
                    if (r)
                        for (const o of r.MonsterIds)
                        {

                            var n = ConfigManager_1.ConfigManager.PinballConfig.GetPinballMonsterConfigById(o);
                            t.add(n.MonsterType)
                        }
                }
        return t
    }
    CreateBuffView(e, t)
    {

        var r = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballBuffConfigById(e);
        if (void 0 !== r) return {

            BuffId: e,
            BuffType: r.BuffType,
            BuffCount: t,
            Sort: r.Sort
        }
    }
    GetBuffViewList(e, t)
    {

        var t = t ?? e.length;
        r = [];
        n = e.filter(e => 0 === e.BuffType);
        return n.sort((e, t) => t.Sort - e.Sort), r.push(...n);
        this.s_p(e, 3, r);
        this.s_p(e, 1, r);
        this.s_p(e, 2, r), r.slice(0, t)
    }
    s_p(e, t, r)
    {

        var e = e.filter(e => e.BuffType === t);
        0 < e.length && (e = {

            BuffId: 0,
            BuffType: t,
            BuffCount: e.reduce((e, t) => e + t.BuffCount, 0),
            Sort: 0
        }, r.push(e))
    }
    GetPersonWeaponType(e)
    {

        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e);
        return e ? e.PersonWeaponType : 0
    }
    CheckWeaponCanEquip(e, t, r)
    {

        return e.Type === t && (!e.GetIsPersonWeapon() || e.PersonType === r)
    }
    GetWeaponRedDot(e, t)
    {

        e = this.GetActivityDataByActivityId(e);
        return !!e && e.GetRoleWeaponRedDot(t)
    }
}
exports.PinballModel = PinballModel;
//# sourceMappingURL=PinballModel.js.map
