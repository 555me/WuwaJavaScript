"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EditBattleRoleData = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
RoleDefine_1 = require("../RoleUi/RoleDefine");
class EditBattleRoleData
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
    Init(t, e, i, r, o, s, a, h)
    {

        this.PlayerId = t;
        this.ConfigId = e;
        this.SkinId = i;
        this.OnlineIndex = r;
        this.PlayerName = o;
        this.Level = s;
        this.IsSelf = a;
        this.IsReady = h
    }
    GetName()
    {

        if (ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowThirdPartyId())
        {

            var t = this.ThirdPartyOnlineId;
            if (void 0 !== t && "" !== t) return t
        }
        return this.PlayerName
    }
    SetReady(t)
    {

        this.IsReady = t
    }
    get GetTrialRoleConfig()
    {

        if (this.ConfigId > RoleDefine_1.ROBOT_DATA_MIN_ID)
        {

            let t = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(this.ConfigId);
            return t = t || ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(this.ConfigId)
        }
    }
}
exports.EditBattleRoleData = EditBattleRoleData;
//# sourceMappingURL=EditBattleRoleData.js.map
