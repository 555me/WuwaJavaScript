"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevUtils = void 0;
const Log_1 = require("../../../../Core/Common/Log");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ExploreProgressDefine_1 = require("../../ExploreProgress/ExploreProgressDefine");
ItemDefines_1 = require("../../Item/Data/ItemDefines");
RoleStatePlayContext_1 = require("../View/ViewData/RoleStatePlayContext");
RoleViewViewModel_1 = require("../View/ViewData/RoleViewViewModel");
RoleDevDefine_1 = require("./RoleDevDefine");
class RoleDevUtils
{

    static GetRoleDevDataTypeByRoleId(e)
    {

        return ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e) ? 0 : 0 === this.GetRoleTypeTagByRoleId(e) ? 2 : 1
    }
    static GetCultivateProject(e)
    {

        e = this.GetCultivateProjectId(e);
        if (void 0 !== e) return ConfigManager_1.ConfigManager.RoleDevConfig?.GetCultivateProjectConfig(e)
    }
    static GetCultivateProjectId(e)
    {

        var e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProjectConfig(e);
        r = this.GetCurrentProjectNum();
        if (void 0 !== r)
        {

            e = e.ProjectGroup;
            if (!(e.length <= r)) return e[r]
        }
    }
    static GetRoleGachaIds(e)
    {

        var r = [];
        if (this.IsHotRole(e))
        {

            e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProsListConfig(e);
            if (e)
            {

                var t = e.GachaId;
                t = (t && ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(t) && r.push(t), e.SpecialGachaId);
                for (const a of t) ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(a.GachaId) && r.push(a.GachaId)
            }
        }
        return r
    }
    static GetRoleProspectType(e)
    {

        var r = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProsListConfig(e);
        return RoleDevUtils.IsProspectTimeValid(e) ? 0 : RoleDevUtils.IsGachaValid(r.GachaId) ? 2 : 3
    }
    static GetRoleRerunType(e)
    {

        var r = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProsListConfig(e);
        return RoleDevUtils.IsProspectTimeValid(e) ? 1 : RoleDevUtils.IsGachaValid(r.GachaId) ? 2 : 3
    }
    static IsHotRole(r)
    {

        var e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetAllRoleDevProsListConfig();
        return !!e && e.some(e => e.Id === r)
    }
    static GetRoleTypeTagByRoleId(r)
    {

        if ((ConfigManager_1.ConfigManager.RoleDevConfig?.GetAllRoleDevProsListConfig()).some(e => e.Id === r))
        {

            var e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProsListConfig(r);
            if (e)
            {

                var t = RoleDevUtils.IsProspectTimeValid(e.Id);
                a = RoleDevUtils.IsGachaValid(e.GachaId);
                if (1 === e.TypeId) return t ? 0 : 3;
                if (2 === e.TypeId) return this.GetRoleProspectType(r);
                if (3 === e.TypeId) return t ? 1 : 3;
                if (4 === e.TypeId) return this.GetRoleRerunType(r);
                if (5 === e.TypeId) return a ? 2 : 3;
                6 === e.TypeId && Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 88, "武器类型调用GetRoleTypeTagByRoleId方法", ["roleId", r]), e.TypeId
            }
        }
        return 3
    }
    static IsGachaValid(e)
    {

        return ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(e)
    }
    static GetCurrentProjectNum()
    {

        var e = ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel;
        if (e)
        {

            var r = ConfigManager_1.ConfigManager.RoleDevConfig?.GetLevelLimitConfigList();
            if (r)
                for (const a of r)
                {

                    var t = a.PlayerLevel;
                    if (e >= t[0].Item1 && e <= t[0].Item2) return a.ProjectNum
                }
        }
        return 0
    }
    static GroupMaterialsByType(e)
    {

        var r = new Map;
        for (const o of e) r.has(o.ItemId) ? r.get(o.ItemId).RequiredCount += o.RequiredCount : r.set(o.ItemId,
        {

            ...o
        });
        var t = [];
        for (const i of Array.from(r.values()))
        {

            var a = i.ItemId;
            const n = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(a)?.ItemType;
            n && ((a = t.find(e => e.Type === n)) ? a.Materials.push(i) : t.push(
            {

                Type: n,
                Materials: [i]
            }))
        }
        return t.sort((e, r) => e.Type - r.Type)
    }
    static GetFirstOpenDungeonIdByItemGroupId(e)
    {

        return 0 !== e && (e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e)) ? this.GetFirstOpenDungeonId(e.JumpGroup) : void 0
    }
    static GetFirstOpenDungeonId(e)
    {

        var r = ModelManager_1.ModelManager.AdventureGuideModel?.GetAllDetectSilentAreas();
        if (r)
            for (const a of e)
            {

                var t = r.get(a);
                if (t && !t.IsLock) return a
            }
    }
    static GetFirstUnlockedTeleportId(e)
    {

        for (const r of e)
            if (RoleDevUtils.CheckAccessPathUnlocked(r)) return r;
        return 0 < e.length ? e[e.length - 1] : void 0
    }
    static CheckAccessPathUnlocked(e)
    {

        var r = ConfigManager_1.ConfigManager.SkipInterfaceConfig?.GetAccessPathConfig(e);
        return r && 2 === r.SkipName ? RoleDevUtils.CheckDungeonAccessUnlocked(r) : ModelManager_1.ModelManager.MapModel?.CheckTeleportUnlocked(e) ?? !1
    }
    static CheckDungeonAccessUnlocked(e)
    {

        var r = parseInt(e.Val1);
        let t = !1;
        for (const a of ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(r).InstanceDungeonList)
            if (ModelManager_1.ModelManager.InstanceDungeonEntranceModel?.CheckInstanceUnlock(a))
            {

                t = !0;
                break
            } r = parseInt(e.Val3);
        e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(r);
        r = ConfigManager_1.ConfigManager.MapConfig.GetEntityConfigByMapIdAndEntityId(e.MapId, e.EntityConfigId).AreaId;
        e = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(r);
        r = e ? ModelManager_1.ModelManager.AreaModel.GetAreaId(e, ExploreProgressDefine_1.AREA_LEVEL) : 0;
        e = ModelManager_1.ModelManager.MapModel.CheckAreasUnlocked(r);
        return t && e
    }
    static BuildDetailItemData(e, r, t)
    {

        var a = [];
        for (const l of r.map(e => e.Type).sort((e, r) => e - r))
        {

            var o = (ConfigManager_1.ConfigManager.RoleDevConfig?.GetTypeManageConfig(l))?.TypeDescribe ?? "";
            i = r.find(e => e.Type === l)?.Materials ?? [];
            i = this.Zzd(i);
            n = this.qBm(t, l);
            a.push(
            {

                RoleId: e,
                MainPage: t,
                ButtonType: n,
                Title: o,
                ItemGroupId: 0,
                ItemGroup: i
            })
        }
        return a
    }
    static qBm(e, r)
    {

        let t = void 0;
        switch (e)
        {

            case 1:
                t = RoleDevDefine_1.roleTabMaterialTypeToSubPageButtonMap[r];
                break;
            case 2:
                t = RoleDevDefine_1.weaponTabMaterialTypeToSubPageButtonMap[r];
                break;
            case 4:
                t = RoleDevDefine_1.skillTabMaterialTypeToSubPageButtonMap[r];
                break;
            default:
                t = void 0
        }
        return t || -1
    }
    static Zzd(e)
    {

        return e.sort((e, r) =>
        {

            e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId);
            r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(r.ItemId);
            return (e?.QualityId ?? 0) - (r?.QualityId ?? 0)
        })
    }
    static CheckAllItemsUp(e)
    {

        if (!e || 0 === e.length) return !1;
        for (const t of e)
            for (const a of t.ItemGroup)
            {

                var r = a.RequiredCount;
                if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(a.ItemId) < r) return !1
            }
        return !0
    }
    static IsProspectTimeValid(e)
    {

        var r;
        t = ModelManager_1.ModelManager.RoleDevModel;
        return !(!t || !t.IsConfigDataInitialized || !(t = t.GetRoleDevPropsConfig(e)) || (e = TimeUtil_1.TimeUtil.GetServerTime(); r = t.ProspectBeginTime; t = t.ProspectEndTime; 0 === r) || 0 === t || e < r || 0 !== t && t < e)
    }
    static GetWeaponDefaultTabType(e, r)
    {

        return void 0 === ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e) || r ? 1 : 2
    }
    static CreateSkillDetailItemsData(e, r, t, a)
    {

        var o = [];
        e = (this.y9d(e, r, t, o); this.GroupMaterialsByType(o));
        return this.BuildDetailItemData(a, e, 4)
    }
    static y9d(t, e, a, o)
    {

        for (let r = 0; r < t.length; r++)
        {

            var i = e[r];
            n = a[r];
            for (let e = i + 1; e <= n; e++)
            {

                var l = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(t[r], e);
                if (l)
                    for (var [s, f] of l) this.g9d(s) || this.s9d(o, s, f)
            }
        }
    }
    static g9d(e)
    {

        return e === ItemDefines_1.EItemId.LevelExp || e === ItemDefines_1.EItemId.Gold
    }
    static s9d(e, r, t)
    {

        var a = e.find(e => e.ItemId === r);
        a ? a.RequiredCount += t : e.push(
        {

            ItemId: r,
            RequiredCount: t
        })
    }
    static GetDefaultSkillPlanByRoleId(e)
    {

        return 0 === this.GetRoleTypeTagByRoleId(e)
    }
    static OpenWeaponReplaceView(e, r)
    {

        e = new RoleViewViewModel_1.RoleViewViewModel(e, !1);
        e.WeaponIncId = r;
        e.NeedShowOnViewPlayingStartSequence = !0;
        e.NeedHideOnViewPlayingCloseSequence = !0;
        e.FadeInCurveId = "RoleFadeInCurve";
        e.FadeOutCurveId = "RoleFadeOutCurve";
        r = new RoleStatePlayContext_1.RoleStatePlayContext;
        r.RoleState = 6;
        r.ReLoop = !0;
        e.RoleStatePlayContextOnShow = r;
        r = new RoleStatePlayContext_1.RoleStatePlayContext;
        r.RoleState = 1;
        e.RoleStatePlayContextOnHide = r, ControllerHolder_1.ControllerHolder.RoleController.OpenRoleViewByViewModel("WeaponReplaceView", e)
    }
}
exports.RoleDevUtils = RoleDevUtils;
//# sourceMappingURL=RoleDevUtils.js.map
