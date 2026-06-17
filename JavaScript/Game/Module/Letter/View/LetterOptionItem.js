"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LetterOptionItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class LetterOptionItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.TZl = void 0, this.Zqe = void 0, this.kqe = t => {
            1 === t && this.TZl && this.Zqe?.(this.TZl)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [1, this.kqe]
        ]
    }
    Refresh(t, i, e) {
        this.TZl = t, this.GetExtendToggle(1)
            ?.SetToggleStateForce(0, !1, !0);
        var s = this.GetText(0);
        s && t.TidTalkOption && LguiUtil_1.LguiUtil.SetLocalTextNew(s, t.TidTalkOption)
    }
    SetOnClick(t) {
        this.Zqe = t
    }
}
exports.LetterOptionItem = LetterOptionItem;
//# sourceMappingURL=LetterOptionItem.js.map
