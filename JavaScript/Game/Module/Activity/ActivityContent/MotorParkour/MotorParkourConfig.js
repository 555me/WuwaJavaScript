"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorParkourConfig = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
MotorParkourByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/MotorParkourByActivityId");
MotorParkourById_1 = require("../../../../../Core/Define/ConfigQuery/MotorParkourById");
MotorParkourByInstId_1 = require("../../../../../Core/Define/ConfigQuery/MotorParkourByInstId");
MotorParkourNPCById_1 = require("../../../../../Core/Define/ConfigQuery/MotorParkourNPCById");
MotorParkourRankById_1 = require("../../../../../Core/Define/ConfigQuery/MotorParkourRankById");
MotorParkourRecordById_1 = require("../../../../../Core/Define/ConfigQuery/MotorParkourRecordById");
MotorParkourRewardById_1 = require("../../../../../Core/Define/ConfigQuery/MotorParkourRewardById");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class MotorParkourConfig extends ConfigBase_1.ConfigBase
{

    GetMotorParkourLevelByActivityId(r)
    {

        return MotorParkourByActivityId_1.configMotorParkourByActivityId.GetConfigList(r) ?? []
    }
    GetMotorParkourLevelById(r)
    {

        return MotorParkourById_1.configMotorParkourById.GetConfig(r)
    }
    GetMotorParkourLevelByInstId(r)
    {

        return MotorParkourByInstId_1.configMotorParkourByInstId.GetConfig(r)
    }
    GetMotorParkourTaskById(r)
    {

        return MotorParkourRewardById_1.configMotorParkourRewardById.GetConfig(r)
    }
    GetMotorParkourRecordById(r)
    {

        var o = MotorParkourRecordById_1.configMotorParkourRecordById.GetConfig(r);
        if (o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 71, "摩托跑酷记录配置不存在", ["id", r])
    }
    GetMotorParkourNpcById(r)
    {

        var o = MotorParkourNPCById_1.configMotorParkourNPCById.GetConfig(r);
        if (o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 71, "摩托跑酷npc配置不存在", ["id", r])
    }
    GetMotorParkourRankById(r)
    {

        var o = MotorParkourRankById_1.configMotorParkourRankById.GetConfig(r);
        if (o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 71, "摩托跑酷排名配置不存在", ["id", r])
    }
}
exports.MotorParkourConfig = MotorParkourConfig;
//# sourceMappingURL=MotorParkourConfig.js.map
