"use strict";
var __decorate = this && this.__decorate || function (e, r, t, o) {
    var i, l = arguments.length,
        a = l < 3 ? r : null === o ? o = Object.getOwnPropertyDescriptor(r, t) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, r, t, o);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (a = (l < 3 ? i(a) : 3 < l ? i(r, t, a) : i(r, t)) ||
            a);
    return 3 < l && a && Object.defineProperty(r, t, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeleportStreamingHelper = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    GameModeController_1 = require("../../World/Controller/GameModeController"),
    WorldDefine_1 = require("../../World/Define/WorldDefine"),
    TeleportContextHolder_1 = require("./TeleportContextHolder");
class TeleportStreamingHelper extends TeleportContextHolder_1.TeleportContextHolder {
    constructor() {
        super(...arguments), this.$ml = 0
    }
    FlushWorldPartitionUnloadingStreamingCells() {
        var e;
        UE.KuroStaticLibrary.IsLowMemoryDevice() && (e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(
            GlobalData_1.GlobalData.World, UE.WorldPartitionSubsystem.StaticClass())) && (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Teleport", 60, "清理卸载流送单元(开始)", ["PhysicalMemory",
                GameSettingsDeviceRender_1.GameSettingsDeviceRender.PhysicalGBRam
            ]), e.FlushUnloadingStreamingCells(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Teleport", 60,
            "清理卸载流送单元(结束)")
    }
    async CheckLiveLocationStreamingCompleted(e = !1) {
        var r, t;
        ModelManager_1.ModelManager.GameModeModel.UseWorldPartition ? (ModelManager_1.ModelManager.GameModeModel
                .StreamingSource?.IsValid() && !e && ControllerHolder_1.ControllerHolder.WorldController
                .EnvironmentInfoUpdate(ModelManager_1.ModelManager.GameModeModel.StreamingSource
                    .D_K2_GetActorLocation(), !0, !0), t = e ? ModelManager_1.ModelManager.GameModeModel
                .VoxelStreamingSource : ModelManager_1.ModelManager.GameModeModel.StreamingSource, r = e ? this
                .TeleportContext.VoxelStreamingCompleted : this.TeleportContext.StreamingCompleted, t = t
                .GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass()), this
                .TeleportContext.CheckStreamingCompletedTimerId = this.zQs(t, r), await r?.Promise, this
                .TeleportContext.CheckStreamingCompletedTimerId = void 0) : (e ? this.TeleportContext
                .VoxelStreamingCompleted : this.TeleportContext.StreamingCompleted)
            .SetResult(!0)
    }
    zQs(e, r) {
        const t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                .WorldPartitionSubsystem.StaticClass()),
            o = (t.SetStreamingEnable(!0), this.$ml = 0, TimerSystem_1.GameplayTimerSystem.Forever(() => {
                ModelManager_1.ModelManager.GameModeModel.StreamingSource?.IsValid() && (t && e
                    .IsStreamingCompletedForLayers2(void 0, !1, ResourceSystem_1
                        .STREAMING_SOURCE_RADIUS, !1, void 0, !1) ? (TimerSystem_1
                        .GameplayTimerSystem.Remove(o), r.SetResult(!0)) : this.Xml(e,
                        ResourceSystem_1.CHECK_STREAMING_INTERVAL))
            }, ResourceSystem_1.CHECK_STREAMING_INTERVAL));
        return o
    }
    async CheckStreamingCompleted(e = !1) {
        if (ModelManager_1.ModelManager.GameModeModel.UseWorldPartition) {
            let r = void 0;
            if (!e) {
                r = UE.NewArray(UE.BuiltinName);
                let e = ControllerHolder_1.ControllerHolder.WorldController.EnvironmentInfoUpdate(this
                    .TeleportContext.TargetPosition, !0, !0);
                if (e) r.Add(e);
                else
                    for (const i of WorldDefine_1.dataLayerRuntimeHLOD)(e = FNameUtil_1.FNameUtil
                        .GetDynamicFName(i)) && r.Add(e);
                ControllerHolder_1.ControllerHolder.GameModeController.AppendAllBaseDatalayers(r)
            }
            var t = e ? ModelManager_1.ModelManager.GameModeModel.VoxelStreamingSource : ModelManager_1
                .ModelManager.GameModeModel.StreamingSource,
                o = e ? this.TeleportContext.VoxelStreamingCompleted : this.TeleportContext.StreamingCompleted,
                t = t.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass());
            this.TeleportContext.CheckStreamingCompletedTimerId = this.ZQs(t, o, r, !e), await o.Promise, this
                .TeleportContext.CheckStreamingCompletedTimerId = void 0
        } else(e ? this.TeleportContext.VoxelStreamingCompleted : this.TeleportContext.StreamingCompleted)
            .SetResult(!0)
    }
    ZQs(r, t, o, i = !1) {
        var e = r.TargetGrids;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 60, "传送:检测参数", ["dataLayers", void 0 !== o && 0 < o
            .Num() ? o.Get(0)
            .toString() : void 0
        ], ["targetGrids", void 0 !== e && 0 < e.Num() ? e.Get(0)
            .toString() : void 0
        ]);
        const l = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
            .WorldPartitionSubsystem.StaticClass());
        l.SetStreamingEnable(!0);
        let a = !1;
        this.$ml = 0;
        const s = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            var e = () => {
                this.Xml(r, ResourceSystem_1.CHECK_STREAMING_INTERVAL, a)
            };
            if (l) {
                if (!a) {
                    const t = r.IsStreamingCompletedForLayers2(o, !1, ResourceSystem_1
                        .STREAMING_SOURCE_RADIUS, !1, void 0, !1);
                    if (!t) return void e();
                    (a = i) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 60, "传送:检测场景物理体(开始)")
                }
                if (a) {
                    const t = r.IsStreamingCompletedForLayers2(o, !1, ResourceSystem_1
                        .STREAMING_SOURCE_RADIUS, !1, void 0, !0);
                    if (!t) return void e();
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 60, "传送:检测场景物理体(完成)")
                }
                TimerSystem_1.GameplayTimerSystem.Remove(s), t.SetResult(!0)
            } else e()
        }, ResourceSystem_1.CHECK_STREAMING_INTERVAL);
        return s
    }
    Xml(e, r, t = !1) {
        this.$ml += r, this.$ml > GameModeController_1.LOG_STREAMING_STUCK_INTERVAL && (ControllerHolder_1
            .ControllerHolder.GameModeController.PrintWorldPartitionDebugInfo(e, void 0, !1,
                ResourceSystem_1.STREAMING_SOURCE_RADIUS, t), this.$ml = 0)
    }
}
__decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 79, "传送: 检测场景/体素流送")], TeleportStreamingHelper.prototype,
        "CheckLiveLocationStreamingCompleted", null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 79,
        "传送: 检测场景/体素流送")], TeleportStreamingHelper.prototype, "CheckStreamingCompleted", null), exports
    .TeleportStreamingHelper = TeleportStreamingHelper;
//# sourceMappingURL=TeleportStreamingHelper.js.map
