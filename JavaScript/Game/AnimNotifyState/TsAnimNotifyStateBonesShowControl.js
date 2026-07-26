"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateBonesShowControl extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.EndPlay = !0;
        this.BoneName = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, s)
    {
        var r = t.GetOwner();
        if (r instanceof TsBaseCharacter_1.default)
        {
            r = r.CharacterActorComponent.Entity;
            if (!r?.Valid) return !1;
            t.IsBoneHiddenByName(this.BoneName) || (t.HideBoneByName(this.BoneName, 0); r.GetComponent(89)?.HideWeaponsWhenHideBones(!0; this.BoneName))
        }
        return !1
    }
    K2_NotifyEnd(t, e)
    {
        var s = t.GetOwner();
        if (s instanceof TsBaseCharacter_1.default)
        {
            s = s.CharacterActorComponent?.Entity;
            if (!s?.Valid) return !1;
            t.IsBoneHiddenByName(this.BoneName) && (t.UnHideBoneByName(this.BoneName); s.GetComponent(89)?.HideWeaponsWhenHideBones(!1; this.BoneName))
        }
        return !1
    }
    GetNotifyName()
    {
        return "骨骼显示控制"
    }
}
exports.default = TsAnimNotifyStateBonesShowControl;
//# sourceMappingURL=TsAnimNotifyStateBonesShowControl.js.map
