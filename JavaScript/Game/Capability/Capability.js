"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Capability = void 0;
class Capability
{
    constructor(t)
    {
        this.OwnerGameObject = t;
        this.ac = 0;
        this.hj0 = [];
        this._j0 = void 0
    }
    GetDefaultConfig()
    {
        return {
            Tags: [],
            TickGroup: void 0,
            TickGroupOrder: 100,
            InterruptsTags: []
        }
    }
    GetConfig()
    {
        return void 0 === this._j0 && (this._j0 = this.GetDefaultConfig());
        this._j0
    }
    Activate()
    {}
    Deactivate()
    {}
    IsActive()
    {
        return 2 === this.ac
    }
    IsBlocked()
    {
        return 0 < this.hj0.length
    }
    GetState()
    {
        return this.ac
    }
    GetCapabilityId()
    {
        return this.OwnerGameObject?.GetId() + ":" + this.constructor.name
    }
    InternalMarkSetupDone()
    {
        0 === this.ac && (this.ac = 1)
    }
    InternalSetActive()
    {
        2 !== this.ac && (this.ac = 2)
    }
    InternalSetDeactivated()
    {
        2 === this.ac && (this.ac = 1)
    }
    InternalAddBlock(t)
    {
        this.hj0.push(t)
    }
    InternalRemoveBlock(i, e)
    {
        for (let t = this.hj0.length - 1; 0 <= t;
            --t)
        {
            var s = this.hj0[t];
            if (s.Tag === i && s.Instigator === e) return void this.hj0.splice(t, 1)
        }
    }
}
exports.Capability = Capability;
//# sourceMappingURL=Capability.js.map
