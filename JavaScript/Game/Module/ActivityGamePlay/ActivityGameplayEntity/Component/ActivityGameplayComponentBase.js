"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityGameplayComponentBase = void 0;
class ActivityGameplayComponentBase
{
    constructor()
    {
        this.oW = !1;
        this.twv = void 0
    }
    static get Dependencies()
    {}
    get NeedTick()
    {
        return this.oW
    }
    get OwnerEntity()
    {
        return this.twv
    }
    Create(t, e)
    {
        this.twv = t;
        this.OnCreate(e)
    }
    Init()
    {
        this.OnInit()
    }
    Tick(t)
    {
        this.oW && this.OnTick(t)
    }
    End()
    {
        this.OnEnd();
        this.twv = void 0
    }
    SetNeedTick(t)
    {
        this.oW = t
    }
    OnCreate(t)
    {}
    OnInit()
    {}
    OnTick(t)
    {}
    OnEnd()
    {}
}
exports.ActivityGameplayComponentBase = ActivityGameplayComponentBase;
//# sourceMappingURL=ActivityGameplayComponentBase.js.map
