"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventPlayerLookTowards = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPlayerLookTowards extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, r, o) {
        var a;
        2 === e.Target.Type ? ((a = Vector_1.Vector.Create())
                .FromConfigVector(e.Target.Pos), ModelManager_1.ModelManager.PerformModel.PlayerSightTarget = a
                ) : 4 === e.Target.Type ? ModelManager_1.ModelManager.PerformModel.PlayerSightTarget = void 0 :
            Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 26, "PlayerLookTowards配置类型不支持"), this
            .FinishExecute(!0)
    }
}
exports.LevelEventPlayerLookTowards = LevelEventPlayerLookTowards;
//# sourceMappingURL=LevelEventPlayerLookTowards.js.map
