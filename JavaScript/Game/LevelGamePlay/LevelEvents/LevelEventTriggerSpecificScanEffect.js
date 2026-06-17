"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventTriggerSpecificScanEffect = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventTriggerSpecificScanEffect extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.iQ1 = void 0
    }
    ExecuteNew(e, r, o) {
        if (e)
            if (this.iQ1 = this.yjd(e.ScanEffect), void 0 === this.iQ1) Log_1.Log.CheckError() && Log_1.Log
                .Error("LevelEvent", 31, "获取ChargeSlash扫描特效的触发位置失败");
            else {
                var t = new UE.TransformDouble;
                switch (t.SetLocation(this.iQ1.ToUeVector()), e.ScanEffect.Type) {
                    case 1:
                        ControllerHolder_1.ControllerHolder.ChargeSlashGameplayController
                            .StartChargeSlashScanEffect(t);
                        break;
                    case 2:
                        ControllerHolder_1.ControllerHolder.FlyingFeatherController
                            .StartFlyingFeatherScanEffect(t)
                }
            }
        else this.Finish()
    }
    yjd(e) {
        var r, e = e.TriggerPosEntityId,
            o = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e);
        if (o) return r = Vector_1.Vector.Create(), (o = o.Transform?.Pos) && r.FromConfigVector(o), r;
        Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 31, "获取ChargeSlash扫描特效的触发位置实体数据失败", ["pbDataId",
            e
        ])
    }
}
exports.LevelEventTriggerSpecificScanEffect = LevelEventTriggerSpecificScanEffect;
//# sourceMappingURL=LevelEventTriggerSpecificScanEffect.js.map
