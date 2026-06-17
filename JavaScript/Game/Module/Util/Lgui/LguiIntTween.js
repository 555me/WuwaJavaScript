"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LguiIntTween = void 0;
const UE = require("ue"),
    GlobalData_1 = require("../../../GlobalData"),
    LguiTweenBase_1 = require("./LguiTweenBase");
class LguiIntTween extends LguiTweenBase_1.LguiTweenBase {
    CreateTween(e, t, a) {
        return UE.LTweenBPLibrary.IntTo(GlobalData_1.GlobalData.World, this.Delegate, e, t, a)
    }
}
exports.LguiIntTween = LguiIntTween;
//# sourceMappingURL=LguiIntTween.js.map
