"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSendSceneActorsEvent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    GlobalData_1 = require("../../GlobalData"),
    RefCompControllerBase_1 = require("../../NewWorld/SceneItem/RefCompController/RefCompControllerBase"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSendSceneActorsEvent extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, t) {
        e ? ("Projection3dTo2d" === e.ActorEvent.Type ? this.wSp(e.ActorEvent, t) : (Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("LevelEvent", 79, "[LevelEventSendSceneActorsEvent] LevelEvent向蓝图发送音乐节拍事件", [
                    "MusicEventType", e.ActorEvent.Type
                ]), GlobalData_1.GlobalData.BpEventManager.音乐节拍事件触发时.Broadcast(e.ActorEvent.Type)), this
            .FinishExecute(!0)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 79,
            "[LevelEventSendSceneActorsEvent] 参数不合法")
    }
    wSp(e, t) {
        var n = this.PSp(e.BpActor.PathName, t),
            t = this.PSp(e.PPVolume.PathName, t);
        n instanceof UE.BP_SceneCapture_3To2_C ? t instanceof UE.KuroPostProcessVolume ? (Log_1.Log
        .CheckInfo() && Log_1.Log.Info("LevelEvent", 105,
                "[LevelEventSendSceneActorsEvent] HandleProjection3dTo2d"), n.PPV = t, n
            .CaptureScene_Running()) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 105,
            "[LevelEventSendSceneActorsEvent] PPVolume不是KuroPostProcessVolume", ["RefPath", e.PPVolume
                .PathName
            ]) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 105,
            "[LevelEventSendSceneActorsEvent] BpActor不是BP_SceneCapture_3To2_C", ["RefPath", e.BpActor
                .PathName
            ])
    }
    PSp(e, t) {
        if (t)
            if (t.EntityId) {
                var n = EntitySystem_1.EntitySystem.Get(t.EntityId);
                if (n?.Valid) {
                    n = n.GetComponent(177);
                    if (n) {
                        var o = e.split(".");
                        if (o.length < RefCompControllerBase_1.PATH_LENGTH) Log_1.Log.CheckError() && Log_1.Log
                            .Error("LevelEvent", 105, "[LevelEventSendSceneActorsEvent] actor路径错误", ["RefPath",
                                e
                            ]);
                        else {
                            o = o[1] + "." + o[2];
                            if (n.IsValidPlatFormPath(o)) {
                                n = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1
                                        .GlobalData.World, UE.KuroActorSubsystem.StaticClass())
                                    .GetActor(new UE.FName(o));
                                if (n?.IsValid()) return n;
                                Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 105,
                                    "[LevelEventSendSceneActorsEvent] 目标actor不存在", ["RefPath", e])
                            }
                        }
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 105,
                        "[LevelEventSendSceneActorsEvent] 状态控制组件不存在")
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 105,
                    "[LevelEventSendSceneActorsEvent] 状态控制entity不存在", ["EntityId", t.EntityId])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 105,
                "[LevelEventSendSceneActorsEvent] EntityId不存在");
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 105,
            "[LevelEventSendSceneActorsEvent] 此事件只能配置在SceneActorRefComponent中")
    }
}
exports.LevelEventSendSceneActorsEvent = LevelEventSendSceneActorsEvent;
//# sourceMappingURL=LevelEventSendSceneActorsEvent.js.map
