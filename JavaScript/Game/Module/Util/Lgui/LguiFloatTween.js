"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LguiFloatTween = void 0;
const UE = require("ue"),
    GlobalData_1 = require("../../../GlobalData"),
    LguiTweenBase_1 = require("./LguiTweenBase");
class LguiFloatTween extends LguiTweenBase_1.LguiTweenBase {
    CreateTween(e, a, t) {
        return UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World, this.Delegate, e, a, t)
    }
}
exports.LguiFloatTween = LguiFloatTween;
//# sourceMappingURL=LguiFloatTween.js.map
