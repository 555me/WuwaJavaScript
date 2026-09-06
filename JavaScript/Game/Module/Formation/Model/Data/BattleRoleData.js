"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleRoleData = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
RoleDefine_1 = require("../../../RoleUi/RoleDefine");
class BattleRoleData
{
    constructor()
    {
        this.ConfigId = 0;
        this.SkinId = 0;
        this.OnlineIndex = void 0;
        this.PlayerName = void 0;
        this.Level = 0;
        this.IsSelf = !1;
        this.IsReady = !1;
        this.PlayerId = 0;
        this.ThirdPartyOnlineId = void 0
    }
    Init(e, t, i, r, s, o, a, h)
    {
        this.PlayerId = e;
        this.ConfigId = t;
        this.SkinId = i;
        this.OnlineIndex = r;
        this.PlayerName = s;
        this.Level = o;
        this.IsSelf = a;
        this.IsReady = h
    }
    SetReady(e)
    {
        this.IsReady = e
    }
    get Name()
    {
        if (ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowThirdPartyId())
        {
            var e = this.ThirdPartyOnlineId;
            if (void 0 !== e && "" !== e) return e
        }
        return this.PlayerName
    }
    get TrialRoleConfig()
    {
        var e;
        if (!(this.ConfigId <= RoleDefine_1.ROBOT_DATA_MIN_ID)) return (e = ConfigManager_1.ConfigManager.RoleConfig).GetTrialRoleConfigByGroupId(this.ConfigId) ?? e.GetTrialRoleConfig(this.ConfigId)
    }
}
exports.BattleRoleData = BattleRoleData;
//# sourceMappingURL=BattleRoleData.js.map
