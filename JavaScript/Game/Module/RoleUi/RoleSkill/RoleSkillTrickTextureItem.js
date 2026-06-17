"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillTrickTextureItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class RoleSkillTrickTextureItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    async SetTexture(e) {
        await this.SetTextureAsync(e, this.GetTexture(0))
    }
}
exports.RoleSkillTrickTextureItem = RoleSkillTrickTextureItem;
//# sourceMappingURL=RoleSkillTrickTextureItem.js.map
