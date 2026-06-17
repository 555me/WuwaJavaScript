"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkipTaskDetectionMaterial = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SkipTask_1 = require("./SkipTask");
class SkipTaskDetectionMaterial extends SkipTask_1.SkipTask {
    OnRun(e) {
        ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1
            .ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n
                .Proto_Material, [], e)
    }
}
exports.SkipTaskDetectionMaterial = SkipTaskDetectionMaterial;
//# sourceMappingURL=SkipTaskDetectionMaterial.js.map
