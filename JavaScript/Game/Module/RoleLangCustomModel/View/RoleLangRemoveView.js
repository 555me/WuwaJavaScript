"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleLangRemoveView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class RoleLangRemoveView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.vl0 = () => {
            this.CloseMe()
        }, this.hl0 = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.vl0],
            [5, this.hl0]
        ]
    }
    OnStart() {}
}
exports.RoleLangRemoveView = RoleLangRemoveView;
//# sourceMappingURL=RoleLangRemoveView.js.map
