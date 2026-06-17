"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GreatSwordController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    BlackSwordChallengeById_1 = require("../../../Core/Define/ConfigQuery/BlackSwordChallengeById"),
    BlackSwordGameplayById_1 = require("../../../Core/Define/ConfigQuery/BlackSwordGameplayById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager");
class GreatSwordController extends UiControllerBase_1.UiControllerBase {
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLevelPlayCompleteNumberChange, this.fJc)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLevelPlayCompleteNumberChange, this.fJc)
        }
        static OnRegisterNetEvent() {}
        static OnUnRegisterNetEvent() {}
        static RequestGreatSwordInfoAndOpenView(a, n) {
            var e;
            !a || a <= 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 88, "未能加载大剑挑战数据，UI 不显示", [
                "ChallengeId", a
            ]) : ((e = new Protocol_1.Aki.Protocol.N$c)
                .e8n = a, Net_1.Net.Call(27288, Protocol_1.Aki.Protocol.N$c.create(e), e => {
                    if (e)
                        if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27288);
                        else {
                            var r = [];
                            for (const l of e.rXu) {
                                var o = BlackSwordGameplayById_1.configBlackSwordGameplayById.GetConfig(l
                                    ._ps);
                                o && r.push({
                                    Config: o,
                                    Unlocked: l.iXu,
                                    Completed: 0 < l.Bb_
                                })
                            }
                            e = {
                                BoardId: a,
                                SubChallenges: r
                            };
                            (ModelManager_1.ModelManager.MapModel?.CurrentWorldMapConfigId ?? 0) === (
                                BlackSwordChallengeById_1.configBlackSwordChallengeById.GetConfig(a)
                                ?.RelativeDungeonId ?? 0) && (ModelManager_1.ModelManager
                                .GreatSwordChallengeModel?.InitChallenge(e), UiManager_1.UiManager.OpenView(
                                    "GreatSwordLevelSelectView"), ModelManager_1.ModelManager
                                .GreatSwordChallengeModel.SetActionIncId(n))
                        }
                }))
        }
        static async RequestGreatSwordChallengeMarkItemPanelInfo(a) {
            return !a || a <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 88,
                    "[WMQ] RequestGreatSwordChallengeMarkItemPanelInfo called with challengeId", ["challengeId",
                        a
                    ]), Promise.resolve(void 0)) : Net_1.Net.CallAsync(15056, ((e = new Protocol_1.Aki.Protocol.S7d)
                    .e8n = a, e))
                .then(e => {
                    if (e) {
                        if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) return void ControllerHolder_1
                            .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27288);
                        var r = [];
                        for (const l of e.rXu) {
                            var o = BlackSwordGameplayById_1.configBlackSwordGameplayById.GetConfig(l._ps);
                            o && r.push({
                                Config: o,
                                Unlocked: l.iXu,
                                Completed: 0 < l.Bb_
                            })
                        }
                        e = {
                            BoardId: a,
                            SubChallenges: r
                        };
                        return ModelManager_1.ModelManager.GreatSwordChallengeModel?.InitChallenge(e), e
                    }
                });
            var e
        }
    }(exports.GreatSwordController = GreatSwordController)
    .RequestGreatSwordLevelSelected = (r, o) => {
        var e = new Protocol_1.Aki.Protocol.eXu;
        e.r6n = r, e._ps = o, Net_1.Net.Call(27187, Protocol_1.Aki.Protocol.eXu.create(e), e => {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager
                .GreatSwordChallengeModel.SetIsStartChallenge(!0), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.GreatSwordLevelSelectedComplete, r, o)) : (ModelManager_1
                .ModelManager.GreatSwordChallengeModel.SetIsStartChallenge(!1), ControllerHolder_1
                .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27187)))
        })
    }, GreatSwordController.fJc = (r, e, o) => {
        var l, a = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(r);
        a && "BlackSwordChallenge" === a.LevelPlayType && (a = 0 !== e, e = 0 < o, BlackSwordGameplayById_1
            .configBlackSwordGameplayById.GetConfig(r)) && (o = ModelManager_1.ModelManager.GreatSwordChallengeModel
            .GetChallenge()) && -1 !== (l = o.SubChallenges.findIndex(e => e.Config.Id === r)) && (ModelManager_1
            .ModelManager.GreatSwordChallengeModel.SetSubChallengeState(l, a, e), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.GreatSwordLevelRefreshUI, o.SubChallenges))
    };
//# sourceMappingURL=GreatSwordController.js.map
