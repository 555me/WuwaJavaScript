"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RefCompControllerBase = exports.PATH_LENGTH = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    GlobalData_1 = require("../../../GlobalData");
exports.PATH_LENGTH = 3;
class RefCompControllerBase {
    constructor(e, o, r) {
        this.Entity = e, this.CreatureDataId = o, this.PbDataId = r, this.ActorSubsystem = void 0, this
            .ActorSubsystem = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World,
                UE.KuroActorSubsystem.StaticClass())
    }
    OnStart() {}
    OnEnd() {}
    TickController(e) {
        try {
            this.OnTick(e)
        } catch (e) {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("SceneItem", 72,
                "[RefCompControllerBase:TickController] 执行TickController时出错", e, ["error", e.message], ["Type",
                    this.Type
                ]) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 72,
                "[RefCompControllerBase:TickController] 执行TickController时出错", ["error", e], ["Type", this.Type])
        }
    }
    OnTick(e) {}
    GetActorByActorRef(e, o) {
        var r = e.PathName.split(".");
        if (!(r.length < exports.PATH_LENGTH)) return r = r[1] + "." + r[2], r = FNameUtil_1.FNameUtil
            .GetDynamicFName(r), this.ActorSubsystem?.GetActor(r);
        Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 72,
            "[RefCompControllerBase:GetActorByActorRef] actor路径错误", ["RefPath", e], ["Reason", o])
    }
}
exports.RefCompControllerBase = RefCompControllerBase;
//# sourceMappingURL=RefCompControllerBase.js.map
