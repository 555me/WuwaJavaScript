"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CoopMapTaskSubConditionData2 = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
CoopSubConditionDataBase_1 = require("./CoopSubConditionDataBase");
class CoopMapTaskSubConditionData2 extends CoopSubConditionDataBase_1.CoopSubConditionDataBase
{

    constructor(o, a)
    {

        super(o, a);
        this.IsTask4Done = !1;
        this.OnJumpClick = () =>
        {

            var o = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(this.Id);
            o?.LevelId2 && o?.TraceMarkId4 && this.JumpMapMark(o.LevelId2, o.TraceMarkId4)
        };
        a = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopTaskConfigById(o);
        a && (this.Title = a.TaskTitle4 ?? "")
    }
    IsShowJumpBtn()
    {

        return !0
    }
    IsTaskDone()
    {

        return this.IsTask4Done
    }
    RefreshData(o)
    {

        this.IsTask4Done = o.XvC
    }
}
exports.CoopMapTaskSubConditionData2 = CoopMapTaskSubConditionData2;
//# sourceMappingURL=CoopMapTaskSubConditionData2.js.map
