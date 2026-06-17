"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckGamePlayTag = void 0;
const GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckGamePlayTag extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, a, l) {
        var r;
        if (!e) return !1;
        let s = void 0;
        return !!(s = (s = 1 === l?.Type && l.EntityId ? ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(
                    l.EntityId, {
                        ParamType: 1
                    })
                ?.EntityHandle?.Entity : s) || ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
            ?.Entity) && !!(l = s.GetComponent(221)) && (r = GameplayTagUtils_1.GameplayTagUtils
            .GetTagIdByName(e.GameplayTag), !("Eq" !== e.Compare || !l.HasTag(r)) || "Ne" === e.Compare && !
            l.HasTag(r))
    }
}
exports.LevelConditionCheckGamePlayTag = LevelConditionCheckGamePlayTag;
//# sourceMappingURL=LevelConditionCheckGamePlayTag.js.map
