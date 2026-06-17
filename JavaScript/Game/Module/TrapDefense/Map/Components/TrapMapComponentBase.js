"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapMapComponentBase = void 0;
class TrapMapComponentBase
{

    constructor(t)
    {

        this.Parent = t;
        this.Jzu = !1;
        this.dYa = !1;
        this.Zzu = !1;
        this.mYa = 0
    }
    static GenComponentId()
    {

        return TrapMapComponentBase._Xe = TrapMapComponentBase._Xe + 1, TrapMapComponentBase._Xe
    }
    get ComponentId()
    {

        return 0 === this.mYa && (this.mYa = TrapMapComponentBase.GenComponentId());
        this.mYa
    }
    set ComponentId(t)
    {

        this.mYa = t
    }
    get Enable()
    {

        return this.Jzu
    }
    set Enable(t)
    {

        (this.Jzu = t) ? (this.dYa && (this.dYa = !1; this.OnStart()); this.OnEnable()) : this.OnDisable()
    }
    get EnableTick()
    {

        return this.Zzu
    }
    set EnableTick(t)
    {

        this.Zzu = t
    }
    Init()
    {

        this.dYa = !0;
        this.OnInit()
    }
    Add()
    {

        this.OnAdd()
    }
    Remove()
    {

        this.OnRemove()
    }
    Tick(t)
    {

        this.Enable && this.EnableTick && this.OnTick(t)
    }
    OnAdd()
    {}
    OnStart()
    {}
    OnEnable()
    {}
    OnTick(t)
    {}
    OnDisable()
    {}
    OnRemove()
    {}
    OnInit()
    {}
}(exports.TrapMapComponentBase = TrapMapComponentBase)._Xe = 0;
//# sourceMappingURL=TrapMapComponentBase.js.map
