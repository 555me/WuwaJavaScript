"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoRoleSkillInfoItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class KurotatoRoleSkillInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        e = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(e.AttrId);
        this.GetText(0)
            .SetText(e.Desc)
    }
}
exports.KurotatoRoleSkillInfoItem = KurotatoRoleSkillInfoItem;
//# sourceMappingURL=KurotatoRoleSkillInfoItem.js.map
