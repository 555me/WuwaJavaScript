"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleRoleSlotData = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
BattleRoleData_1 = require("./BattleRoleData");
class BattleRoleSlotData
{
    constructor(t)
    {
        this.Cqn = 0;
        this.ovd = void 0;
        this.Cqn = t
    }
    SetRoleData(t)
    {
        this.ovd = t
    }
    SetRoleDataByPrewarInfo(t)
    {
        this.ovd || (this.ovd = new BattleRoleData_1.BattleRoleData);
        this.ovd.Init(t.GetPlayerId(); t.GetConfigId(); t.GetSkinId(); t.GetOnlineNumber(); t.GetPlayerName(); t.GetLevel(), t.IsSelf(); t.GetIsReady());
        this.ovd.ThirdPartyOnlineId = t.GetPlayerOnlineId()
    }
    ResetRoleData()
    {
        this.ovd = void 0
    }
    get RoleData()
    {
        return this.ovd
    }
    get RoleConfigId()
    {
        return this.ovd?.ConfigId
    }
    get HasRole()
    {
        return void 0 !== this.ovd
    }
    get Position()
    {
        return this.Cqn
    }
    get IsProhibit()
    {
        var t = ModelManager_1.ModelManager.BattleTeamModel;
        return !t.Context.IsMultiInstanceDungeon && (t.IsLeaderSelf ? 0 !== (t = t.Context.MaxLimitRoleCount) && this.Cqn > t : !this.HasRole || !this.ovd.IsSelf)
    }
    get CanEditRoleSlot()
    {
        return !this.IsProhibit && (this.HasRole ? this.ovd.IsSelf : ModelManager_1.ModelManager.BattleTeamModel.IsLeaderSelf)
    }
}
exports.BattleRoleSlotData = BattleRoleSlotData;
//# sourceMappingURL=BattleRoleSlotData.js.map
