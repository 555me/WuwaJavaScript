"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowConditionBase = void 0;
class LevelFlowConditionBase
{

    constructor()
    {

        this.yUe = !1;
        this.d_u = void 0
    }
    Enter()
    {

        this.yUe = !1;
        this.OnEnter()
    }
    Exit()
    {

        this.OnExit();
        this.yUe = !0
    }
    Tick(t)
    {

        this.yUe || this.OnTick(t)
    }
    Reset()
    {

        this.yUe = !1;
        this.OnReset()
    }
    FinishExecute(t)
    {

        this.Exit();
        this.d_u(t)
    }
    BindCompleteCallBack(t)
    {

        this.d_u = t
    }
    OnEnter()
    {}
    OnTick(t)
    {}
    OnExit()
    {}
    OnReset()
    {}
}
exports.LevelFlowConditionBase = LevelFlowConditionBase;
//# sourceMappingURL=LevelFlowConditionBase.js.map
