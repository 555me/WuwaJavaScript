"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EditFormationData = void 0;
const RoleUtils_1 = require("../RoleUi/RoleUtils");
class EditFormationRoleData
{

    constructor(t, i, s, e, r, o)
    {

        this.Position = 0;
        this.ConfigId = 0;
        this.RoleSkinId = 0;
        this.PlayerId = 0;
        this.Level = 0;
        this.MultiSkillBranchIndex = 0;
        this.Position = t;
        this.ConfigId = i;
        this.RoleSkinId = s;
        this.PlayerId = r;
        this.Level = e;
        this.MultiSkillBranchIndex = o
    }
}
class EditFormationData
{

    constructor(t)
    {

        this.FormationId = 0;
        this.n5t = 0;
        this.Wke = [];
        this.pXe = new Map;
        this.FormationId = t
    }
    AddRoleData(t, i, s, e; r = !1; o = 0)
    {

        var a = this.Wke.length + 1;
        t = (this.Wke.push(t), new EditFormationRoleData(a, t, i, s, e, o));
        this.pXe.set(a, t), r && (this.n5t = a)
    }
    GetRoleDataByPosition(t)
    {

        return this.pXe.get(t)
    }
    GetRoleDataById(t)
    {

        for (var [, i] of this.pXe)
            if (i.ConfigId === t) return i
    }
    get GetRoleIdList()
    {

        return this.Wke
    }
    GetRoleIdListWithTrial(t)
    {

        var i = [...this.GetRoleIdList];
        return t ? i : i.filter(t => !RoleUtils_1.RoleUtils.IsTrialRole(t))
    }
    SetCurrentRole(t)
    {

        for (const i of this.pXe.values()) i.ConfigId === t && (this.n5t = i.Position)
    }
    GetRoleDataMap()
    {

        return this.pXe
    }
    GetRoleDataMapWithTrial(t)
    {

        if (t) return this.GetRoleDataMap();
        var i, s;
        e = new Map;
        for ([i, s] of this.GetRoleDataMap()) RoleUtils_1.RoleUtils.IsTrialRole(s.ConfigId) || e.set(i, s);
        return e
    }
    get GetCurrentRoleConfigId()
    {

        var t = this.n5t - 1;
        return this.Wke[t]
    }
    get GetCurrentRolePosition()
    {

        return this.n5t
    }
}
exports.EditFormationData = EditFormationData;
//# sourceMappingURL=EditFormationData.js.map
