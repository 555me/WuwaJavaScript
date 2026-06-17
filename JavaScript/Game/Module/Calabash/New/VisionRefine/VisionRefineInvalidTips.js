"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRefineInvalidTipsData = exports.VisionRefineInvalidTips = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class VisionRefineInvalidTips extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ]
    }
    RefreshExternalByData(i) {
        var e = this.GetText(1);
        i.LockDescriptionTextId ? (e?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(e, i
            .LockDescriptionTextId, i.LockDescriptionTextArgs)) : e?.SetUIActive(!1)
    }
}
exports.VisionRefineInvalidTips = VisionRefineInvalidTips;
class VisionRefineInvalidTipsData {
    constructor() {
        this.LockDescriptionTextId = void 0, this.LockDescriptionTextArgs = void 0
    }
}
exports.VisionRefineInvalidTipsData = VisionRefineInvalidTipsData;
//# sourceMappingURL=VisionRefineInvalidTips.js.map
