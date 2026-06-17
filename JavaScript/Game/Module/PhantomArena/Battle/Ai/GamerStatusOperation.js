"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GamerStatusOperation = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    NpcAiOperation_1 = require("./NpcAiOperation");
class GamerStatusOperation extends NpcAiOperation_1.NpcAiOperation {
    constructor(e) {
        super(), this.Info = e
    }
    ExecuteAiOperation(e) {
        this.Info.Fg1 === Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterNpc ? ModelManager_1.ModelManager
            .PhantomArenaBattleModel.OpponentData.RefreshBattleStatus(this.Info.Vg1) : this.Info.Fg1 ===
            Protocol_1.Aki.Protocol.pBm.Proto_GamerFighterPlayer && ModelManager_1.ModelManager
            .PhantomArenaBattleModel.OwnData.RefreshBattleStatus(this.Info.Vg1)
    }
}
exports.GamerStatusOperation = GamerStatusOperation;
//# sourceMappingURL=GamerStatusOperation.js.map
