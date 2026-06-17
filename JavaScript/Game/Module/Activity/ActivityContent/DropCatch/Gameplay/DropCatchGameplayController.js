"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayController = void 0;
const Info_1 = require("../../../../../../Core/Common/Info"),
    Json_1 = require("../../../../../../Core/Common/Json"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../../../../Ui/Base/UiControllerBase"),
    DropCatchGameplayProxy_1 = require("./DropCatchGameplayProxy");
class DropCatchGameplayController extends UiControllerBase_1.UiControllerBase {
        static set EnableDebug(e) {
            this.GEr = e
        }
        static get EnableDebug() {
            return !Info_1.Info.IsBuildShipping && this.GEr
        }
        static StartGameplay(e) {
            this.UWg || (this.UWg = new DropCatchGameplayProxy_1.DropCatchGameplayProxy), this.UWg.StartGameplay(e)
        }
        static GetCurrentGameplayId() {
            return this.UWg?.GetGameplayViewModel()
                ?.GetCurGameplayId() ?? 0
        }
        static SettleGameplay(e, t) {
            var r = new Protocol_1.Aki.Protocol.etC;
            r.otC = e.GameplayId, r.SMs = MathUtils_1.MathUtils.Clamp(e.Score, 0, MathUtils_1.MathUtils.Int32Max),
                Net_1.Net.Call(17429, r, e => {
                    e && (e.fMs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.fMs, 17429), t())
                })
        }
        static EndGameplay() {
            this.UWg?.EndGameplay(), this.UWg = void 0
        }
        static Clear() {
            return this.EndGameplay(), super.Clear()
        }
        static ExecuteCommand(e) {
            e = Json_1.Json.Parse(e);
            e && this.UWg?.GetGameplayLogic()
                ?.GetGameplayCommandMgr()
                .ExecuteCommand(e.CommandName, e.Params)
        }
        static async RequestHistoryScore() {
            var e = new Protocol_1.Aki.Protocol.dCC,
                e = await Net_1.Net.CallAsync(25463, e);
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18421);
                else
                    for (const t of e.OUs) ModelManager_1.ModelManager.DropCatchModel?.AddGameplayScoreRecord(t.otC,
                        t.SMs)
        }
    }(exports.DropCatchGameplayController = DropCatchGameplayController)
    .GEr = !1, DropCatchGameplayController.UWg = void 0;
//# sourceMappingURL=DropCatchGameplayController.js.map
