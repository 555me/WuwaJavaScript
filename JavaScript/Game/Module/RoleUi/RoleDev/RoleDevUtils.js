"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevUtils = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ExploreProgressDefine_1 = require("../../ExploreProgress/ExploreProgressDefine"),
    ItemDefines_1 = require("../../Item/Data/ItemDefines"),
    RoleStatePlayContext_1 = require("../View/ViewData/RoleStatePlayContext"),
    RoleViewViewModel_1 = require("../View/ViewData/RoleViewViewModel"),
    RoleDevDefine_1 = require("./RoleDevDefine");
class RoleDevUtils {
    static GetRoleDevDataTypeByRoleId(e) {
        return ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e) ? 0 : 0 === this.GetRoleTypeTagByRoleId(e) ? 2 : 1
    }
    static GetCultivateProject(e) {
        e = this.GetCultivateProjectId(e);
        if (void 0 !== e) return ConfigManager_1.ConfigManager.RoleDevConfig?.GetCultivateProjectConfig(e)
    }
    static GetCultivateProjectId(e) {
        var e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProjectConfig(e),
            t = this.GetCurrentProjectNum();
        if (void 0 !== t) {
            e = e.ProjectGroup;
            if (!(e.length <= t)) return e[t]
        }
    }
    static GetRoleGachaIds(e) {
        var t = [];
        if (this.IsHotRole(e)) {
            e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProsListConfig(e);
            if (e) {
                var r = e.GachaId,
                    r = (r && ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(r) && t.push(r), e.SpecialGachaId);
                for (const a of r) ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(a.GachaId) && t.push(a.GachaId)
            }
        }
        return t
    }
    static GetRoleProspectType(e) {
        var t = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProsListConfig(e);
        return RoleDevUtils.IsProspectTimeValid(e) ? 0 : RoleDevUtils.IsGachaValid(t.GachaId) ? 2 : 3
    }
    static GetRoleRerunType(e) {
        var t = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProsListConfig(e);
        return RoleDevUtils.IsProspectTimeValid(e) ? 1 : RoleDevUtils.IsGachaValid(t.GachaId) ? 2 : 3
    }
    static IsHotRole(t) {
        var e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetAllRoleDevProsListConfig();
        return !!e && e.some(e => e.Id === t)
    }
    static GetRoleTypeTagByRoleId(t) {
        if ((ConfigManager_1.ConfigManager.RoleDevConfig?.GetAllRoleDevProsListConfig()).some(e => e.Id === t)) {
            var e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevProsListConfig(t);
            if (e) {
                var r = RoleDevUtils.IsProspectTimeValid(e.Id),
                    a = RoleDevUtils.IsGachaValid(e.GachaId);
                if (1 === e.TypeId) return r ? 0 : 3;
                if (2 === e.TypeId) return this.GetRoleProspectType(t);
                if (3 === e.TypeId) return r ? 1 : 3;
                if (4 === e.TypeId) return this.GetRoleRerunType(t);
                if (5 === e.TypeId) return a ? 2 : 3;
                6 === e.TypeId && Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 88, "武器类型调用GetRoleTypeTagByRoleId方法", ["roleId", t]), e.TypeId
            }
        }
        return 3
    }
    static IsGachaValid(e) {
        return ModelManager_1.ModelManager.GachaModel.CheckGachaValidByGachaId(e)
    }
    static GetCurrentProjectNum() {
        var e = ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel;
        if (e) {
            var t = ConfigManager_1.ConfigManager.RoleDevConfig?.GetLevelLimitConfigList();
            if (t)
                for (const a of t) {
                    var r = a.PlayerLevel;
                    if (e >= r[0].Item1 && e <= r[0].Item2) return a.ProjectNum
                }
        }
        return 0
    }
    static GroupMaterialsByType(e) {
        var t = new Map;
        for (const o of e) t.has(o.ItemId) ? t.get(o.ItemId).RequiredCount += o.RequiredCount : t.set(o.ItemId, {
            ...o
        });
        var r = [];
        for (const i of Array.from(t.values())) {
            var a = i.ItemId;
            const n = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(a)?.ItemType;
            n && ((a = r.find(e => e.Type === n)) ? a.Materials.push(i) : r.push({
                Type: n,
                Materials: [i]
            }))
        }
        return r.sort((e, t) => e.Type - t.Type)
    }
    static GetFirstOpenDungeonIdByItemGroupId(e) {
        return 0 !== e && (e = ConfigManager_1.ConfigManager.RoleDevConfig?.GetItemJumpGroupConfig(e)) ? this.GetFirstOpenDungeonId(e.JumpGroup) : void 0
    }
    static GetFirstOpenDungeonId(e) {
        var t = ModelManager_1.ModelManager.AdventureGuideModel?.GetAllDetectSilentAreas();
        if (t)
            for (const a of e) {
                var r = t.get(a);
                if (r && !r.IsLock) return a
            }
    }
    static GetFirstUnlockedTeleportId(e) {
        for (const t of e)
            if (RoleDevUtils.CheckAccessPathUnlocked(t)) return t;
        return 0 < e.length ? e[e.length - 1] : void 0
    }
    static CheckAccessPathUnlocked(e) {
        var t = ConfigManager_1.ConfigManager.SkipInterfaceConfig?.GetAccessPathConfig(e);
        return t && 2 === t.SkipName ? RoleDevUtils.CheckDungeonAccessUnlocked(t) : ModelManager_1.ModelManager.MapModel?.CheckTeleportUnlocked(e) ?? !1
    }
    static CheckDungeonAccessUnlocked(e) {
        var t = parseInt(e.Val1),
            e = parseInt(e.Val3),
            t = ModelManager_1.ModelManager.InstanceDungeonEntranceModel?.CheckInstanceUnlock(t) ?? !1,
            e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e),
            e = ConfigManager_1.ConfigManager.MapConfig.GetEntityConfigByMapIdAndEntityId(e.MapId, e.EntityConfigId).AreaId,
            e = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(e),
            e = e ? ModelManager_1.ModelManager.AreaModel.GetAreaId(e, ExploreProgressDefine_1.AREA_LEVEL) : 0,
            e = ModelManager_1.ModelManager.MapModel.CheckAreasUnlocked(e);
        return t && e
    }
    static BuildDetailItemData(e, t, r) {
        var a = [];
        for (const l of t.map(e => e.Type).sort((e, t) => e - t)) {
            var o = (ConfigManager_1.ConfigManager.RoleDevConfig?.GetTypeManageConfig(l))?.TypeDescribe ?? "",
                i = t.find(e => e.Type === l)?.Materials ?? [],
                i = this.Zzd(i),
                n = this.qBm(r, l);
            a.push({
                RoleId: e,
                MainPage: r,
                ButtonType: n,
                Title: o,
                ItemGroupId: 0,
                ItemGroup: i
            })
        }
        return a
    }
    static qBm(e, t) {
        let r = void 0;
        switch (e) {
            case 1:
                r = RoleDevDefine_1.roleTabMaterialTypeToSubPageButtonMap[t];
                break;
            case 2:
                r = RoleDevDefine_1.weaponTabMaterialTypeToSubPageButtonMap[t];
                break;
            case 4:
                r = RoleDevDefine_1.skillTabMaterialTypeToSubPageButtonMap[t];
                break;
            default:
                r = void 0
        }
        return r || -1
    }
    static Zzd(e) {
        return e.sort((e, t) => {
            e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e.ItemId), t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.ItemId);
            return (e?.QualityId ?? 0) - (t?.QualityId ?? 0)
        })
    }
    static CheckAllItemsUp(e) {
        if (!e || 0 === e.length) return !1;
        for (const r of e)
            for (const a of r.ItemGroup) {
                var t = a.RequiredCount;
                if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(a.ItemId) < t) return !1
            }
        return !0
    }
    static IsProspectTimeValid(e) {
        var t, r = ModelManager_1.ModelManager.RoleDevModel;
        return !(!r || !r.IsConfigDataInitialized || !(r = r.GetRoleDevPropsConfig(e)) || (e = TimeUtil_1.TimeUtil.GetServerTime(), t = r.ProspectBeginTime, r = r.ProspectEndTime, 0 === t) || 0 === r || e < t || 0 !== r && r < e)
    }
    static GetWeaponDefaultTabType(e, t) {
        return void 0 === ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e) || t ? 1 : 2
    }
    static CreateSkillDetailItemsData(e, t, r, a) {
        var o = [],
            e = (this.y9d(e, t, r, o), this.GroupMaterialsByType(o));
        return this.BuildDetailItemData(a, e, 4)
    }
    static y9d(r, e, a, o) {
        for (let t = 0; t < r.length; t++) {
            var i = e[t],
                n = a[t];
            for (let e = i + 1; e <= n; e++) {
                var l = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(r[t], e);
                if (l)
                    for (var [s, f] of l) this.g9d(s) || this.s9d(o, s, f)
            }
        }
    }
    static g9d(e) {
        return e === ItemDefines_1.EItemId.LevelExp || e === ItemDefines_1.EItemId.Gold
    }
    static s9d(e, t, r) {
        var a = e.find(e => e.ItemId === t);
        a ? a.RequiredCount += r : e.push({
            ItemId: t,
            RequiredCount: r
        })
    }
    static GetDefaultSkillPlanByRoleId(e) {
        return 0 === this.GetRoleTypeTagByRoleId(e)
    }
    static OpenWeaponReplaceView(e, t) {
        e = new RoleViewViewModel_1.RoleViewViewModel(e, !1), e.WeaponIncId = t, e.NeedShowOnViewPlayingStartSequence = !0, e.NeedHideOnViewPlayingCloseSequence = !0, e.FadeInCurveId = "RoleFadeInCurve", e.FadeOutCurveId = "RoleFadeOutCurve", t = new RoleStatePlayContext_1.RoleStatePlayContext, t.RoleState = 6, t.ReLoop = !0, e.RoleStatePlayContextOnShow = t, t = new RoleStatePlayContext_1.RoleStatePlayContext;
        t.RoleState = 1, e.RoleStatePlayContextOnHide = t, ControllerHolder_1.ControllerHolder.RoleController.OpenRoleViewByViewModel("WeaponReplaceView", e)
    }
}
exports.RoleDevUtils = RoleDevUtils;
//# sourceMappingURL=RoleDevUtils.js.map