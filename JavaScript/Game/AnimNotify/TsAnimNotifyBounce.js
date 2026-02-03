"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyBounce extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.Time = 0, this.Height = 0, this.MotionCurve = void 0
    }
    Constructor() {}
    K2_Notify(e, t) {
        var s, r, e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (s = (e = e.CharacterActorComponent?.Entity)?.GetComponent(29), e = e?.GetComponent(35), s) && e && (r = this.MotionCurve?.ToAssetPathName() ?? "", s.StartBounceFromAns(this.Time, this.Height, r), e.StartCatapult()), !0
    }
    GetNotifyName() {
        return "弹射运动"
    }
}
exports.default = TsAnimNotifyBounce;
//# sourceMappingURL=TsAnimNotifyBounce.js.map