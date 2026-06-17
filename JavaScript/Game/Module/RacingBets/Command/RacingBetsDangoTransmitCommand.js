"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoTransmitCommand = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ChessController_1 = require("../../Activity/ActivityContent/ChessGameplay/ChessController"),
    RacingBetsCommandBase_1 = require("./RacingBetsCommandBase");
class RacingBetsDangoTransmitCommand extends RacingBetsCommandBase_1.RacingBetsCommandBase {
    constructor() {
        super(...arguments), this.CommandType = 14, this.PDC = void 0
    }
    Init(e) {
        this.PDC = e
    }
    async OnExecute() {
        var e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()
            ?.Id;
        if (e) {
            var a = ConfigManager_1.ConfigManager.RacingBetsConfig?.GetPointTotal(e),
                n = [],
                o = [],
                r = [];
            for (const m of this.PDC.R5n) {
                var s = m.Kz_,
                    t = ((m.Eps - 1) % a + a) % a + 1,
                    t = ConfigManager_1.ConfigManager.RacingBetsConfig.GetPointIdBySortId(e, t),
                    i = m.vJ_,
                    g = ModelManager_1.ModelManager.ChessModel.GetChessItem(s)
                    ?.GetCurrentPoint()
                    ?.GetId();
                void 0 !== g && o.push(g), r.push(t), n.push({
                    ItemId: s,
                    TargetPointId: t,
                    High: i
                })
            }
            ChessController_1.ChessController.BatchTeleportItemsToPointSorted(n), 0 !== this.PDC.w3p &&
                await ChessController_1.ChessController.ChessItemPerformAsync(this.PDC.w3p, 5);
            var C = [...o, ...r];
            ModelManager_1.ModelManager.RacingBetsModel?.RefreshPointsDynamicEffects(C), await Promise.resolve()
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "无法获取当前赛季ID")
    }
    LogInfo() {
        return "RacingBetsDangoTransmitCommand"
    }
}
exports.RacingBetsDangoTransmitCommand = RacingBetsDangoTransmitCommand;
//# sourceMappingURL=RacingBetsDangoTransmitCommand.js.map
