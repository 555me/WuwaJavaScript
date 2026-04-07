"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoMoveCommand = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ChessController_1 = require("../../Activity/ActivityContent/ChessGameplay/ChessController"),
    RacingBetsCommandBase_1 = require("./RacingBetsCommandBase");
class RacingBetsDangoMoveCommand extends RacingBetsCommandBase_1.RacingBetsCommandBase {
    constructor() {
        super(...arguments), this.CommandType = 3, this.dkc = void 0
    }
    Init(e) {
        this.dkc = e
    }
    async OnExecute() {
        var e, o, a = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()?.Id;
        a ? (e = ConfigManager_1.ConfigManager.RacingBetsConfig?.GetPointTotal(a), e = ((this.dkc.SJ_ - 1) % e + e) % e + 1, a = ConfigManager_1.ConfigManager.RacingBetsConfig.GetPointIdBySortId(a, e), e = ModelManager_1.ModelManager.ChessModel.GetChessItem(this.dkc.Kz_)?.GetCurrentPoint()?.GetId(), o = ChessController_1.ChessController.MoveItemToPointAsync(this.dkc.Kz_, a, this.dkc.Nfu === Protocol_1.Aki.Protocol.EbC.Proto_DangoForward), void 0 !== e && ModelManager_1.ModelManager.RacingBetsModel?.RefreshPointDynamicEffect(e), ModelManager_1.ModelManager.RacingBetsModel?.SetActivePointDynamicEffect(a, !1), await o) : Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "无法获取当前赛季ID")
    }
    LogInfo() {
        return "RacingBetsDangoMoveCommand"
    }
}
exports.RacingBetsDangoMoveCommand = RacingBetsDangoMoveCommand;
//# sourceMappingURL=RacingBetsDangoMoveCommand.js.map