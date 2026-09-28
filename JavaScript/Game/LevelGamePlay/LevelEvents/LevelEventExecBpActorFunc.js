"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventExecBpActorFunc = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
GlobalData_1 = require("../../GlobalData");
RefCompControllerBase_1 = require("../../NewWorld/SceneItem/RefCompController/RefCompControllerBase");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventExecBpActorFunc extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, t)
    {
        var n = e;
        if (n) switch (n.ExecFuncType.Type)
        {
            case "CarPaintChange":
                return this.fDp(n.ExecFuncType, t), void this.FinishExecute(!0);
            case "BrokenBridgeEffectInMobile":
                return this.VLv(n.ExecFuncType, t), void this.FinishExecute(!0);
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 107, "[LevelEventExecBpActorFunc] 未支持的蓝图函数类型", ["ExecFuncType", n.ExecFuncType])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 107, "[LevelEventExecBpActorFunc] 参数不合法")
    }
    fDp(e, t)
    {
        t = this.PSp(e.BpActor.PathName, t);
        t && UE.KuroStaticLibrary.IsImplementInterface(t.GetClass(), UE.BPI_CarPaintChange_C.StaticClass()) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 107, "[LevelEventExecBpActorFunc] HandleCarPaintChange"); t.SetColorFunctionByBPI(!0)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 107, "[LevelEventExecBpActorFunc] BpActor不是BPI_CarPaintChange_C", ["RefPath", e.BpActor.PathName])
    }
    VLv(e, t)
    {
        t = this.PSp(e.BpActor.PathName, t);
        t ? UE.KuroStaticLibrary.IsImplementInterface(t.GetClass(), UE.BPI_BridgeModels_BrokenMobile_C.StaticClass()) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 80, "[LevelEventExecBpActorFunc] HandleBrokenBridgeEffectInMobile"), t.BreakTrigger()) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 80, "[LevelEventExecBpActorFunc] BpActor不是BPI_BridgeModels_BrokenMobile_C", ["RefPath", e.BpActor.PathName]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 80, "[LevelEventExecBpActorFunc] Skip HandleBrokenBridgeEffectInMobile")
    }
    PSp(e, t)
    {
        if (t)
            if (t.EntityId)
            {
                var n = EntitySystem_1.EntitySystem.Get(t.EntityId);
                if (n?.Valid)
                {
                    n = n.GetComponent(181);
                    if (n)
                    {
                        var o = e.split(".");
                        if (o.length < RefCompControllerBase_1.PATH_LENGTH) Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 107, "[LevelEventExecBpActorFunc] actor路径错误", ["RefPath", e]);
                        else
                        {
                            o = o[1] + "." + o[2];
                            if (n.IsValidPlatFormPath(o))
                            {
                                n = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass()).GetActor(new UE.FName(o));
                                if (n?.IsValid()) return n;
                                Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 107, "[LevelEventExecBpActorFunc] 目标actor不存在", ["RefPath", e])
                            }
                        }
                    }
                    else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 107, "[LevelEventExecBpActorFunc] SceneItemReferenceComponent 组件不存在")
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 107, "[LevelEventExecBpActorFunc] entity不存在", ["EntityId", t.EntityId])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 107, "[LevelEventExecBpActorFunc] EntityId不存在");
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 107, "[LevelEventExecBpActorFunc] 此事件只能配置在SceneActorRefComponent中")
    }
}
exports.LevelEventExecBpActorFunc = LevelEventExecBpActorFunc;
//# sourceMappingURL=LevelEventExecBpActorFunc.js.map
