"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseTalentLockItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseTalentLockItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "TrapDefenseTalentNodeNeedUnlockPre")
    }
}
exports.TrapDefenseTalentLockItem = TrapDefenseTalentLockItem;
//# sourceMappingURL=TrapDefenseTalentLockItem.js.map
