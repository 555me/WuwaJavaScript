"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.bossPilingTaskStateToRewardText = exports.bossPilingTaskStateToRewardStateResolver = exports
    .BossPilingScoreTexMap = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
exports.BossPilingScoreTexMap = new Map([
    [1, "SP_BossPilingBossSelectScoreB"],
    [2, "SP_BossPilingBossSelectScoreA"],
    [3, "SP_BossPilingBossSelectScoreS"],
    [4, "SP_BossPilingBossSelectScoreSS"]
]), exports.bossPilingTaskStateToRewardStateResolver = {
    [Protocol_1.Aki.Protocol.f4m.Proto_InfrTaskRunning]: 0,
    [Protocol_1.Aki.Protocol.f4m.Proto_InfrTaskFinish]: 1,
    [Protocol_1.Aki.Protocol.f4m.Proto_InfrTaskTaken]: 2
}, exports.bossPilingTaskStateToRewardText = {
    [Protocol_1.Aki.Protocol.f4m.Proto_InfrTaskRunning]: "BossPilingActivity_Reward13",
    [Protocol_1.Aki.Protocol.f4m.Proto_InfrTaskFinish]: "BossPilingActivity_Reward12",
    [Protocol_1.Aki.Protocol.f4m.Proto_InfrTaskTaken]: "BossPilingActivity_Reward12"
};
//# sourceMappingURL=BossPilingDefine.js.map
