"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsBlackHoleTransmitCommand = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ChessController_1 = require("../../Activity/ActivityContent/ChessGameplay/ChessController"),
    RacingBetsCommandBase_1 = require("./RacingBetsCommandBase"),
    SINK_SPEED = .5,
    FALL_SPEED = .5,
    ABOVE_ORGAN_OFFSET = 800,
    SINK_DEPTH = 200;
class RacingBetsBlackHoleTransmitCommand extends RacingBetsCommandBase_1.RacingBetsCommandBase {
    constructor() {
        super(...arguments), this.CommandType = 16, this.xbC = void 0
    }
    Init(e) {
        this.xbC = e
    }
    async OnExecute() {
        var e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()?.Id;
        if (e) {
            var a = ConfigManager_1.ConfigManager.RacingBetsConfig?.GetPointTotal(e),
                o = [],
                t = [],
                r = [];
            for (const c of this.xbC.R5n) {
                var n = c.Kz_,
                    s = ((c.Eps - 1) % a + a) % a + 1;
                const d = ConfigManager_1.ConfigManager.RacingBetsConfig.GetPointIdBySortId(e, s);
                var s = c.vJ_,
                    i = ModelManager_1.ModelManager.ChessModel.GetChessItem(n)?.GetCurrentPoint()?.GetId();
                void 0 !== i && t.push(i), r.push(d), o.push({
                    ItemId: n,
                    TargetPointId: d,
                    High: s
                })
            }
            if (0 === r.length) Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "黑洞传送：目标点位列表为空");
            else {
                const d = r[0];
                var _, m, g, l = ModelManager_1.ModelManager.ChessModel.GetChessboardPoint(d);
                l ? (g = l.GetHeadItem()) ? (g = g.GetId(), g = ModelManager_1.ModelManager.RacingBetsModel.GetDungeonDangoEntityId(g), (g = (ModelManager_1.ModelManager.CreatureModel?.GetEntity(g))?.Entity?.GetComponent(1)) ? (m = l.GetPointLocation().Z, await this.U8C(g, m), ChessController_1.ChessController.BatchTeleportItemsToPointSorted(o), (g = l.GetHeadItem()) ? (l = g.GetId(), g = ModelManager_1.ModelManager.RacingBetsModel.GetDungeonDangoEntityId(l), (l = (ModelManager_1.ModelManager.CreatureModel?.GetEntity(g))?.Entity?.GetComponent(1)) ? (_ = (g = l.ActorLocationProxy).Z, m = m + ABOVE_ORGAN_OFFSET, l.SetActorLocationAndRotation(new UE.VectorDouble(g.X, g.Y, m), l.ActorRotationProxy.ToUeRotator(), "BlackHolePlaceAbove", !1), await this.D8C(l, _), g = [...t, ...r], ModelManager_1.ModelManager.RacingBetsModel?.RefreshPointsDynamicEffects(g)) : Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "黑洞传送：无法获取新 HeadItem 的 ActorComponent")) : Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "黑洞传送：重排后无法获取新的 HeadItem")) : Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "黑洞传送：无法获取当前 HeadItem 的 ActorComponent")) : Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "黑洞传送：目标点位没有团子") : Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "黑洞传送：目标点位不存在", ["targetPointId", d])
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RacingBets", 78, "无法获取当前赛季ID")
    }
    async U8C(o, e) {
        const t = e - SINK_DEPTH,
            r = new CustomPromise_1.CustomPromise;
        let n = void 0;
        n = TimerSystem_1.GameplayTimerSystem.Forever(e => {
            var a;
            this.IsAborted ? (n && TimerSystem_1.GameplayTimerSystem.Remove(n), r.SetResult()) : (e = (a = o.ActorLocationProxy).Z - SINK_SPEED * e) <= t ? (o.SetActorLocationAndRotation(new UE.VectorDouble(a.X, a.Y, t), o.ActorRotationProxy.ToUeRotator(), "BlackHoleSink", !1), n && TimerSystem_1.GameplayTimerSystem.Remove(n), r.SetResult()) : o.SetActorLocationAndRotation(new UE.VectorDouble(a.X, a.Y, e), o.ActorRotationProxy.ToUeRotator(), "BlackHoleSink", !1)
        }, TimerSystem_1.MIN_TIME), await r.Promise
    }
    async D8C(o, t) {
        const r = new CustomPromise_1.CustomPromise;
        let n = void 0;
        n = TimerSystem_1.GameplayTimerSystem.Forever(e => {
            var a;
            this.IsAborted ? (n && TimerSystem_1.GameplayTimerSystem.Remove(n), r.SetResult()) : (e = (a = o.ActorLocationProxy).Z - FALL_SPEED * e) <= t ? (o.SetActorLocationAndRotation(new UE.VectorDouble(a.X, a.Y, t), o.ActorRotationProxy.ToUeRotator(), "BlackHoleFall", !1), n && TimerSystem_1.GameplayTimerSystem.Remove(n), r.SetResult()) : o.SetActorLocationAndRotation(new UE.VectorDouble(a.X, a.Y, e), o.ActorRotationProxy.ToUeRotator(), "BlackHoleFall", !1)
        }, TimerSystem_1.MIN_TIME), await r.Promise
    }
    LogInfo() {
        return "RacingBetsBlackHoleTransmitCommand"
    }
}
exports.RacingBetsBlackHoleTransmitCommand = RacingBetsBlackHoleTransmitCommand;
//# sourceMappingURL=RacingBetsBlackHoleTransmitCommand.js.map