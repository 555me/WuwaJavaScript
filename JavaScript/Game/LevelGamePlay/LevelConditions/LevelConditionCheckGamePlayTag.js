"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckGamePlayTag = void 0;
const GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckGamePlayTag extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, a) {
        var l, r;
        return !!e && !!(l = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity) && !!(l = l.GetComponent(220)) && (r = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e.GameplayTag), !("Eq" !== e.Compare || !l.HasTag(r)) || "Ne" === e.Compare && !l.HasTag(r))
    }
}
exports.LevelConditionCheckGamePlayTag = LevelConditionCheckGamePlayTag;
//# sourceMappingURL=LevelConditionCheckGamePlayTag.js.map