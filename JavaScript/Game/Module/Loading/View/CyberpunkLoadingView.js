"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CyberpunkLoadingView = void 0;
const UE = require("ue"),
    LoadingViewBase_1 = require("./LoadingViewBase");
class CyberpunkLoadingView extends LoadingViewBase_1.LoadingViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    UpdateProgressRate(e) {
        this.SetTextureProgressRate(0, e)
    }
    UpdateProgressValue(e) {}
}
exports.CyberpunkLoadingView = CyberpunkLoadingView;
//# sourceMappingURL=CyberpunkLoadingView.js.map