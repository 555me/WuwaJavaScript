"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BaseOptimizationStrategy = void 0;
class BaseOptimizationStrategy
{

    constructor()
    {

        this.qW = !1;
        this._5u = !1;
        this.u5u = !1;
        this.GW = !1;
        this.qW = this.OnEnable !== BaseOptimizationStrategy.prototype.OnEnable;
        this._5u = this.OnMyPlayerInOutRangeLocal !== BaseOptimizationStrategy.prototype.OnMyPlayerInOutRangeLocal;
        this.u5u = this.OnEntityInOutRangeLocal !== BaseOptimizationStrategy.prototype.OnEntityInOutRangeLocal;
        this.GW = this.OnDisable !== BaseOptimizationStrategy.prototype.OnDisable
    }
    get NeedEnable()
    {

        return this.qW
    }
    get NeedTriggerMyPlayerInOutRange()
    {

        return this._5u
    }
    get NeedTriggerEntityInOutRange()
    {

        return this.u5u
    }
    get NeedDisable()
    {

        return this.GW
    }
    Enable()
    {

        this.qW && this.OnEnable()
    }
    MyPlayerEntityInOutRange(t)
    {

        this._5u && this.OnMyPlayerInOutRangeLocal(t)
    }
    EntityInOutRange(t, e)
    {

        this.u5u && this.OnEntityInOutRangeLocal(t, e)
    }
    Disable()
    {

        this.GW && this.OnDisable()
    }
    OnEnable()
    {}
    OnMyPlayerInOutRangeLocal(t)
    {}
    OnEntityInOutRangeLocal(t, e)
    {}
    OnDisable()
    {}
}
exports.BaseOptimizationStrategy = BaseOptimizationStrategy;
//# sourceMappingURL=BaseOptimizationStrategy.js.map
