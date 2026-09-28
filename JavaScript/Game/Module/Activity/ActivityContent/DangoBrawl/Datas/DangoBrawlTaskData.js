"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlTaskData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ActivityCommonDefine_1 = require("../../../ActivityCommonDefine");
class DangoBrawlTaskData
{
    constructor(t)
    {
        this.ConfigId = 0;
        this.h0i = 1;
        this.Current = 0;
        this.Target = 1;
        this.ConfigId = t
    }
    rTo()
    {
        return ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRewardConfigById(this.ConfigId)
    }
    UpdateData(t)
    {
        var e = ActivityCommonDefine_1.taskStateResolver[t.H6n];
        void 0 !== e && (this.h0i = e);
        this.Current = t.lMs;
        this.Target = t.j6n
    }
    UpdateState(t)
    {
        this.h0i = t
    }
    get Id()
    {
        return this.rTo()?.Id ?? 0
    }
    get ActivityId()
    {
        return this.rTo()?.ActivityId ?? 0
    }
    get TabId()
    {
        return this.rTo()?.TabId ?? 0
    }
    get ConditionGroup()
    {
        return this.rTo()?.ConditionGroup ?? 0
    }
    get DropId()
    {
        return this.rTo()?.DropId ?? 0
    }
    get Status()
    {
        return this.h0i
    }
}
exports.DangoBrawlTaskData = DangoBrawlTaskData;
//# sourceMappingURL=DangoBrawlTaskData.js.map
