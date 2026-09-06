"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log");
GlobalData_1 = require("../../../GlobalData");
ModelManager_1 = require("../../../Manager/ModelManager");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskSwitchGazeAwareness extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.IsEnable = !0;
        this.AwarenessAngle = 180;
        this.AwarenessDistance = 300;
        this.AwarenessHeight = 100;
        this.PlayerGazeAngle = 180;
        this.EnableDebugDraw = !1;
        this.IsInitTsVariables = !1;
        this.TsIsEnable = !0;
        this.TsAwarenessAngle = 0;
        this.TsAwarenessDistance = 0;
        this.TsAwarenessHeight = 0;
        this.TsPlayerGazeAngle = 0;
        this.TsEnableDebugDraw = !1
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsIsEnable = !0;
        this.TsAwarenessAngle = 0;
        this.TsAwarenessDistance = 0;
        this.TsAwarenessHeight = 0;
        this.TsPlayerGazeAngle = 0;
        this.TsEnableDebugDraw = !1
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsIsEnable = this.IsEnable; this.TsAwarenessAngle = this.AwarenessAngle; this.TsAwarenessDistance = this.AwarenessDistance; this.TsPlayerGazeAngle = this.PlayerGazeAngle; this.TsAwarenessHeight = this.AwarenessHeight; this.TsEnableDebugDraw = this.EnableDebugDraw)
    }
    ReceiveExecuteAI(s, t)
    {
        var i;
        e = s.AiController;
        e ? (this.InitTsVariables(), (e = e.CharActorComp)?.Valid && (i = ModelManager_1.ModelManager.IdlePerformModel) ? (e = e.Entity.Id; this.TsIsEnable ? i.StartGazeAwarenessCheckByEntityId(e; this.TsAwarenessAngle; this.TsAwarenessDistance; this.TsAwarenessHeight; this.TsPlayerGazeAngle; this.TsEnableDebugDraw) : i.StopGazeAwarenessCheckByEntityId(e); this.FinishExecute(!0)) : this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type";
s.GetClass().GetName()]); this.FinishExecute(!1))
    }
}
exports.default = TsTaskSwitchGazeAwareness;
//# sourceMappingURL=TsTaskSwitchGazeAwareness.js.map
