"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopItemRoleBadge = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class RoleDevelopItemRoleBadge extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite],
            [2, UE.UISprite]
        ]
    }
    SetRoleHeadIconPath(e) {
        var t;
        StringUtils_1.StringUtils.IsEmpty(e) || (t = this.GetTexture(0)) && this.SetTextureByPath(e, t)
    }
}
exports.RoleDevelopItemRoleBadge = RoleDevelopItemRoleBadge;
//# sourceMappingURL=RoleDevelopItemRoleBadge.js.map
