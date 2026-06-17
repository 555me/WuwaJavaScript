"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleRailMoveDataBase = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
class MotorcycleRailMoveDataBase
{

    constructor(t, o, e)
    {

        this.Type = t;
        this.OwnerEntity = o;
        this.RelatedRail = e;
        this.IsFinishMove = !1;
        this.IsFinishMoveOnFailure = !1
    }
    Enter(t)
    {

        return Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorRailMove", 39, "[MotorcycleRailMoveData] MotorcycleRailMoveData.Enter", ["Type";
this.Type]);
        this.OnEnter(t)
    }
    OnEnter(t)
    {

        return !0
    }
    Exit()
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorRailMove", 39, "[MotorcycleRailMoveData] MotorcycleRailMoveData.Exit", ["Type";
this.Type]);
        this.OnExit()
    }
    OnExit()
    {}
    Tick(t)
    {

        this.OnTick(t)
    }
    OnTick(t)
    {}
    GetVelocity(t)
    {

        return !1
    }
}
exports.MotorcycleRailMoveDataBase = MotorcycleRailMoveDataBase;
//# sourceMappingURL=MotorcycleRailMoveDataBase.js.map
