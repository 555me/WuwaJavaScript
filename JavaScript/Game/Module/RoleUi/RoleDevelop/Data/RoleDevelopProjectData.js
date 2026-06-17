"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevelopProjectData = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
RoleDevelopUtil_1 = require("../RoleDevelopUtil");
RoleDevelopProjectBaseData_1 = require("./RoleDevelopProjectBaseData");
class RoleDevelopProjectData extends RoleDevelopProjectBaseData_1.RoleDevelopProjectBaseData
{

    GetRoleType()
    {

        return 0
    }
    GetRoleDevProjectConfig()
    {

        return ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(this.Id)
    }
    GetCultivateProject()
    {

        return RoleDevelopUtil_1.RoleDevelopUtil.GetCultivateProject(this.Id)
    }
    GetRoleData()
    {

        var e = this.Id;
        return ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)
    }
    GetRoleLevel()
    {

        return ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id) ? this.GetRoleData().GetLevelData().GetLevel() : 1
    }
    GetRoleBreachLevel()
    {

        return ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id) ? this.GetRoleData().GetLevelData().GetBreachLevel() : 0
    }
    GetRoleExp()
    {

        return ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id) ? this.GetRoleData().GetLevelData().GetExp() : 0
    }
    IsRoleMaxLevel()
    {

        return !!ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id) && this.GetRoleData().GetLevelData().GetRoleIsMaxLevel()
    }
    IsRoleNeedBreakUp()
    {

        return !ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id) || this.GetRoleData().GetLevelData().GetRoleNeedBreakUp()
    }
    GetRoleTargetLevel()
    {

        return this.GetCultivateProject().RoleLevel
    }
    GetRoleTargetBreachLevel()
    {

        return this.GetCultivateProject().RoleBreachLevel
    }
    GetRoleUpgradeExp()
    {

        let r = 0;
        var t = this.Id;
        a = this.GetRoleTargetLevel();
        o = this.GetRoleLevel();
        e = this.GetRoleExp();
        for (let e = o + 1; e <= a; e++) r += ModelManager_1.ModelManager.RoleModel.GetRoleLevelUpExp(t, e);
        return r = r + this.GetRoleBreachOverflowExp() - e
    }
    GetRoleBreachOverflowExp()
    {

        var e = this.GetRoleBreachLevel();
        e = this.GetRoleTargetBreachLevel() - e;
        return e <= 0 ? 0 : e * (ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevStaticConfig().OverflowExperience ?? 1)
    }
    GetRoleUpgradeNeedItems()
    {

        return RoleDevelopUtil_1.RoleDevelopUtil.CalcUpgradeNeedItems(this.GetRoleUpgradeExp(); this.GetSortedRoleExpItemList(); e => ModelManager_1.ModelManager.RoleModel.GetRoleExpItemExp(e))
    }
    GetRoleBreachNeedItems()
    {

        var r = this.Id;
        t = new Map;
        a = this.GetRoleBreachLevel();
        o = this.GetRoleTargetBreachLevel();
        for (let e = a + 1; e <= o; e++)
        {

            var i;
            l = ConfigManager_1.ConfigManager.RoleConfig.GetRoleBreachConfig(r, e);
            if (l)
                for (var [n, s] of l.BreachConsume) this.IsShouldSkipItem(n) || ((i = t.get(n)) ? i.Count += s : t.set(n,
                {

                    ItemId: n,
                    Count: s
                }))
        }
        return Array.from(t.values())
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
                Count: t.Count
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

        return this.GetRoleDevProjectConfig().WeaponType
    }
    GetWeaponTargetLevel()
    {

        return this.GetCultivateProject().WeaponLevel
    }
    GetWeaponUpgradeExp()
    {

        if (!ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id)) return e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(this.GetId());
        e = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevWeaponItemConfig(e.WeaponType);
        o = RoleDevelopUtil_1.RoleDevelopUtil.GetCurrentProjectNum(), e.WeaponTypeExperience[o];
        var e = this.DevelopRoleData;
        let r = 0;
        var t = e.GetWeaponInstance();
        if (!t) return 0;
        var a = this.GetWeaponTargetLevel();
        o = e.GetWeaponLevel();
        e = e.GetWeaponExp();
        for (let e = o; e < a; e++) r += t.GetLevelExp(e);
        return r = r + this.sGp() - e
    }
    sGp()
    {

        var e = this.DevelopRoleData;
        r = e.GetWeaponInstance();
        return !r || (r = r.GetBreachLevel(), (e = e.GetWeaponTargetBreachLevel() - r) <= 0) ? 0 : e * (ConfigManager_1.ConfigManager.RoleDevConfig?.GetRoleDevStaticConfig()?.OverflowExperience ?? 1)
    }
    GetWeaponUpgradeNeedItems()
    {

        if (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id))
        {

            var e = this.DevelopRoleData.GetWeaponInstance();
            if (e && !ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(e)) return []
        }
        return RoleDevelopUtil_1.RoleDevelopUtil.CalcUpgradeNeedItems(this.GetWeaponUpgradeExp(); this.GetSortedWeaponExpItemList(); e => ModelManager_1.ModelManager.WeaponModel.GetWeaponItemExp(0, e))
    }
    GetWeaponBreachNeedItems()
    {

        var r = this.DevelopRoleData;
        t = r.GetWeaponTargetBreachLevel();
        a = new Map;
        if (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id))
        {

            r = r.GetWeaponInstance();
            if (!r) return [];
            if (!ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(r)) return [];
            var o = r.GetWeaponConfig();
            for (let e = r.GetBreachLevel(); e < t; e++)
            {

                var i;
                l = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponBreach(o.BreachId, e);
                if (l)
                    for (var [n, s] of l.Consume) this.IsShouldSkipItem(n) || ((i = a.get(n)) ? i.Count += s : a.set(n,
                    {

                        ItemId: n,
                        Count: s
                    }))
            }
        }
        else
        {

            var r = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProjectConfig(this.GetId()).WeaponType;
            h = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevWeaponItemConfig(r);
            for (let e = 0; e <= t; e++)
            {

                var v;
                g = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponBreach(h.WeaponItemGroup, e);
                if (g)
                    for (var [M, u] of g.Consume) this.IsShouldSkipItem(M) || ((v = a.get(M)) ? v.Count += u : a.set(M,
                    {

                        ItemId: M,
                        Count: u
                    }))
            }
        }
        return Array.from(a.values())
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

        var r = this.Id;
        e = this.GetCultivateProject();
        t = e.PrefectSkillLevel ?? [];
        a = ConfigManager_1.ConfigManager.RoleDevConfig.GetCanLevelUpSkillNodeIndexList();
        if (a.length !== t.length) return Log_1.Log.CheckError() && Log_1.Log.Error("RoleDev", 97, "LevelUpSkillNodeIndexList长度与PrefectSkillLevel长度不一致"), [];
        var o = [];
        i = [];
        l = [];
        n = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(r);
        s = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(r);
        for (let e = 0; e < a.length; e++)
        {

            var h = a[e];
            h = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNodeByGroupIdAndIndex(n.SkillTreeGroupId, h).Id;
            l.push(h), o.push(s ? ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(r, h) : 1), i.push(t[e])
        }
        e = e?.SkillTreeConfigArray;
        if (e)
            for (const u of e)
            {

                var v = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNodeByGroupIdAndIndex(n.SkillTreeGroupId, u).Id;
                l.push(v), o.push(s ? ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(r, v) : 0), i.push(1)
            }
        var g = [];
        for (let e = 0; e < l.length; e++)
        {

            var M = {

                RoleId: r,
                SkillNodeId: l[e],
                CurrentLevel: o[e],
                TargetLevel: i[e],
                Index: e
            };
            g.push(M)
        }
        return g
    }
    IsSkillPlanFinished()
    {

        return !!ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id) && this.GetSkillDevelopData().every(e => e.CurrentLevel >= e.TargetLevel)
    }
    GetSkillPlanNeedItems()
    {

        var e = new Map;
        r = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id);
        for (const i of this.GetSkillDevelopData())
        {

            var t = i.SkillNodeId;
            a = r ? ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(this.Id, t) : i.CurrentLevel;
            o = i.TargetLevel;
            this.vKp(t, a, o, e)
        }
        return Array.from(e.values())
    }
    vKp(r, t, a, o)
    {

        if (!(a - t <= 0))
            for (let e = t + 1; e <= a; e++)
            {

                var i;
                l = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillTreeConsume(r, e);
                if (l)
                    for (var [n, s] of l) this.IsShouldSkipItem(n) || ((i = o.get(n)) ? i.Count += s : o.set(n,
                    {

                        ItemId: n,
                        Count: s
                    }))
            }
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

        if (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id)) switch (e)
        {

            case 1:
                return this.IsRoleDevelopFinished() ? !1 : (r = this.GetRoleDevelopNeedItems(), RoleDevelopUtil_1.RoleDevelopUtil.CheckIsAllNeedItemsEnoughOrCanBeFilled(r));
            case 2:
                var r = this.DevelopRoleData.GetWeaponInstance();
                return r && ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(r) && !this.IsWeaponDevelopFinished() ? ((r = []).push(...this.GetWeaponUpgradeNeedItems(), ...this.GetWeaponBreachNeedItems()), RoleDevelopUtil_1.RoleDevelopUtil.CheckIsAllNeedItemsEnoughOrCanBeFilled(r)) : !1;
            case 3:
                return !1;
            case 4:
                return this.IsSkillPlanFinished() ? !1 : (r = this.GetSkillPlanNeedItems(), RoleDevelopUtil_1.RoleDevelopUtil.CheckIsAllNeedItemsEnoughOrCanBeFilled(r))
        }
        return !1
    }
    IsShowFinishHint(e)
    {

        if (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Id)) switch (e)
        {

            case 1:
                return this.IsRoleDevelopFinished();
            case 2:
                var r = this.DevelopRoleData.GetWeaponInstance();
                return r && ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(r) ? this.IsWeaponDevelopFinished() : !1;
            case 3:
                return !1;
            case 4:
                return this.IsSkillPlanFinished()
        }
        return !1
    }
    IsRoleDevelopFinished()
    {

        return this.IsRoleReachTargetLevel() && this.IsRoleReachBreachLevel()
    }
    IsWeaponDevelopFinished()
    {

        return this.IsWeaponReachTargetLevel() && this.IsWeaponReachBreachLevel()
    }
    IsRoleReachTargetLevel()
    {

        return this.GetRoleLevel() >= this.GetRoleTargetLevel()
    }
    IsRoleReachBreachLevel()
    {

        return this.GetRoleBreachLevel() >= this.GetRoleTargetBreachLevel()
    }
    IsWeaponReachTargetLevel()
    {

        return this.DevelopRoleData.GetWeaponLevel() >= this.GetWeaponTargetLevel()
    }
    IsWeaponReachBreachLevel()
    {

        return this.DevelopRoleData.GetWeaponBreachLevel() >= this.DevelopRoleData.GetWeaponTargetBreachLevel()
    }
}
exports.RoleDevelopProjectData = RoleDevelopProjectData;
//# sourceMappingURL=RoleDevelopProjectData.js.map
