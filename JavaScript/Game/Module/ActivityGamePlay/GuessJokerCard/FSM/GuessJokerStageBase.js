"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerStageBase = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
class GuessJokerStageBase
{

    constructor(e)
    {

        this.IsActive = !1;
        this.StageFsm = void 0;
        this.StageFsm = e
    }
    Create()
    {

        this.OnCreate()
    }
    Enter()
    {

        this.IsActive = !0;
        this.OnEnter();
        this.OnAddEventListener(), Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, `Enter ${

this.constructor.name
} stage`)
    }
    Tick(e)
    {

        this.IsActive && this.OnTick(e)
    }
    Exit()
    {

        this.OnRemoveEventListener();
        this.OnExit();
        this.IsActive = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, `Exit ${

this.constructor.name
} stage`)
    }
    OnCreate()
    {}
    OnEnter()
    {}
    OnAddEventListener()
    {}
    OnTick(e)
    {}
    OnRemoveEventListener()
    {}
    OnExit()
    {}
}
exports.GuessJokerStageBase = GuessJokerStageBase;
//# sourceMappingURL=GuessJokerStageBase.js.map
