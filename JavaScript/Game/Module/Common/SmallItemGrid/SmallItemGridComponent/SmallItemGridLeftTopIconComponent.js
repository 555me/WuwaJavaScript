"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SmallItemGridLeftTopIconComponent = void 0;
const UE = require("ue"),
    SmallItemGridComponent_1 = require("./SmallItemGridComponent");
class SmallItemGridLeftTopIconComponent extends SmallItemGridComponent_1.SmallItemGridComponent {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    GetResourceId() {
        return "UiItem_AddtionIcon"
    }
    OnRefresh(e) {
        this.SetSpriteByPath(e, this.GetSprite(0), !1), this.SetActive(!0)
    }
}
exports.SmallItemGridLeftTopIconComponent = SmallItemGridLeftTopIconComponent;
//# sourceMappingURL=SmallItemGridLeftTopIconComponent.js.map
