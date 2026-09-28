"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleTeamDungeonContext = void 0;
const InstOnlineType_1 = require("../../../../Core/Define/Config/SubType/InstOnlineType");
ConfigManager_1 = require("../../../Manager/ConfigManager");
RoleUtils_1 = require("../../RoleUi/RoleUtils");
LIMIT_COUNT_FULL_LENGTH = 3;
class BattleTeamDungeonContext
{
    constructor()
    {
        this.qqv = void 0;
        this.Oqv = !1
    }
    SetInstanceDungeonId(t)
    {
        this.qqv = t
    }
    get InstanceDungeonId()
    {
        return this.qqv
    }
    SetMultiEntry(t)
    {
        this.Oqv = t
    }
    get IsMultiEntry()
    {
        return this.Oqv
    }
    GetDungeonConfig()
    {
        if (void 0 !== this.qqv) return ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(this.qqv)
    }
    GetFightFormation()
    {
        var t = this.GetDungeonConfig()?.FightFormationId;
        if (t) return ConfigManager_1.ConfigManager.FormationConfig.GetFightFormationConfig(t)
    }
    get IsMultiInstanceDungeon()
    {
        var t = this.GetDungeonConfig();
        return (!t || t.OnlineType !== InstOnlineType_1.InstOnlineType.Single) && this.Oqv
    }
    IsMatchingTeamLackConfirmBoxCanEnterInstance()
    {
        return void 0 !== this.qqv && 9e3 !== ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig?.GetEntranceIdByInstanceId(this.qqv)
    }
    get HasAnyLimit()
    {
        return this.HasLimitRole || this.HasLimitCount || this.HasLimitElement || this.HasLimitExtra
    }
    get HasLimitRole()
    {
        var t = this.CurrentLimitRoleIdList;
        return void 0 !== t && 0 < t.length
    }
    get HasLimitCount()
    {
        var t = this.GetFightFormation()?.LimitCount;
        return !!t && t.length !== LIMIT_COUNT_FULL_LENGTH && 0 < t.length
    }
    get HasLimitElement()
    {
        return 0 < (this.GetFightFormation()?.LitmitElement.length ?? 0)
    }
    get HasLimitExtra()
    {
        return this.IsMowingInstance
    }
    get IsMowingInstance()
    {
        return 19 === this.GetDungeonConfig()?.InstSubType
    }
    get CurrentLimitRoleIdList()
    {
        return this.GetFightFormation()?.LimitRole
    }
    get LimitRoleCountList()
    {
        var t = this.GetFightFormation()?.LimitCount;
        if (t && 0 !== t.length) return t
    }
    get MaxLimitRoleCount()
    {
        var t = this.LimitRoleCountList;
        return t ? t[t.length - 1] : 0
    }
    IsInLimitRoleCount(t)
    {
        var e = this.LimitRoleCountList;
        return !e || e.includes(t)
    }
    IsInLimitRole(t)
    {
        var e = this.GetFightFormation()?.LimitRole;
        return !e || 0 === e.length || e.includes(t)
    }
    IsInLimitElement(t)
    {
        var e = this.GetFightFormation()?.LitmitElement;
        return !e || 0 === e.length || !!(t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t)) && e.includes(t.ElementId)
    }
    CanAddRoleToEditTeam(t)
    {
        return !!RoleUtils_1.RoleUtils.IsTrialRole(t) || this.IsInLimitRole(t) && this.IsInLimitElement(t)
    }
}
exports.BattleTeamDungeonContext = BattleTeamDungeonContext;
//# sourceMappingURL=BattleTeamDungeonContext.js.map
