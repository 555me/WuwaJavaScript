"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AnniversarySubActivityDataBase = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
class AnniversarySubActivityDataBase
{

    constructor(e)
    {

        this.Id = 0;
        this.ActivityId = 0;
        this.UnlockTime = 0;
        this.Id = e;
        e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetAnniversaryEntranceById(e);
        e && (this.ActivityId = e.ActivityId)
    }
    GetSubId()
    {

        return this.Id
    }
    GetActivityId()
    {

        return this.ActivityId
    }
    GetActivityData()
    {

        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId)
    }
    SetUnlockTime(e)
    {

        this.UnlockTime = e
    }
    get GetUnlockTime()
    {

        return this.UnlockTime
    }
    GetCurrentState()
    {

        var e = this.GetActivityData();
        return e ? e.CheckIfClose() ? 3 : e.FinishShowState ? 2 : 1 : TimeUtil_1.TimeUtil.GetServerTime() > this.UnlockTime ? 3 : 0
    }
    FirstClickOpenView()
    {

        ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(this.ActivityId)
    }
    NeedPlayUnlockSequence()
    {

        return !!ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId) && !ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_AnniversaryActivityFirstClick)?.Has(this.ActivityId)
    }
}
exports.AnniversarySubActivityDataBase = AnniversarySubActivityDataBase;
//# sourceMappingURL=AnniversarySubActivityDataBase.js.map
