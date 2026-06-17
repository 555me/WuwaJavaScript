"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevelopProjectProspectData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
RoleDevelopDefine_1 = require("../RoleDevelopDefine");
RoleDevelopUtil_1 = require("../RoleDevelopUtil");
RoleDevelopProjectBaseData_1 = require("./RoleDevelopProjectBaseData");
class RoleDevelopProjectProspectData extends RoleDevelopProjectBaseData_1.RoleDevelopProjectBaseData
{

    GetRoleType()
    {

        return 1
    }
    GetProsProjectConfig()
    {

        return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(this.Id)
    }
    GetRoleTargetLevel()
    {

        return this.GetProsProjectConfig().RoleGoalLevel
    }
    GetRoleUpgradeExp()
    {

        return this.GetProsProjectConfig().RoleExperience
    }
    GetRoleUpgradeNeedItems()
    {

        return RoleDevelopUtil_1.RoleDevelopUtil.CalcUpgradeNeedItems(this.GetRoleUpgradeExp(); this.GetSortedRoleExpItemList(); e => ModelManager_1.ModelManager.RoleModel.GetRoleExpItemExp(e))
    }
    GetRoleBreachNeedItems()
    {

        var e = [];
        for (const o of this.GetProsProjectConfig().RoleItemGroup)
        {

            var r = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsRoleItemConfig(o);
            t = r.ItemTypeId;
            for (const a of r.ItemGroup) e.push(
            {

                ItemId: a.Item1,
                Count: a.Item2,
                Type: t
            })
        }
        return e
    }
    GetRoleDevelopNeedItems()
    {

        var e = new Map;
        for (const t of [...this.GetRoleUpgradeNeedItems(), ...this.GetRoleBreachNeedItems()])
        {

            var r = e.get(t.ItemId);
            r ? r.Count += t.Count : e.set(t.ItemId,
            {

                ItemId: t.ItemId,
                Count: t.Count,
                Type: t.Type
            })
        }
        return Array.from(e.values())
    }
    GetRoleDevelopProjectViewItems()
    {

        var e = [];
        r = [];
        r = (r.push(...this.GetRoleUpgradeNeedItems(), ...this.GetRoleBreachNeedItems()), RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(r));
        for (const t of r) e.push(
        {

            GroupItem: t,
            JumpCallback: this.HandleItemJumpCallback
        });
        return e
    }
    GetWeaponType()
    {

        return this.GetProsProjectConfig().WeaponType
    }
    GetWeaponTargetLevel()
    {

        return this.GetProsProjectConfig().WeaponGoalLevel
    }
    GetWeaponUpgradeExp()
    {

        return this.GetProsProjectConfig().WeaponExperience
    }
    GetWeaponUpgradeNeedItems()
    {

        return RoleDevelopUtil_1.RoleDevelopUtil.CalcUpgradeNeedItems(this.GetWeaponUpgradeExp(); this.GetSortedWeaponExpItemList(); e => ModelManager_1.ModelManager.WeaponModel.GetWeaponItemExp(0, e))
    }
    GetWeaponBreachNeedItems()
    {

        var e = [];
        for (const o of this.GetProsProjectConfig().WeaponBreachItemGroup)
        {

            var r = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsRoleItemConfig(o);
            if (r)
            {

                var t = r.ItemTypeId;
                for (const a of r.ItemGroup) e.push(
                {

                    ItemId: a.Item1,
                    Count: a.Item2,
                    Type: t
                })
            }
        }
        return e
    }
    GetWeaponDevelopProjectViewItems()
    {

        var e = [];
        r = [];
        r = (r.push(...this.GetWeaponUpgradeNeedItems(), ...this.GetWeaponBreachNeedItems()), RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(r));
        for (const t of r) e.push(
        {

            GroupItem: t,
            JumpCallback: this.HandleItemJumpCallback
        });
        return e
    }
    GetSkillDevelopData()
    {

        var r = ConfigManager_1.ConfigManager.RoleDevConfig.GetCanLevelUpSkillNodeIndexList();
        t = [];
        for (let e = 0; e < r.length; e++)
        {

            var o = {

                RoleId: this.Id,
                SkillNodeId: 0,
                CurrentLevel: RoleDevelopDefine_1.PROSPECT_ROLE_SKILL_DEFAULT_LEVEL,
                TargetLevel: RoleDevelopDefine_1.PROSPECT_ROLE_SKILL_TARGET_LEVEL,
                Index: e
            };
            t.push(o)
        }
        return t
    }
    IsSkillPlanFinished()
    {

        return !1
    }
    GetSkillPlanNeedItems()
    {

        var e = [];
        for (const o of this.GetProsProjectConfig().SkillItemGroup)
        {

            var r = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsRoleItemConfig(o);
            if (r)
            {

                var t = r.ItemTypeId;
                for (const a of r.ItemGroup) e.push(
                {

                    ItemId: a.Item1,
                    Count: a.Item2,
                    Type: t
                })
            }
        }
        return e
    }
    GetSkillDevelopProjectViewItems()
    {

        var e = [];
        r = this.GetSkillPlanNeedItems();
        for (const t of RoleDevelopUtil_1.RoleDevelopUtil.BuildGroupItemDataByNeedItems(r)) e.push(
        {

            GroupItem: t,
            JumpCallback: this.HandleItemJumpCallback
        });
        return e
    }
    IsShowUpgradeHint(e)
    {

        return !1
    }
    IsShowFinishHint(e)
    {

        return !1
    }
    IsRoleDevelopFinished()
    {

        return !1
    }
    IsWeaponDevelopFinished()
    {

        return !1
    }
    IsRoleReachTargetLevel()
    {

        return !1
    }
    IsRoleReachBreachLevel()
    {

        return !1
    }
    IsWeaponReachTargetLevel()
    {

        return !1
    }
    IsWeaponReachBreachLevel()
    {

        return !1
    }
}
exports.RoleDevelopProjectProspectData = RoleDevelopProjectProspectData;
//# sourceMappingURL=RoleDevelopProjectProspectData.js.map
