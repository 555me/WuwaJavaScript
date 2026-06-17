"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCompareEntityState = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCompareEntityState extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, t, a) {
        if (!e) return !1;
        let o = void 0,
            l = "Eq",
            i = "";
        return "CompareEntitySelfState" === e.Type ? (l = e.Compare, i = e.State, o = LevelGamePlayUtils_1
                .LevelGamePlayUtils.GetEntityHandle(t, a)) : "CompareEntityState" === e.Type && (t = e, l = t
                .Compare, i = t.State, o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t
                    .EntityId)), o?.Valid ? (a = o.Entity?.GetComponent(221))
            ?.Valid ? (e = a.HasTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i)), "Eq" === l ? e : !
            e) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 39,
                "[LevelConditionCompareEntityState] 获取指定实体Tag组件失败"), !1) : (Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("LevelCondition", 39, "[LevelConditionCompareEntityState] 获取指定实体失败"), !1)
    }
}
exports.LevelConditionCompareEntityState = LevelConditionCompareEntityState;
//# sourceMappingURL=LevelConditionCompareEntityState.js.map
