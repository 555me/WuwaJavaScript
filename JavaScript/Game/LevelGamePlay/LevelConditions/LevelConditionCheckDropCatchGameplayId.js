"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckDropCatchGameplayId = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    DropCatchGameplayController_1 = require(
        "../../Module/Activity/ActivityContent/DropCatch/Gameplay/DropCatchGameplayController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckDropCatchGameplayId extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, o) {
        var r;
        return 0 !== e.LimitParams.size && ((r = Number(e.LimitParams.get("Id"))) ?
            DropCatchGameplayController_1.DropCatchGameplayController.GetCurrentGameplayId() === r : (Log_1
                .Log.CheckError() && Log_1.Log.Error("LevelCondition", 95,
                    "LevelConditionCheckDropCatchGameplayId配置错误！条件的参数不应该为空", ["inConditionInfo.Id", e.Id]),
                !1))
    }
}
exports.LevelConditionCheckDropCatchGameplayId = LevelConditionCheckDropCatchGameplayId;
//# sourceMappingURL=LevelConditionCheckDropCatchGameplayId.js.map
