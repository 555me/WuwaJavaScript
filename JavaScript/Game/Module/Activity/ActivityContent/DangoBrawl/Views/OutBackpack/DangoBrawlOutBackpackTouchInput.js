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
        this.lPM = void 0;
        this._PM = 0;
        this.uPM = !1;
        this.cPM = Number.NEGATIVE_INFINITY
    }
    OnPointerDown(i, t)
    {
        t = t?.pointerID ?? 0;
        1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ? this.dPM() : (this.uPM && (this.uPM = !1); this.lPM = i; this._PM = t)
    }
    TryAcceptPointerUp(i, t)
    {
        var t = t?.pointerID ?? 0;
        s = TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount();
        e = Time_1.Time.NowSeconds;
        return 0 < s && this.dPM();
        this.uPM ? (0 === s && (this.uPM = !1; this.cPM = e), !1) : e - this.cPM < DangoBrawlOutBackpackTouchInput.mPM ? (this.lPM = void 0, !1) : void 0 !== this.lPM && i === this.lPM && t === this._PM && !(this.lPM = void 0)
    }
    Reset()
    {
        this.lPM = void 0;
        this._PM = 0;
        this.uPM = !1;
        this.cPM = Number.NEGATIVE_INFINITY
    }
    dPM()
    {
        this.uPM = !0;
        this.lPM = void 0
    }
}(exports.DangoBrawlOutBackpackTouchInput = DangoBrawlOutBackpackTouchInput).mPM = .5;
//# sourceMappingURL=DangoBrawlOutBackpackTouchInput.js.map
