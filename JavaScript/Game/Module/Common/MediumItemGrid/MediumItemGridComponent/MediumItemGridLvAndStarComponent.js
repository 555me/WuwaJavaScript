"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridLvAndStarComponent = void 0;
const UE = require("ue"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridLvAndStarComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    GetResourceId() {
        return "UiItem_ItemRoleInfo"
    }
    OnRefresh(e) {
        e ? (this.SetLevel(e.Level), this.SetStar(e.Star), this.SetActive(!0)) : this.SetActive(!1)
    }
    SetLevel(e) {
        this.GetText(0)
            .SetUIActive(void 0 !== e), void 0 !== e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0),
                "Text_LevelShow_Text", e)
    }
    SetStar(e) {
        this.GetItem(1)
            .SetUIActive(void 0 !== e), void 0 !== e && this.GetText(3)
            .SetText(e.toString())
    }
}
exports.MediumItemGridLvAndStarComponent = MediumItemGridLvAndStarComponent;
//# sourceMappingURL=MediumItemGridLvAndStarComponent.js.map
