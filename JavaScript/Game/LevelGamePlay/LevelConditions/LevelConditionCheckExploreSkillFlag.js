"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckExploreSkillFlag = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckExploreSkillFlag extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, l) {
        var o, r;
        return 0 === e.LimitParams.size ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 95,
            "LevelConditionCheckExploreSkillFlag配置错误！条件的参数不应该为空", ["inConditionInfo.Id", e.Id]), !1) : (o =
            Number(e.LimitParams.get("SkillId"))) ? (r = 0 !== Number(e.LimitParams.get("Value")),
            ModelManager_1.ModelManager.ExploreSkillFlagModel.GetExploreSkillFlagEnable(o) === r) : (Log_1
            .Log.CheckError() && Log_1.Log.Error("LevelCondition", 95, `配置错误！条件${e.Id}的SkillId应该是数字`), !1)
    }
}
exports.LevelConditionCheckExploreSkillFlag = LevelConditionCheckExploreSkillFlag;
//# sourceMappingURL=LevelConditionCheckExploreSkillFlag.js.map
