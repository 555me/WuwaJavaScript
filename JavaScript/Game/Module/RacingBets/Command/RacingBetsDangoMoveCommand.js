"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoMoveCommand = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ChessController_1 = require("../../Activity/ActivityContent/ChessGameplay/ChessController"),
    RacingBetsCommandBase_1 = require("./RacingBetsCommandBase"),
    DANGO_MOVE_EFFECT_REFRESH_DELAY_MS = 500;
class RacingBetsDangoMoveCommand extends RacingBetsCommandBase_1.RacingBetsCommandBase {
    constructor() {
        super(...arguments), this.CommandType = 3, this.dkc = void 0
    }
    Init(e) {
        this.dkc = e
    }
    async OnExecute() {
        var e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()
            ?.Id;
        if (e) {
            var o = ConfigManager_1.ConfigManager.RacingBetsConfig?.GetPointTotal(e),
                o = ((this.dkc.SJ_ - 1) % o + o) % o + 1;
            const r = ConfigManager_1.ConfigManager.RacingBetsConfig.GetPointIdBySortId(e, o),
                a = ModelManager_1.ModelManager.ChessModel.GetChessItem(this.dkc.Kz_)
                ?.GetCurrentPoint()
                ?.GetId();
            e = ChessController_1.ChessController.MoveItemToPointAsync(this.dkc.Kz_, r, this.dkc.Nfu ===
                Protocol_1.Aki.Protocol.vDC.Proto_DangoForward);
            TimerSystem_1.GameplayTimerSystem.Wait(DANGO_MOVE_EFFECT_REFRESH_DELAY_MS)
                .then(() => {
                    void 0 !== a && ModelManager_1.ModelManager.RacingBetsModel?.RefreshPointDynamicEffect(
                        a), ModelManager_1.ModelManager.RacingBetsModel?.SetActivePointEffect(r, 1, !1)
                }), await e
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "无法获取当前赛季ID")
    }
    LogInfo() {
        return "RacingBetsDangoMoveCommand"
    }
}
exports.RacingBetsDangoMoveCommand = RacingBetsDangoMoveCommand;
//# sourceMappingURL=RacingBetsDangoMoveCommand.js.map
