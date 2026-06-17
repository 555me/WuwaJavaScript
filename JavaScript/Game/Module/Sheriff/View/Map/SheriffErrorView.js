"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffErrorView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    BlackScreenController_1 = require("../../../BlackScreen/BlackScreenController");
class SheriffErrorView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.xli = () => {
            this.Gh_()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.xli]
        ]
    }
    async Gh_() {
        await BlackScreenController_1.BlackScreenController.AddBlackScreenAsync("Start", "SheriffErrorView"),
            UiManager_1.UiManager.ResetToBattleView(() => {
                BlackScreenController_1.BlackScreenController.RemoveBlackScreen("Close", "SheriffErrorView")
            })
    }
}
exports.SheriffErrorView = SheriffErrorView;
//# sourceMappingURL=SheriffErrorView.js.map
