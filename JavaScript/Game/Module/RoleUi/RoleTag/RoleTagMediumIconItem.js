"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleTagMediumIconItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class RoleTagMediumIconItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UISprite]
        ]
    }
    Refresh(e, i, r) {
        var o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleTagConfig(e);
        if (void 0 === o) Log_1.Log.CheckError() && Log_1.Log.Error("Role", 58, "RoleTagMediumIconItem无效tagId",
            ["TagId", e]);
        else {
            const t = this.GetSprite(2);
            e = this.GetText(1), o = (t?.SetUIActive(!1), this.SetSpriteByPath(o.TagIcon, t, !1, void 0, () => {
                t.SetUIActive(!0)
            }), LguiUtil_1.LguiUtil.SetLocalTextNew(e, o.TagName), UE.Color.FromHex(o.TagNameColor));
            this.GetSprite(0)
                .SetColor(o), t.SetColor(o), e.SetColor(o)
        }
    }
}
exports.RoleTagMediumIconItem = RoleTagMediumIconItem;
//# sourceMappingURL=RoleTagMediumIconItem.js.map
