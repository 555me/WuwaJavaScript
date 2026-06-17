"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventClientUnlockAchievement = void 0;
const Log_1 = require("../../Core/Common/Log"),
    Protocol_1 = require("../../Core/Define/Net/Protocol"),
    Net_1 = require("../../Core/Net/Net"),
    ModelManager_1 = require("../Manager/ModelManager"),
    LevelGeneralBase_1 = require("./LevelGeneralBase");
class LevelEventClientUnlockAchievement extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, n) {
        var o;
        ModelManager_1.ModelManager.PlayerInfoModel.GetId() === ModelManager_1.ModelManager.CreatureModel
            .GetWorldOwner() ? (e = e) ? (o = ModelManager_1.ModelManager.AchievementModel.GetAchievementData(e
                .Id)) ? 0 !== o.GetFinishState() ? Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 31,
                "[LevelEventClientUnlockAchievement] 成就已解锁") : ((o = Protocol_1.Aki.Protocol.l$n.create())
                .s5n = e.Id, Net_1.Net.Call(18476, o, () => {})) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "LevelEvent", 31, "[LevelEventClientUnlockAchievement] 成就数据不存在") : Log_1.Log.CheckError() &&
            Log_1.Log.Error("LevelEvent", 31, "[LevelEventClientUnlockAchievement] 参数不合法") : Log_1.Log
            .CheckInfo() && Log_1.Log.Info("LevelEvent", 31, "[LevelEventClientUnlockAchievement] 副机不跑")
    }
}
exports.LevelEventClientUnlockAchievement = LevelEventClientUnlockAchievement;
//# sourceMappingURL=LevelEventClientUnlockAchievement.js.map
