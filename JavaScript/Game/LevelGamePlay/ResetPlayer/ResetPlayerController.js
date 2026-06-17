"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ResetPlayerController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager");
class ResetPlayerController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return Net_1.Net.Register(18099, ResetPlayerController.bag), !0
    }
    static OnLeaveLevel() {
        return this.agf(), !0
    }
    static OnChangeMode() {
        return this.agf(), !0
    }
    static OnClear() {
        return Net_1.Net.UnRegister(18099), !0
    }
    static Rag(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "玩家重置请求中断");
        var r = new Protocol_1.Aki.Protocol.Psg;
        r.Dsg = !1, r.W5n = e.PlayerId, r.w5n = e.IncId, r.c5n = e.Index, Net_1.Net.Call(18190, r, () => {})
    }
    static Lag(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "玩家重置开始请求传送");
        var r = new Protocol_1.Aki.Protocol.Psg;
        r.Dsg = !0, r.W5n = e.PlayerId, r.w5n = e.IncId, r.c5n = e.Index, Net_1.Net.Call(18190, r, e => {
            e && e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? ModelManager_1.ModelManager.TeleportModel
                .IsTeleport ? (ModelManager_1.ModelManager.GameModeModel.LoadingPhase < 4 ?
                    EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportOpenLoadingEnd, this
                        .Oul) : this.sgf(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                        .TeleportComplete, this.Ilt)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "LevelPlay", 48, "玩家重置未在传送中"), this.agf()) : (Log_1.Log.CheckError() && Log_1.Log
                    .Error("LevelPlay", 48, "玩家重置请求传送失败"), this.agf())
        })
    }
    static agf() {
        var e, r = ModelManager_1.ModelManager.ResetPlayerModel;
        r.IsReseting && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "玩家重置结束执行"), r
            .IsReseting = !1, ControllerHolder_1.ControllerHolder.InputDistributeController
            .RefreshInputTag(), this.sgf(), ModelManager_1.ModelManager.DeadReviveModel.SkipFallInjure = !1,
            (e = r.DisableMoveEntityHandle)
            ?.Valid && (e.Entity?.GetComponent(127))
            ?.EnableByKey(8), r.DisableMoveEntityHandle = void 0)
    }
    static sgf() {
        var e = ModelManager_1.ModelManager.ResetPlayerModel;
        if (!(e.CueHandleSet.size <= 0)) {
            var r = this.CRa();
            if (r)
                for (const t of e.CueHandleSet) r.RemoveCueByHandle(t);
            else e.CueHandleSet.clear()
        }
    }
    static CRa() {
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        return ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)
            ?.GetComponent(243)
    }
}
exports.ResetPlayerController = ResetPlayerController, (_a = ResetPlayerController)
    .bag = e => {
        const r = {
            PlayerId: e.W5n,
            IncId: e.w5n,
            Index: e.c5n
        };
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(221);
        if (ModelManager_1.ModelManager.SceneTeamModel.IsAllDid() || t?.HasTag(191377386)) Log_1.Log.CheckWarn() &&
            Log_1.Log.Warn("LevelPlay", 48, "玩家重置时正在溺水或已死亡，不执行"), _a.Rag(r);
        else {
            var o = ModelManager_1.ModelManager.ResetPlayerModel;
            if (o.IsReseting) Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 48, "玩家重置中，不可重复执行"), _a.Rag(r);
            else {
                const _ = _a.CRa();
                if (_) {
                    t = JSON.parse(e.C6n);
                    if (t) {
                        e = t.Presentation;
                        if (e.Type !== IAction_1.EResetPresentationType.Failure) _a.Rag(r);
                        else {
                            var t = e.GamePlayCues,
                                a = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "玩家重置开始执行"), o
                                    .IsReseting = !0, ControllerHolder_1.ControllerHolder.InputDistributeController
                                    .RefreshInputTag(), ModelManager_1.ModelManager.DeadReviveModel.SkipFallInjure = !0,
                                    ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity),
                                l = a?.Entity?.GetComponent(127);
                            if (l && (l.DisableByKey(8), o.DisableMoveEntityHandle = a), t) {
                                const _ = _a.CRa();
                                if (_) {
                                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "玩家重置添加GameplayCue");
                                    for (const n of t) o.CueHandleSet.add(_.AddCue(n))
                                }
                            }
                            TimerSystem_1.GameplayTimerSystem.Delay(() => {
                                _a.Lag(r)
                            }, e.Duration * MathUtils_1.MathUtils.SecondToMillisecond)
                        }
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "执行重置时，参数错误"), _a.Rag(r)
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "执行重置时，玩家实体不存在"), _a.Rag(r)
            }
        }
    }, ResetPlayerController.Oul = () => {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportOpenLoadingEnd, _a.Oul), _a.sgf()
    }, ResetPlayerController.Ilt = () => {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportComplete, _a.Ilt), _a.agf()
    };
//# sourceMappingURL=ResetPlayerController.js.map
