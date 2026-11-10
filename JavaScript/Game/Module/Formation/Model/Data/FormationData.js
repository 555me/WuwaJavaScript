"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationData = exports.FormationRoleData = exports.TeammateWeaponSnapshotData = void 0;
const RoleUtils_1 = require("../../../RoleUi/RoleUtils");
WeaponDataBase_1 = require("../../../Weapon/Data/WeaponDataBase");
class TeammateWeaponSnapshotData extends WeaponDataBase_1.WeaponDataBase
{
    constructor(t, e)
    {
        super();
        this.ETt = 0;
        this.rwv = 0;
        this.dFe = 0;
        this.ETt = t;
        this.rwv = e
    }
    GetItemId()
    {
        return this.ETt
    }
    GetBreachLevel()
    {
        return this.rwv
    }
    GetLevel()
    {
        return 1
    }
    GetResonanceLevel()
    {
        return 1
    }
    IsTrial()
    {
        return !1
    }
    HasRole()
    {
        return 0 !== this.dFe
    }
    SetRoleId(t)
    {
        this.dFe = t
    }
    GetRoleId()
    {
        return this.dFe
    }
}
exports.TeammateWeaponSnapshotData = TeammateWeaponSnapshotData;
class FormationRoleData
{
    constructor(t, e, s, i, o, r, a)
    {
        this.Position = 0;
        this.ConfigId = 0;
        this.RoleSkinId = 0;
        this.PlayerId = 0;
        this.Level = 0;
        this.MultiSkillBranchIndex = 0;
        this.Equip = void 0;
        this.PlayerName = void 0;
        this.ThirdPartyOnlineId = void 0;
        this.OnlineIndex = void 0;
        this.Position = t;
        this.ConfigId = e;
        this.RoleSkinId = s;
        this.PlayerId = o;
        this.Level = i;
        this.MultiSkillBranchIndex = r;
        this.Equip = a
    }
}
exports.FormationRoleData = FormationRoleData;
class FormationData
{
    constructor(t)
    {
        this.FormationId = 0;
        this.Name = "";
        this.MTr = [];
        this.pXe = new Map;
        this.n5t = 0;
        this.FormationId = t
    }
    AddRoleData(t, e, s, i; o = !1; r = 0, a)
    {
        var h = this.MTr.length + 1;
        this.MTr.push(t);
        this.pXe.set(h, new FormationRoleData(h, t, e, s, i, r, a)), o && (this.n5t = h)
    }
    SetCurrentRole(t)
    {
        for (const e of this.pXe.values())
            if (e.ConfigId === t) return void(this.n5t = e.Position)
    }
    GetRoleIdListWithTrial(t)
    {
        return t ? [...this.MTr] : this.MTr.filter(t => !RoleUtils_1.RoleUtils.IsTrialRole(t))
    }
    get RoleIdList()
    {
        return this.MTr
    }
    GetRoleDataById(t)
    {
        for (const e of this.pXe.values())
            if (e.ConfigId === t) return e
    }
    GetRoleDataByPosition(t)
    {
        return this.pXe.get(t)
    }
    GetRoleDataMap()
    {
        return this.pXe
    }
    GetRoleDataMapWithTrial(t)
    {
        if (t) return this.pXe;
        var e, s;
        i = new Map;
        for ([e, s] of this.pXe) RoleUtils_1.RoleUtils.IsTrialRole(s.ConfigId) || i.set(e, s);
        return i
    }
    get CurrentRoleConfigId()
    {
        if (!(this.n5t <= 0)) return this.MTr[this.n5t - 1]
    }
    get CurrentRolePosition()
    {
        return this.n5t
    }
}
exports.FormationData = FormationData;
//# sourceMappingURL=FormationData.js.map
