"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorParkourTaskData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class MotorParkourTaskData
{

    constructor(e)
    {

        this.Lo = void 0;
        this.RewardList = [];
        this.jGi = 0;
        this.Status = 1;
        var t = ConfigManager_1.ConfigManager.MotorParkourConfig.GetMotorParkourTaskById(e);
        t ? (this.Lo = t; this.RewardList = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t.DropId)) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 71, "摩托跑酷任务不存在", ["id", e])
    }
    get IsRunning()
    {

        return 1 === this.Status
    }
    get IsFinished()
    {

        return 0 === this.Status
    }
    get IsReceived()
    {

        return 2 === this.Status
    }
    set LevelId(e)
    {

        this.jGi = e
    }
    get LevelId()
    {

        return this.jGi
    }
    get RecordId()
    {

        return this.Lo.RecordId
    }
    get Desc()
    {

        return this.Lo.Desc
    }
}
exports.MotorParkourTaskData = MotorParkourTaskData;
//# sourceMappingURL=MotorParkourTaskData.js.map
