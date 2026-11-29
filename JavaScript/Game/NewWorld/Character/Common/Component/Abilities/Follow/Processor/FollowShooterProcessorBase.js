"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FollowShooterProcessorBase = void 0;
class FollowShooterProcessorBase
{
    constructor(e)
    {
        this.BpInputComp = void 0;
        this.Entity = void 0;
        this.Config = void 0;
        this.Config = e
    }
    SetBpInputComp(e)
    {
        this.BpInputComp = e
    }
    SetEntity(e)
    {
        this.Entity = e
    }
    Init(e)
    {
        this.OnInit(e)
    }
    Clear()
    {
        this.OnClear()
    }
    HandlePress(e, s)
    {}
    HandleRelease(e, s)
    {}
    HandleHold(e, s)
    {}
    IsNeedInput(e, s)
    {
        return !0
    }
    OnInit(e)
    {}
    OnClear()
    {}
}
exports.FollowShooterProcessorBase = FollowShooterProcessorBase;
//# sourceMappingURL=FollowShooterProcessorBase.js.map
