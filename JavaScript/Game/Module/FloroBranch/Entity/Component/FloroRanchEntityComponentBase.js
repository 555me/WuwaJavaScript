"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchEntityComponentBase = void 0;
class FloroRanchEntityComponentBase
{

    constructor()
    {

        this.NeedTick = !1;
        this.OwnerEntity = void 0
    }
    Create(t)
    {

        this.OwnerEntity = t;
        this.OnCreate()
    }
    Init()
    {

        this.OnInit()
    }
    Tick(t)
    {

        this.NeedTick && this.OnTick(t)
    }
    End()
    {

        this.OnEnd()
    }
    OnCreate()
    {}
    OnInit()
    {}
    OnTick(t)
    {}
    OnEnd()
    {}
}(exports.FloroRanchEntityComponentBase = FloroRanchEntityComponentBase).Id = 0;
//# sourceMappingURL=FloroRanchEntityComponentBase.js.map
