"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ObtainedRoleDevSkillData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
RoleDevUtils_1 = require("../../RoleDevUtils");
RoleDevSkillViewItemDataBase_1 = require("./RoleDevSkillViewItemDataBase");
class ObtainedRoleDevSkillData extends RoleDevSkillViewItemDataBase_1.RoleDevSkillViewItemDataBase
{

    constructor()
    {

        super(...arguments);
        this.Y1d = [];
        this.iMm = [];
        this.rMm = [];
        this.E1d = [];
        this.oMm = [];
        this.X1d = [];
        this.him = void 0
    }
    InitByRoleType(e, t)
    {

        this.him = t;
        this.l9d(e)
    }
    l9d(t)
    {

        var e = RoleDevUtils_1.RoleDevUtils.GetCultivateProject(t);
        r = e.NormalSkillLevel || [];
        i = e.PrefectSkillLevel || [];
        a = ConfigManager_1.ConfigManager.RoleDevConfig.GetCanLevelUpSkillNodeIndexList();
        if (a.length !== r.length || a.length !== i.length) Log_1.Log.CheckError() && Log_1.Log.Error("Role", 43, "LevelUpSkillNodeIndexList长度与NormalSkillLevel或PrefectSkillLevel长度不一致");
        else
        {

            var l = [];
            s = [];
            o = [];
            n = [];
            h = [];
            v = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t);
            for (let e = 0; e < a.length; e++)
            {

                var g = a[e];
                g = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNodeByGroupIdAndIndex(v.SkillTreeGroupId, g).Id;
                h.push(g), n.push(g), l.push(ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(t, g)), s.push(r[e]), o.push(i[e])
            }
            e = e?.SkillTreeConfigArray;
            if (e)
                for (const c of e)
                {

                    var d = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNodeByGroupIdAndIndex(v.SkillTreeGroupId, c).Id;
                    n.push(d), l.push(ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(t, d)), s.push(1), o.push(1)
                }
            var u = [];
            for (let e = 0; e < h.length; e++)
            {

                var _ = {

                    RoleId: t,
                    SkillNodeId: h[e],
                    IconId: h[e],
                    CurrentLevel: l[e],
                    NormalTargetLevel: s[e],
                    PerfectTargetLevel: o[e],
                    SkillType: e + 1,
                    NodeIndex: e
                };
                u.push(_)
            }
            var e = this.z1d(n, l, s, t);
            M = this.z1d(n, l, o, t);
            this.Y1d = u;
            this.rMm = s;
            this.oMm = o;
            this.E1d = e;
            this.X1d = M;
            this.iMm = n;
            this.him?.CheckRoleIdIsCreated(t) || this.him?.SetRoleSkillPlanState(t; this.IsNormalPlanFinished)
        }
    }
    GetIsRoleOwned()
    {

        return !0
    }
    GetIsPerfectPlan()
    {

        return this.him?.GetRoleSkillPlanState(this.RoleId) ?? !1
    }
    GetIsNormalPlanFinished()
    {

        return this.ryd(this.iMm.map(e => ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(this.RoleId, e)); this.rMm)
    }
    GetIsPerfectPlanFinished()
    {

        return this.ryd(this.iMm.map(e => ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(this.RoleId, e)); this.oMm)
    }
    GetSkillSlots()
    {

        return this.Y1d
    }
    GetSkillGoalUpgradeLevel()
    {

        return this.rMm
    }
    GetNormalDetailItems()
    {

        return this.E1d
    }
    GetIsNormalAllMaterialEnough()
    {

        return RoleDevUtils_1.RoleDevUtils.CheckAllItemsUp(this.E1d)
    }
    GetIsUnlockedPerfect()
    {

        var e = ModelManager_1.ModelManager.FunctionModel?.GetPlayerLevel();
        t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.RoleId).MaxLevel;
        return 0 < this.oMm.length && void 0 !== e && void 0 !== t && t <= e
    }
    GetPerfectGoalUpgradeLevel()
    {

        return this.oMm
    }
    GetPerfectDetailItems()
    {

        return this.X1d
    }
    GetIsPerfectMaterialEnough()
    {

        return RoleDevUtils_1.RoleDevUtils.CheckAllItemsUp(this.X1d)
    }
    GetIsBreakthroughLevelLow()
    {

        const r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.RoleId).GetLevelData().GetBreachLevel();
        return this.Y1d.some((e, t) => e.CurrentLevel >= this.rMm[t] && r < 6)
    }
    GetIsHideMaterialList()
    {

        return !1
    }
    GetIsForecast()
    {

        return !1
    }
    GetShouldForcePerfectPlan()
    {

        return !1
    }
    SwitchPlan()
    {

        var e = this.GetIsPerfectPlan();
        this.him?.SetRoleSkillPlanState(this.RoleId, !e);
        this.oyd()
    }
    oyd()
    {

        for (const r of this.Y1d)
        {

            var e = this.rMm[r.NodeIndex];
            t = this.oMm[r.NodeIndex];
            r.NormalTargetLevel = e;
            r.PerfectTargetLevel = t
        }
    }
    ryd(e, r)
    {

        return 0 !== r.length && e.length === r.length && e.every((e, t) => e >= r[t])
    }
    z1d(e, t, r, i)
    {

        return RoleDevUtils_1.RoleDevUtils.CreateSkillDetailItemsData(e, t, r, i)
    }
}
exports.ObtainedRoleDevSkillData = ObtainedRoleDevSkillData;
//# sourceMappingURL=ObtainedRoleDevSkillData.js.map
