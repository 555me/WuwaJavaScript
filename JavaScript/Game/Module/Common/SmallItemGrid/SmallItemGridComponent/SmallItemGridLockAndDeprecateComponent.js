"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SmallItemGridLockAndDeprecateComponent = void 0;
const UE = require("ue"),
    SmallItemGridComponent_1 = require("./SmallItemGridComponent");
class SmallItemGridLockAndDeprecateComponent extends SmallItemGridComponent_1.SmallItemGridComponent {
    GetResourceId() {
        return "UiItem_InventoryItemState"
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite]
        ]
    }
    OnRefresh(e) {
        var t = e.IsLock ?? !1,
            e = e.IsDeprecate ?? !1;
        this.GetSprite(0)
            .SetUIActive(t), this.GetSprite(1)
            .SetUIActive(e), this.SetActive(t || e)
    }
}
exports.SmallItemGridLockAndDeprecateComponent = SmallItemGridLockAndDeprecateComponent;
//# sourceMappingURL=SmallItemGridLockAndDeprecateComponent.js.map
