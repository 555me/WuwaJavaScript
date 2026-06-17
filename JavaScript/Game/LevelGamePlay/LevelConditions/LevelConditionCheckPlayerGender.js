"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckPlayerGender = void 0;
const ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckPlayerGender extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, r) {
        return !!e && ("女" === e.Gender ? 0 : 1) === ModelManager_1.ModelManager.PlayerInfoModel
            .GetPlayerGender()
    }
}
exports.LevelConditionCheckPlayerGender = LevelConditionCheckPlayerGender;
//# sourceMappingURL=LevelConditionCheckPlayerGender.js.map
