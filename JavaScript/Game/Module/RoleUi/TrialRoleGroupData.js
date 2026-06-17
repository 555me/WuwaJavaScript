"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrialRoleGroupData = void 0;
const ConfigCommon_1 = require("../../../Core/Config/ConfigCommon");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
class TrialRoleGroupData
{

    constructor(t)
    {

        this.uNf = void 0;
        this.cNf = void 0;
        this.h0i = 0;
        this.nOf = void 0;
        this.dNf = void 0;
        this.uNf = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(t);
        t = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfigsByGroupId(this.uNf.GroupId);
        this.nOf = ConfigCommon_1.ConfigCommon.ToList(t);
        this.nOf?.sort((t, e) => t.WorldLevel - e.WorldLevel)
    }
    get RealRoleId()
    {

        return this.uNf?.ParentId ?? 0
    }
    get TrialRoleId()
    {

        return this.uNf?.Id ?? 0
    }
    get TrialRoleGroupId()
    {

        return this.uNf?.GroupId ?? 0
    }
    get Status()
    {

        return this.h0i
    }
    get TrialRoleConfig()
    {

        return this.uNf
    }
    get TrialRoleData()
    {

        return this.cNf
    }
    get TrialRoleType()
    {

        return this.uNf.Type
    }
    SetIsUnlocked(t)
    {

        this.h0i = t ? 1 : 0, t && !this.cNf && (this.cNf = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(this.TrialRoleId); this.cNf.SetIsVisibleInFormation(!1); this.cNf.SetIsVisibleInRoleSystem(!1));
        this.cNf?.SetIsUnlock(t), void 0 !== this.dNf && (this.cNf?.SetIsVisibleInFormation(this.dNf); this.dNf = void 0)
    }
    SetIsVisibleInFormation(t)
    {

        this.cNf ? this.cNf.SetIsVisibleInFormation(t) : this.dNf = t
    }
    SetIsVisibleInRoleSystem(t)
    {

        this.cNf?.SetIsVisibleInRoleSystem(t)
    }
    SetActivatedTrialRoleId(t)
    {

        var e = this.cNf;
        this.uNf = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(t);
        this.cNf = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(t), e && e !== this.cNf && (e.SetIsVisibleInFormation(!1); e.SetIsVisibleInRoleSystem(!1))
    }
    IsLocked()
    {

        return 0 === this.h0i
    }
    IsUnlocked()
    {

        return 1 === this.h0i
    }
    CanUpgrade()
    {

        return !!this.IsUnlocked() && this.IsReachUpgradeCondition()
    }
    GetCurWorldLevel()
    {

        return this.uNf?.WorldLevel ?? 0
    }
    GetNextWorldLevel()
    {

        if (!this.nOf) return -1;
        let t = this.nOf.findIndex(t => t.Id === this.TrialRoleId) ?? -1;
        return 0 <= t && t + 1 < this.nOf.length ? t = this.nOf[t + 1].WorldLevel : -1
    }
    IsMaxLevel()
    {

        return this.GetNextWorldLevel() < 0
    }
    IsReachUpgradeCondition()
    {

        var t;
        return !(this.IsMaxLevel() || (t = this.GetNextWorldLevel()) < 0) && t <= ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel
    }
    GetPreviewTrialRoleId()
    {

        if (this.IsUnlocked()) return this.TrialRoleId;
        var t = ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel;
        let e = this.TrialRoleId;
        for (const i of this.nOf)
        {

            if (i.WorldLevel > t) break;
            e = i.Id
        }
        return e
    }
    SetActivatedRoleAttr(t, e)
    {

        if (this.cNf)
        {

            var i = this.cNf.GetAttributeData();
            i.ClearRoleBaseAttr();
            for (const r of t) i.SetRoleBaseAttr(r.Z4n, r.e5n);
            i.ClearRoleAddAttr();
            for (const s of e) i.SetRoleAddAttr(s.Z4n, s.e5n)
        }
    }
}
exports.TrialRoleGroupData = TrialRoleGroupData;
//# sourceMappingURL=TrialRoleGroupData.js.map
