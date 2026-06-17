"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSetDataLayerTransition = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    GlobalData_1 = require("../../GlobalData"),
    TsTransitionWorldPartitionTriggerVolume_1 = require(
        "../../NewWorld/TriggerItems/TsTransitionWorldPartitionTriggerVolume"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSetDataLayerTransition extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, a) {
        if (e) {
            var t = e.VolumeActor.PathName,
                r = t.split(".");
            if (r.length < 3) Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                "[SetDataLayerTransition]actor路径错误", ["RefPath", t]);
            else {
                r = r[1] + "." + r[2], a = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(void 0, a);
                if (a?.Valid) {
                    a = a.Entity?.GetComponent(177);
                    if (a && !a.IsValidPlatFormPath(r)) return
                }
                var a = FNameUtil_1.FNameUtil.GetDynamicFName(r),
                    r = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                        .KuroActorSubsystem.StaticClass())
                    .GetActor(a);
                r?.IsValid() ? r instanceof UE.BP_TsTransitionWorldPartitionTriggerVolumeWrapper_C ? (a = r
                        .TargetVolume)
                    ?.IsValid() ? a instanceof TsTransitionWorldPartitionTriggerVolume_1.default ? (a
                        .SetMatForActivatingDataLayersByPath(e.MaterialDataForEnable), a
                        .SetMatForDeactivatingDataLayersByPath(e.MaterialDataForDisable), a
                        .SetSeqForSourceInByPath(e.VolumeEnterSeq), a.SetSeqForSourceOutByPath(e.VolumeOutSeq)
                        ) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                        "[SetDataLayerTransition]目标volume不是TsTransitionWorldPartitionTriggerVolume", ["RefPath",
                            t
                        ]) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                        "[SetDataLayerTransition]目标volume尚不存在", ["RefPath", t]) : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("LevelEvent", 39,
                        "[SetDataLayerTransition]目标actor不是BP_TsTransitionWorldPartitionTriggerVolumeWrapper_C",
                        ["RefPath", t]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 39,
                        "[SetDataLayerTransition]目标actor尚不存在", ["RefPath", t])
            }
        } else this.FinishExecute(!1)
    }
}
exports.LevelEventSetDataLayerTransition = LevelEventSetDataLayerTransition;
//# sourceMappingURL=LevelEventSetDataLayerTransition.js.map
