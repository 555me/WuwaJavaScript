"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsBlackHoleTransmitCommand = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ChessController_1 = require("../../Activity/ActivityContent/ChessGameplay/ChessController"),
    RacingBetsDefine_1 = require("../RacingBetsDefine"),
    RacingBetsCommandBase_1 = require("./RacingBetsCommandBase");
class RacingBetsBlackHoleTransmitCommand extends RacingBetsCommandBase_1.RacingBetsCommandBase {
    constructor() {
        super(...arguments), this.CommandType = 16, this.PDC = void 0
    }
    Init(e) {
        this.PDC = e
    }
    async OnExecute() {
        var e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()
            ?.Id;
        if (e) {
            var a = ConfigManager_1.ConfigManager.RacingBetsConfig?.GetPointTotal(e),
                o = [],
                t = [],
                n = [];
            for (const c of this.PDC.R5n) {
                var i = c.Kz_,
                    r = ((c.Eps - 1) % a + a) % a + 1;
                const d = ConfigManager_1.ConfigManager.RacingBetsConfig.GetPointIdBySortId(e, r);
                var r = c.vJ_,
                    s = ModelManager_1.ModelManager.ChessModel.GetChessItem(i)
                    ?.GetCurrentPoint()
                    ?.GetId();
                void 0 !== s && t.push(s), n.push(d), o.push({
                    ItemId: i,
                    TargetPointId: d,
                    High: r
                })
            }
            if (0 === n.length) Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "黑洞传送：目标点位列表为空");
            else {
                const d = n[0];
                var m, l, g, _ = ModelManager_1.ModelManager.ChessModel.GetChessboardPoint(d);
                _ ? (g = _.GetHeadItem()) ? (g = g.GetId(), g = ModelManager_1.ModelManager.RacingBetsModel
                        .GetDungeonDangoEntityId(g), (g = (ModelManager_1.ModelManager.CreatureModel?.GetEntity(
                                g))
                            ?.Entity?.GetComponent(1)) ? (l = _.GetPointLocation()
                            .Z, AudioSystem_1.AudioSystem.PostEvent(RacingBetsDefine_1
                                .AUDIO_EVENT_BLACK_HOLE_SINK), await this.gjC(g, l, e => {
                                this.cgp(d, e)
                            }), ChessController_1.ChessController.BatchTeleportItemsToPointSorted(o), (g = _
                                .GetHeadItem()) ? (_ = g.GetId(), g = ModelManager_1.ModelManager
                                .RacingBetsModel.GetDungeonDangoEntityId(_), (_ = (ModelManager_1.ModelManager
                                        .CreatureModel?.GetEntity(g))
                                    ?.Entity?.GetComponent(1)) ? (m = (g = _.ActorLocationProxy)
                                    .Z, l = l + CommonParamById_1.configCommonParamById.GetIntConfig(
                                        "RacingBetsBlankHoleFallHeight"), _.SetActorLocationAndRotation(new UE
                                        .VectorDouble(g.X, g.Y, l), _.ActorRotationProxy.ToUeRotator(),
                                        "BlackHolePlaceAbove", !1), await this.fjC(_, m), g = [...t, ...n],
                                    ModelManager_1.ModelManager.RacingBetsModel?.RefreshPointsDynamicEffects(g)
                                    ) : Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78,
                                    "黑洞传送：无法获取新 HeadItem 的 ActorComponent")) : Log_1.Log.CheckError() && Log_1
                            .Log.Error("RacingBets", 78, "黑洞传送：重排后无法获取新的 HeadItem")) : Log_1.Log.CheckError() &&
                        Log_1.Log.Error("RacingBets", 78, "黑洞传送：无法获取当前 HeadItem 的 ActorComponent")) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("RacingBets", 78, "黑洞传送：目标点位没有团子") : Log_1.Log
                .CheckError() && Log_1.Log.Error("RacingBets", 78, "黑洞传送：目标点位不存在", ["targetPointId", d])
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "无法获取当前赛季ID")
    }
    async gjC(n, e, i) {
        const r = n.ActorLocationProxy.Z;
        const s = e - CommonParamById_1.configCommonParamById.GetIntConfig("RacingBetsBlankHoleSinkDepth"),
            m = new CustomPromise_1.CustomPromise;
        let l = void 0;
        const g = (e, a) => {
                n.SetActorLocationAndRotation(new UE.VectorDouble(e, a, s), n.ActorRotationProxy.ToUeRotator(),
                        "BlackHoleSink", !1), i?.(1), l && TimerSystem_1.GameplayTimerSystem.Remove(l), m
                    .SetResult()
            },
            _ = CommonParamById_1.configCommonParamById.GetIntConfig("RacingBetsBlankHoleSinkTime");
        if (_ <= 0 || r <= s) e = n.ActorLocationProxy, g(e.X, e.Y);
        else {
            let t = 0;
            l = TimerSystem_1.GameplayTimerSystem.Forever(e => {
                var a, o;
                this.IsAborted ? (l && TimerSystem_1.GameplayTimerSystem.Remove(l), m.SetResult()) : (
                    t += e, e = Math.min(1, t / _), a = r + (s - r) * e, o = n.ActorLocationProxy,
                    1 <= e ? g(o.X, o.Y) : (n.SetActorLocationAndRotation(new UE.VectorDouble(o.X, o
                            .Y, a), n.ActorRotationProxy.ToUeRotator(), "BlackHoleSink", !1), i?.(
                        e)))
            }, TimerSystem_1.MIN_TIME)
        }
        await m.Promise
    }
    async fjC(n, i) {
        const r = n.ActorLocationProxy.Z,
            s = new CustomPromise_1.CustomPromise;
        let m = void 0;
        const l = CommonParamById_1.configCommonParamById.GetIntConfig("RacingBetsBlankHoleFallTime"),
            g = (e, a) => {
                n.SetActorLocationAndRotation(new UE.VectorDouble(e, a, i), n.ActorRotationProxy.ToUeRotator(),
                    "BlackHoleFall", !1), m && TimerSystem_1.GameplayTimerSystem.Remove(m), s.SetResult()
            };
        var e;
        if (l <= 0 || r <= i) e = n.ActorLocationProxy, g(e.X, e.Y);
        else {
            const _ = ModelManager_1.ModelManager.DangoGlobalModel?.Config?.BlankHoleFallCurve;
            let t = 0;
            m = TimerSystem_1.GameplayTimerSystem.Forever(e => {
                var a, o;
                this.IsAborted ? (m && TimerSystem_1.GameplayTimerSystem.Remove(m), s.SetResult()) : (
                    t += e, e = Math.min(1, t / l), a = _ ? _.GetFloatValue(e) : e, a = r + (i -
                    r) * a, o = n.ActorLocationProxy, 1 <= e ? g(o.X, o.Y) : n
                    .SetActorLocationAndRotation(new UE.VectorDouble(o.X, o.Y, a), n
                        .ActorRotationProxy.ToUeRotator(), "BlackHoleFall", !1))
            }, TimerSystem_1.MIN_TIME)
        }
        await s.Promise
    }
    cgp(e, a) {
        var e = ModelManager_1.ModelManager.RacingBetsModel?.GetPointEffectByType(e, 0);
        e && (e = e.Handle, e = EffectSystem_1.EffectSystem.GetNiagaraComponent(e)) && e
            .SetNiagaraVariableFloat("Dissolve", a)
    }
    LogInfo() {
        return "RacingBetsBlackHoleTransmitCommand"
    }
}
exports.RacingBetsBlackHoleTransmitCommand = RacingBetsBlackHoleTransmitCommand;
//# sourceMappingURL=RacingBetsBlackHoleTransmitCommand.js.map
