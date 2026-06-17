"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyBounce extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.Time = 0;
        this.Height = 0;
        this.MotionCurve = void 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(s, e)
    {

        var t, r;
        s = s.GetOwner();
        return s instanceof TsBaseCharacter_1.default && (t = (s = s.CharacterActorComponent?.Entity)?.GetComponent(31); s = s?.GetComponent(37), t) && s && (r = this.MotionCurve?.ToAssetPathName() ?? "", t.StartBounceFromAns(this.Time; this.Height, r), s.StartCatapult()), !0
    }
    GetNotifyName()
    {

        return "弹射运动"
    }
}
exports.default = TsAnimNotifyBounce;
//# sourceMappingURL=TsAnimNotifyBounce.js.map
