"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridAddLevelComponent = void 0;
const UE = require("ue"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridAddLevelComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    GetResourceId() {
        return "UiItem_ItemRogueRoleType"
    }
    OnRefresh(e) {
        void 0 === e || 0 === e ? this.SetActive(!1) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
            "Text_LevelShow_Text", e), this.SetActive(!0))
    }
}
exports.MediumItemGridAddLevelComponent = MediumItemGridAddLevelComponent;
//# sourceMappingURL=MediumItemGridAddLevelComponent.js.map
