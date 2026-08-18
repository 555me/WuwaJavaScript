"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckFightSpecialEnergyFull = void 0;
const Log_1 = require("../../../Core/Common/Log");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckFightSpecialEnergyFull extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, o, ...l)
    {
        var n;
        i = Number(e.LimitParams.get("按钮类型"));
        return i ? (n = (l = Number(l[0])) === i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 16, "[按键能量] 条件CheckFightSpecialEnergyFull触发", ["配置按钮类型", i], ["事件按钮类型", l], ["是否匹配", n]), n) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 16, "配置错误！条件的按钮类型不应该为空", ["inConditionInfo.Id", e.Id]), !1)
    }
}
exports.LevelConditionCheckFightSpecialEnergyFull = LevelConditionCheckFightSpecialEnergyFull;
//# sourceMappingURL=LevelConditionCheckFightSpecialEnergyFull.js.map
