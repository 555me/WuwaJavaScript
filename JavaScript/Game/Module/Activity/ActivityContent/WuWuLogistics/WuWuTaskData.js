"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WuWuTaskData = void 0;
class WuWuTaskData
{

    constructor()
    {

        this.TaskId = 0;
        this.TaskPackId = 0;
        this.Progress = 0;
        this.TargetProgress = 0;
        this.State = 0
    }
    get ProgressPercent()
    {

        return this.TargetProgress <= 0 ? 0 : Math.min(this.Progress / this.TargetProgress, 1)
    }
    get IsCompleted()
    {

        return this.Progress >= this.TargetProgress
    }
    get CanReceiveReward()
    {

        return 1 === this.State
    }
    get IsRewarded()
    {

        return 2 === this.State
    }
}
exports.WuWuTaskData = WuWuTaskData;
//# sourceMappingURL=WuWuTaskData.js.map
