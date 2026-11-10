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
        this.zKM = void 0;
        this.JKM = 0;
        this.ZKM = !1;
        this.eQM = Number.NEGATIVE_INFINITY
    }
    OnPointerDown(i, t)
    {
        t = t?.pointerID ?? 0;
        1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ? this.tQM() : (this.ZKM && (this.ZKM = !1); this.zKM = i; this.JKM = t)
    }
    TryAcceptPointerUp(i, t)
    {
        var t = t?.pointerID ?? 0;
        s = TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount();
        e = Time_1.Time.NowSeconds;
        return 0 < s && this.tQM();
        this.ZKM ? (0 === s && (this.ZKM = !1; this.eQM = e), !1) : e - this.eQM < DangoBrawlOutBackpackTouchInput.iQM ? (this.zKM = void 0, !1) : void 0 !== this.zKM && i === this.zKM && t === this.JKM && !(this.zKM = void 0)
    }
    Reset()
    {
        this.zKM = void 0;
        this.JKM = 0;
        this.ZKM = !1;
        this.eQM = Number.NEGATIVE_INFINITY
    }
    tQM()
    {
        this.ZKM = !0;
        this.zKM = void 0
    }
}(exports.DangoBrawlOutBackpackTouchInput = DangoBrawlOutBackpackTouchInput).iQM = .5;
//# sourceMappingURL=DangoBrawlOutBackpackTouchInput.js.map
