"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RefCompControllerBase = void 0;
const UE = require("ue"),
    GlobalData_1 = require("../../../GlobalData");
class RefCompControllerBase {
    constructor(t, e, o) {
        this.Entity = t, this.CreatureDataId = e, this.PbDataId = o, this.ActorSubsystem = void 0, this.ActorSubsystem = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass())
    }
    OnStart() {}
    OnEnd() {}
}
exports.RefCompControllerBase = RefCompControllerBase;
//# sourceMappingURL=RefCompControllerBase.js.map