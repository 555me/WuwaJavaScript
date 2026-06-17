"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewPlayerSupportRewardRoleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    RoleUtils_1 = require("../../../../RoleUi/RoleUtils"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class ActivityNewPlayerSupportRewardRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite]
        ]
    }
    Refresh(e, r, t) {
        var e = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(e),
            i = e.ParentId,
            o = this.GetTexture(0),
            s = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i)
            .Card,
            s = (this.SetRoleIcon(s, o, i), RoleUtils_1.RoleUtils.GetTrialRoleLabelIconByType(e.Type)),
            o = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s);
        this.SetSpriteByPath(o, this.GetSprite(1), !1)
    }
}
exports.ActivityNewPlayerSupportRewardRoleItem = ActivityNewPlayerSupportRewardRoleItem;
//# sourceMappingURL=ActivityNewPlayerSupportRewardRoleItem.js.map
