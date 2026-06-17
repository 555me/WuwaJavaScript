"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../../Core/Net/Net"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiManager_1 = require("../../../../Ui/UiManager");
class TetrisController extends ControllerBase_1.ControllerBase {
        static OpenActivityTetris(e) {
            UiManager_1.UiManager.OpenView("TetrisPlayView", e)
        }
        static async OpenEndlessTetris(e) {
            await UiManager_1.UiManager.OpenViewAsync("TetrisLoadingView", e)
        }
        static GetEntityId() {
            return this.E0
        }
        static SetEntityId(e) {
            this.E0 = e
        }
        static GetHighestScore() {
            return this.WbC
        }
        static SetHighestScore(e) {
            this.WbC = e
        }
        static SendCompleteRequest(e, t) {
            Net_1.Net.Call(18376, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21250), t) && t()
            })
        }
    }(exports.TetrisController = TetrisController)
    .E0 = 0, TetrisController.WbC = 0;
//# sourceMappingURL=TetrisController.js.map
