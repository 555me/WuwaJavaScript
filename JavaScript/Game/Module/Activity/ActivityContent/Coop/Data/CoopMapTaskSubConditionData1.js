"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CoopMapTaskSubConditionData1 = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
CoopSubConditionDataBase_1 = require("./CoopSubConditionDataBase");
class CoopMapTaskSubConditionData1 extends CoopSubConditionDataBase_1.CoopSubConditionDataBase
{

    constructor(o, a)
    {

        super(o, a);
        this.IsTask3Done = !1;
        this.OnJumpClick = () =>
        {

            var o = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(this.Id);
            o?.LevelId1 && o?.TraceMarkId3 && this.JumpMapMark(o.LevelId1, o.TraceMarkId3)
        };
        a = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(o);
        a && (this.Title = a.TaskTitle3 ?? "")
    }
    IsShowJumpBtn()
    {

        return !0
    }
    IsTaskDone()
    {

        return this.IsTask3Done
    }
    RefreshData(o)
    {

        this.IsTask3Done = o.QvC
    }
}
exports.CoopMapTaskSubConditionData1 = CoopMapTaskSubConditionData1;
//# sourceMappingURL=CoopMapTaskSubConditionData1.js.map
