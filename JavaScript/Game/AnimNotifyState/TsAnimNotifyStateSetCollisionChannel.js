"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateSetCollisionChannel extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.IgnoreChannels = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, r)
    {
        var s = t.GetOwner();
        if (s instanceof TsBaseCharacter_1.default)
        {
            var a = this.IgnoreChannels.Num();
            for (let t = 0; t < a; t++) s.CapsuleComponent.SetCollisionResponseToChannel(this.IgnoreChannels.Get(t), 0);
            return !0
        }
        return !1
    }
    K2_NotifyEnd(t, e)
    {
        var r = t.GetOwner();
        if (r instanceof TsBaseCharacter_1.default)
        {
            var s = this.IgnoreChannels.Num();
            for (let t = 0; t < s; t++) r.CapsuleComponent.SetCollisionResponseToChannel(this.IgnoreChannels.Get(t), 2);
            return !0
        }
        return !1
    }
    GetNotifyName()
    {
        return "设置碰撞预设"
    }
}
exports.default = TsAnimNotifyStateSetCollisionChannel;
//# sourceMappingURL=TsAnimNotifyStateSetCollisionChannel.js.map
