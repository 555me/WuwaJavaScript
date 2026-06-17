"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventEnableKey4Func = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventEnableKey4Func extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.WI = !1
    }
    ExecuteNew(e, n) {
        e ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Photograph", 57, "[LevelEventEnableKey4Func]", ["Enable",
                    e.IsEnable
                ], ["FuncKey", e.FuncKey]), this.WI = e.IsEnable, 0 === e.FuncKey && ModelManager_1.ModelManager
                .BattleUiModel.SetTimeDilationSkillButtonEnable(e.IsEnable), this.FinishExecute(!0)) : this
            .FinishExecute(!1)
    }
    OnUpdateGuarantee() {
        EventSystem_1.EventSystem.Emit(this.WI ? EventDefine_1.EEventName.AddGuaranteeAction : EventDefine_1
            .EEventName.RemGuaranteeAction, this.Type, this.BaseContext, {
                Name: "DisableKey4Func"
            })
    }
}
exports.LevelEventEnableKey4Func = LevelEventEnableKey4Func;
//# sourceMappingURL=LevelEventEnableKey4Func.js.map
