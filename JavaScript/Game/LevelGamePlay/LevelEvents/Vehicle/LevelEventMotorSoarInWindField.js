"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventMotorSoarInWindField = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../../Core/Entity/EntitySystem"),
    LevelGeneralBase_1 = require("../../LevelGeneralBase");
class LevelEventMotorSoarInWindField extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(t, i) {
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 6, "[MotorSoarInWindField]触发"), 5 !== i.Type)
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "[MotorSoarInWindField]必须使用Trigger触发");
        else if (i.OtherEntityId) {
            let e = EntitySystem_1.EntitySystem.GetComponent(i.OtherEntityId, 281);
            if (!e) {
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6,
                    "[MotorSoarInWindField]的触发者必须带有WindFieldComp", ["EntityId", i.OtherEntityId]);
                var r = EntitySystem_1.EntitySystem.GetComponent(i.OtherEntityId, 246);
                if (!(e = r?.VehicleEntity?.GetComponent(281))) return
            }
            var n = i.TriggerEntityId,
                r = EntitySystem_1.EntitySystem.GetComponent(n, 1);
            let o = void 0;
            o = (r?.Valid ? r.Owner : EntitySystem_1.EntitySystem.GetComponent(n, 0))
                ?.D_GetTransform();
            var l = t.ControlType;
            switch (l.Type) {
                case 0:
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 6, "[MotorSoarInWindField]触发 进入"), e
                        .StartWindField(n, o, l);
                    break;
                case 1:
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 6, "[MotorSoarInWindField]触发 退出"), e
                        .EndWindField(n)
            }
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Vehicle", 6, "[MotorSoarInWindField]缺失OtherEntityId")
    }
}
exports.LevelEventMotorSoarInWindField = LevelEventMotorSoarInWindField;
//# sourceMappingURL=LevelEventMotorSoarInWindField.js.map
