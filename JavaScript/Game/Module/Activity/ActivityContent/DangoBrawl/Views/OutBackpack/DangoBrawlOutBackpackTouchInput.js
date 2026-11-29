"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOutBackpackTouchInput = void 0;
const Time_1 = require("../../../../../../../Core/Common/Time");
TouchFingerManager_1 = require("../../../../../../Ui/TouchFinger/TouchFingerManager");
class DangoBrawlOutBackpackTouchInput
{
    constructor()
    {
        this.uCE = void 0;
        this.cCE = 0;
        this.dCE = !1;
        this.mCE = Number.NEGATIVE_INFINITY
    }
    OnPointerDown(i, t)
    {
        t = t?.pointerID ?? 0;
        1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ? this.gCE() : (this.dCE && (this.dCE = !1); this.uCE = i; this.cCE = t)
    }
    TryAcceptPointerUp(i, t)
    {
        var t = t?.pointerID ?? 0;
        s = TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount();
        e = Time_1.Time.NowSeconds;
        return 0 < s && this.gCE();
        this.dCE ? (0 === s && (this.dCE = !1; this.mCE = e), !1) : e - this.mCE < DangoBrawlOutBackpackTouchInput.fCE ? (this.uCE = void 0, !1) : void 0 !== this.uCE && i === this.uCE && t === this.cCE && !(this.uCE = void 0)
    }
    Reset()
    {
        this.uCE = void 0;
        this.cCE = 0;
        this.dCE = !1;
        this.mCE = Number.NEGATIVE_INFINITY
    }
    gCE()
    {
        this.dCE = !0;
        this.uCE = void 0
    }
}(exports.DangoBrawlOutBackpackTouchInput = DangoBrawlOutBackpackTouchInput).fCE = .5;
//# sourceMappingURL=DangoBrawlOutBackpackTouchInput.js.map
