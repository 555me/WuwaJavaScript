"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvanceNoticeData = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ActivityData_1 = require("../../ActivityData");
class AdvanceNoticeData extends ActivityData_1.ActivityBaseData {
        constructor() {
            super(...arguments), this.xC = !1, this.Tqm = 0
        }
        PhraseEx(t) {
            t = t.Kfm;
            t ? (this.xC = t.mJc, this.Tqm = MathUtils_1.MathUtils.LongToNumber(t.kBm)) : (this.xC = !1, this.Tqm =
                0)
        }
        GetIsShow() {
            return this.xC
        }
        SetIsShow(t) {
            this.xC = t
        }
        CheckIfInShowTime() {
            return (AdvanceNoticeData.DebugFlag || this.xC) && super.CheckIfInShowTime()
        }
        GetUnlockTimeStamp() {
            return this.Tqm
        }
    }(exports.AdvanceNoticeData = AdvanceNoticeData)
    .DebugFlag = !1;
//# sourceMappingURL=AdvanceNoticeData.js.map
