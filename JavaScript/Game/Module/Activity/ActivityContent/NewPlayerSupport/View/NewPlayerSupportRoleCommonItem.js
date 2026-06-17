"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewPlayerSupportRoleCommonItem = void 0;
const UE = require("ue"),
    NewPlayerSupportRoleBaseItem_1 = require("./NewPlayerSupportRoleBaseItem");
class NewPlayerSupportRoleCommonItem extends NewPlayerSupportRoleBaseItem_1.NewPlayerSupportRoleBaseItem {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UITexture]
        ]
    }
    Refresh() {
        this.GetItem(1)
            ?.SetUIActive(!1), this.GetItem(2)
            ?.SetUIActive(!1), this.GetItem(3)
            ?.SetUIActive(!1), this.SetTextureByPath(this.TrialRoleInfo.ContentTexturePath, this.GetTexture(4))
    }
}
exports.NewPlayerSupportRoleCommonItem = NewPlayerSupportRoleCommonItem;
//# sourceMappingURL=NewPlayerSupportRoleCommonItem.js.map
