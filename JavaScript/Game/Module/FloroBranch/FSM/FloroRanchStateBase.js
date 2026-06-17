"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchStateBase = void 0;
class FloroRanchStateBase
{

    constructor(t)
    {

        this.IsActive = !1;
        this.AutoExitAfterEnter = !1;
        this.IsForceExit = !1;
        this.StageFsm = void 0;
        this.StageFsm = t
    }
    Create()
    {

        this.OnCreate()
    }
    Enter()
    {

        this.IsActive = !0;
        this.OnEnter();
        this.OnAddEventListener()
    }
    Tick(t)
    {

        this.IsActive && this.OnTick(t)
    }
    Exit()
    {

        this.OnRemoveEventListener();
        this.OnExit();
        this.IsActive = !1
    }
    OnCreate()
    {}
    OnEnter()
    {}
    OnAddEventListener()
    {}
    OnTick(t)
    {}
    OnRemoveEventListener()
    {}
    OnExit()
    {}
    ForceExit()
    {

        this.IsForceExit = !0;
        this.AutoExitAfterEnter = !0
    }
}
exports.FloroRanchStateBase = FloroRanchStateBase;
//# sourceMappingURL=FloroRanchStateBase.js.map
