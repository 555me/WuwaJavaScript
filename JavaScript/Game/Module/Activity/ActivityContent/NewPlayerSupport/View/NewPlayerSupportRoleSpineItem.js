"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewPlayerSupportRoleSpineItem = void 0;
const UE = require("ue"),
    NewPlayerSupportRoleBaseItem_1 = require("./NewPlayerSupportRoleBaseItem");
class NewPlayerSupportRoleSpineItem extends NewPlayerSupportRoleBaseItem_1.NewPlayerSupportRoleBaseItem {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.SpineSkeletonAnimationComponent]
        ]
    }
    OnStart() {
        this.GetItem(0)
            .SetUIActive(!1), this.GetTexture(1)
            .SetUIActive(!1)
    }
    Refresh() {
        this.GetSpine(2)
            .SetAnimation(0, "idle", !0)
    }
}
exports.NewPlayerSupportRoleSpineItem = NewPlayerSupportRoleSpineItem;
//# sourceMappingURL=NewPlayerSupportRoleSpineItem.js.map
