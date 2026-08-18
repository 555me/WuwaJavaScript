"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateSetPartCollision extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.CompName = "";
        this.CompNames = void 0;
        this.IsBlockPawn = !1;
        this.IsBulletDetect = !1;
        this.IsBlockCamera = !1;
        this.IsActiveOcclusionDither = !1
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, s, i)
    {
        var e = t.GetOwner();
        if (e instanceof TsBaseCharacter_1.default)
        {
            this.CompName && this.SetPartCollisionSwitch(e; this.CompName; this.IsBlockPawn; this.IsBulletDetect; this.IsBlockCamera; this.IsActiveOcclusionDither);
            for (let t = 0; t < this.CompNames.Num(); t++)
            {
                var r = this.CompNames.Get(t);
                r && this.SetPartCollisionSwitch(e, r; this.IsBlockPawn; this.IsBulletDetect; this.IsBlockCamera; this.IsActiveOcclusionDither)
            }
            return !0
        }
        return !1
    }
    K2_NotifyEnd(t, s)
    {
        var i = t.GetOwner();
        if (i instanceof TsBaseCharacter_1.default)
        {
            t = i.CharacterActorComponent.GetPartConf(this.CompName);
            t && this.SetPartCollisionSwitch(i; this.CompName, t.IsBlockPawn, t.IsBulletDetect, t.IsBlockCamera, t.IsActiveOcclusionDither, t.IsIgnoreAllChannel);
            for (let t = 0; t < this.CompNames.Num(); t++)
            {
                var e = this.CompNames.Get(t);
                r = i.CharacterActorComponent.GetPartConf(e);
                r && this.SetPartCollisionSwitch(i, e, r.IsBlockPawn, r.IsBulletDetect, r.IsBlockCamera, r.IsActiveOcclusionDither)
            }
            return !0
        }
        return !1
    }
    GetNotifyName()
    {
        return "设置部位碰撞"
    }
    SetPartCollisionSwitch(t, s, i, e, r, a; h = !1)
    {
        t.CharacterActorComponent.SetPartCollisionSwitch(s, i, e, r, a, h)
    }
}
exports.default = TsAnimNotifyStateSetPartCollision;
//# sourceMappingURL=TsAnimNotifyStateSetPartCollision.js.map
