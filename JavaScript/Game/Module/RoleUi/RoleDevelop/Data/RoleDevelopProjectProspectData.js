"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectProspectData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RoleDevelopDefine_1 = require("../RoleDevelopDefine"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopProjectBaseData_1 = require("./RoleDevelopProjectBaseData");
class RoleDevelopProjectProspectData extends RoleDevelopProjectBaseData_1.RoleDevelopProjectBaseData {
    GetRoleType() {
        return 1
    }
    GetProsProjectConfig() {
        return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.Id)
    }
    GetRoleTargetLevel() {
        return this.GetProsProjectConfig().RoleGoalLevel
    }
    GetRoleUpgradeExp() {
        return this.GetProsProjectConfig().RoleExperience
    }
    GetRoleUpgradeNeedItems() {
        return RoleDevelopUtil_1.RoleDevelopUtil.CalcUpgradeNeedItems(this.GetRoleUpgradeExp(), this.GetSortedRoleExpItemList(), e => ModelManager_1.ModelManager.RoleModel.GetRoleExpItemExp(e))
    }
    GetRoleBreachNeedItems() {
        var e = [];
        for (const r of this.GetProsProjectConfig().RoleItemGroup) {
            var t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsRoleItemConfig(r),
                o = t.ItemTypeId;
            for (const a of t.ItemGroup) e.push({
                ItemId: a.Item1,
                Count: a.Item2,
                Type: o
            })
        }
        return e
    }
    GetRoleDevelopProjectViewItems() {
        var e = [],
            t = [],
            t = (t.push(...this.GetRoleUpgradeNeedItems(), ...this.GetRoleBreachNeedItems()), RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(t));
        for (const o of t) e.push({
            GroupItem: o,
            JumpCallback: this.HandleItemJumpCallback
        });
        return e
    }
    GetWeaponType() {
        return this.GetProsProjectConfig().WeaponType
    }
    GetWeaponTargetLevel() {
        return this.GetProsProjectConfig().WeaponGoalLevel
    }
    GetWeaponUpgradeExp() {
        return this.GetProsProjectConfig().WeaponExperience
    }
    GetWeaponUpgradeNeedItems() {
        return RoleDevelopUtil_1.RoleDevelopUtil.CalcUpgradeNeedItems(this.GetWeaponUpgradeExp(), this.GetSortedWeaponExpItemList(), e => ModelManager_1.ModelManager.WeaponModel.GetWeaponItemExp(0, e))
    }
    GetWeaponBreachNeedItems() {
        var e = [];
        for (const r of this.GetProsProjectConfig().WeaponBreachItemGroup) {
            var t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsRoleItemConfig(r);
            if (t) {
                var o = t.ItemTypeId;
                for (const a of t.ItemGroup) e.push({
                    ItemId: a.Item1,
                    Count: a.Item2,
                    Type: o
                })
            }
        }
        return e
    }
    GetWeaponDevelopProjectViewItems() {
        var e = [],
            t = [],
            t = (t.push(...this.GetWeaponUpgradeNeedItems(), ...this.GetWeaponBreachNeedItems()), RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(t));
        for (const o of t) e.push({
            GroupItem: o,
            JumpCallback: this.HandleItemJumpCallback
        });
        return e
    }
    GetSkillDevelopData() {
        var t = ConfigManager_1.ConfigManager.RoleDevConfig.GetCanLevelUpSkillNodeIndexList(),
            o = [];
        for (let e = 0; e < t.length; e++) {
            var r = {
                RoleId: this.Id,
                SkillNodeId: 0,
                CurrentLevel: RoleDevelopDefine_1.PROSPECT_ROLE_SKILL_DEFAULT_LEVEL,
                TargetLevel: RoleDevelopDefine_1.PROSPECT_ROLE_SKILL_TARGET_LEVEL,
                Index: e
            };
            o.push(r)
        }
        return o
    }
    IsSkillPlanFinished() {
        return !1
    }
    GetSkillPlanNeedItems() {
        var e = [];
        for (const r of this.GetProsProjectConfig().SkillItemGroup) {
            var t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsRoleItemConfig(r);
            if (t) {
                var o = t.ItemTypeId;
                for (const a of t.ItemGroup) e.push({
                    ItemId: a.Item1,
                    Count: a.Item2,
                    Type: o
                })
            }
        }
        return e
    }
    GetSkillDevelopProjectViewItems() {
        var e = [],
            t = this.GetSkillPlanNeedItems();
        for (const o of RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(t)) e.push({
            GroupItem: o,
            JumpCallback: this.HandleItemJumpCallback
        });
        return e
    }
    IsShowUpgradeHint(e) {
        return !1
    }
    IsShowFinishHint(e) {
        return !1
    }
}
exports.RoleDevelopProjectProspectData = RoleDevelopProjectProspectData;
//# sourceMappingURL=RoleDevelopProjectProspectData.js.map