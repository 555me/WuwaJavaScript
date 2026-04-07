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
        this.AWg || (this.AWg = new DropCatchGameplayProxy_1.DropCatchGameplayProxy), this.AWg.StartGameplay(e)
    }
    static GetCurrentGameplayId() {
        return this.AWg?.GetGameplayViewModel()?.GetCurGameplayId() ?? 0
    }
    static SettleGameplay(e, t) {
        var r = new Protocol_1.Aki.Protocol.HZg;
        r.KZg = e.GameplayId, r.SMs = MathUtils_1.MathUtils.Clamp(e.Score, 0, MathUtils_1.MathUtils.Int32Max), Net_1.Net.Call(24039, r, e => {
            e && (e.fMs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.fMs, 24039), t())
        })
    }
    static EndGameplay() {
        this.AWg?.EndGameplay(), this.AWg = void 0
    }
    static Clear() {
        return this.EndGameplay(), super.Clear()
    }
    static ExecuteCommand(e) {
        e = Json_1.Json.Parse(e);
        e && this.AWg?.GetGameplayLogic()?.GetGameplayCommandMgr().ExecuteCommand(e.CommandName, e.Params)
    }
    static async RequestHistoryScore() {
        var e = new Protocol_1.Aki.Protocol.HdC,
            e = await Net_1.Net.CallAsync(29895, e);
        if (e)
            if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25780);
            else
                for (const t of e.OUs) ModelManager_1.ModelManager.DropCatchModel?.AddGameplayScoreRecord(t.KZg, t.SMs)
    }
}(exports.DropCatchGameplayController = DropCatchGameplayController).GEr = !1, DropCatchGameplayController.AWg = void 0;
//# sourceMappingURL=DropCatchGameplayController.js.map