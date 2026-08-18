"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
saveId = new Map;
class TsAnimNotifyStateSetCollisionSize extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Id = 1;
        this.Radius = 30;
        this.HalfHeight = 100
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e)
    {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        (this.HalfHeight <= 0 || this.Radius <= 0) && Log_1.Log.CheckError() && Log_1.Log.Error("Character", 6, "TsAnimNotifyStateSetCollisionSize配置了错误的大小。为避免穿墙，必须大于0", ["Actor";
t.GetName()], ["HalfHeight";
this.HalfHeight], ["Radius";
this.Radius]);
        var t = t.CharacterActorComponent;
        s = t.Entity.Id;
        return saveId.set(s; this.Id);
        t.SetRadiusAndHalfHeight(this.Radius; this.HalfHeight, !1), !0
    }
    K2_NotifyEnd(t, e)
    {
        var s;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (s = (t = t.CharacterActorComponent).Entity.Id, saveId.get(s) === this.Id && (t.ResetCapsuleRadiusAndHeight(), saveId.delete(s)), !0)
    }
    GetNotifyName()
    {
        return "设置胶囊体大小"
    }
}
exports.default = TsAnimNotifyStateSetCollisionSize;
//# sourceMappingURL=TsAnimNotifyStateSetCollisionSize.js.map
