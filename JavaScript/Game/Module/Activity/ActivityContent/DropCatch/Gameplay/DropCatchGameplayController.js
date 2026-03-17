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
        this.W$g || (this.W$g = new DropCatchGameplayProxy_1.DropCatchGameplayProxy), this.W$g.StartGameplay(e)
    }
    static GetCurrentGameplayId() {
        return this.W$g?.GetGameplayViewModel()?.GetCurGameplayId() ?? 0
    }
    static SettleGameplay(e, t) {
        var r = new Protocol_1.Aki.Protocol.Ozg;
        r.Vzg = e.GameplayId, r.SMs = MathUtils_1.MathUtils.Clamp(e.Score, 0, MathUtils_1.MathUtils.Int32Max), Net_1.Net.Call(20470, r, e => {
            e && (e.fMs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.fMs, 20470), t())
        })
    }
    static EndGameplay() {
        this.W$g?.EndGameplay(), this.W$g = void 0
    }
    static Clear() {
        return this.EndGameplay(), super.Clear()
    }
    static ExecuteCommand(e) {
        e = Json_1.Json.Parse(e);
        if (e)
            for (const t of e) this.W$g?.GetGameplayLogic()?.GetGameplayCommandMgr().ExecuteCommand(t.CommandName, t.Params)
    }
    static async RequestHistoryScore() {
        var e = new Protocol_1.Aki.Protocol.acC,
            e = await Net_1.Net.CallAsync(20091, e);
        if (e)
            if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18576);
            else
                for (const t of e.OUs) ModelManager_1.ModelManager.DropCatchModel?.AddGameplayScoreRecord(t.Vzg, t.SMs)
    }
}(exports.DropCatchGameplayController = DropCatchGameplayController).GEr = !1, DropCatchGameplayController.W$g = void 0;
//# sourceMappingURL=DropCatchGameplayController.js.map