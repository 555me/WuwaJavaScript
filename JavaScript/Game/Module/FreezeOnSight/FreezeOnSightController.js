"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FreezeOnSightController = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    GlobalConfigFromCsvByName_1 = require("../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FREEZE_ON_SIGHT_MONSTER_TEMPLATE_ID = 94785e4,
    SCENE_EFFECT_BUFF_ID = 640031030,
    START_HEART_BEAT_AUDIO_EVENT = "play_gp_woodman_heartbeat_loop",
    STOP_HEART_BEAT_AUDIO_EVENT = "stop_gp_woodman_heartbeat_loop",
    HERAT_BEAT_DISTANCE_RTPC_EVENT = "woodman_heartbeat",
    HERAT_BEAT_BLOCK_RTPC_EVENT = "woodman_block",
    HERAT_BEAT_AZIMUTH_RTPC_EVENT = "woodman_azimuth",
    MAX_DISTANCE_RTPC_VALUE = 1500,
    MAX_DISTANCE_ADD_BUFF = 500;
class FreezeOnSightController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            var e = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig(
                    "FreezeOnSight.SearchRange")
                ?.Value,
                e = (e && (this.W9r = Number(e)), GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName
                    .GetConfig("FreezeOnSight.AddBuffDist")
                    ?.Value);
            return e && (this.NHp = Number(e)), this.PauseTick(), !0
        }
        static OnTick(e) {
            if (this.W9r) {
                ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(this.W9r, 64, this.l_p);
                let e = MathUtils_1.MathUtils.MaxFloat,
                    t = !1,
                    _ = 0;
                var r = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
                if (r) {
                    var o = r.GetComponent(3);
                    if (o) {
                        var i = Vector_1.Vector.Create(o.ActorLocationProxy);
                        for (const s of this.l_p) {
                            var E, a = s.Entity;
                            a && (E = a.GetComponent(0)) && E.GetTemplateId() ===
                                FREEZE_ON_SIGHT_MONSTER_TEMPLATE_ID && a.GetComponent(221)
                                ?.HasTag(1996802261) && (E = a.GetComponent(3)) && (a = Vector_1.Vector.Create(E
                                    .ActorLocationProxy), (a = Vector_1.Vector.Distance(i, a)) < e) && (e = a, (t =
                                    this.IsBlock(E, o)) || (_ = this.ELp(o, E)))
                        }
                        var r = this.FQd(e),
                            n = this.FQd(this.cka);
                        r === n && !r || this.__p(r, n, t, e, _), this.cka = e
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 31, "[FreezeOnSightController] 玩家不存在")
                } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 31, "[FreezeOnSightController] 玩家不存在")
            }
        }
        static FQd(e) {
            return e !== MathUtils_1.MathUtils.MaxFloat
        }
        static __p(e, t, _, r, o) {
            var i, E = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
            E && (E = E.GetComponent(226), i = this.NHp ?? MAX_DISTANCE_ADD_BUFF, e && r < i ? E?.HasBuff(
                SCENE_EFFECT_BUFF_ID) || (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 31,
                "[FreezeOnSightController] 发现目标"), E?.AddBuff(SCENE_EFFECT_BUFF_ID, {
                InstigatorId: E.CreatureDataId,
                Reason: "ActorAssistant.ControlBindingEntity"
            })) : E?.HasBuff(SCENE_EFFECT_BUFF_ID) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 31,
                "[FreezeOnSightController] 失去目标"), E?.RemoveBuff(SCENE_EFFECT_BUFF_ID, -1,
                "ActorAssistant.ControlBindingEntity"))), e ? (AudioSystem_1.AudioSystem.SetRtpcValue(
                    HERAT_BEAT_DISTANCE_RTPC_EVENT, Math.min(r, MAX_DISTANCE_RTPC_VALUE)), AudioSystem_1
                .AudioSystem.SetRtpcValue(HERAT_BEAT_BLOCK_RTPC_EVENT, _ ? 1 : 0), AudioSystem_1.AudioSystem
                .SetRtpcValue(HERAT_BEAT_AZIMUTH_RTPC_EVENT, o)) : (AudioSystem_1.AudioSystem.SetRtpcValue(
                    HERAT_BEAT_DISTANCE_RTPC_EVENT, MAX_DISTANCE_RTPC_VALUE), AudioSystem_1.AudioSystem
                .SetRtpcValue(HERAT_BEAT_BLOCK_RTPC_EVENT, 0), AudioSystem_1.AudioSystem.SetRtpcValue(
                    HERAT_BEAT_AZIMUTH_RTPC_EVENT, 0)), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "SceneGameplay", 31, "[FreezeOnSightController] 木头人玩法音频事件处理:", ["hasTarget", e], ["isBlock", _],
                ["distance", r], ["viewAngleDeg", o])
        }
        static ELp(e, t) {
            var _ = Vector_1.Vector.Create(e.ActorLocationProxy),
                t = (Vector_1.Vector.Create(t.ActorLocationProxy)
                    .Subtraction(_, this.ILp), this.ILp.Z = 0, this.ILp.Size());
            if (t < MathUtils_1.MathUtils.KindaSmallNumber) return 0;
            this.ILp.Normalize();
            _ = MathUtils_1.MathUtils.GetAngleByVector2D(this.ILp), t = e.ActorRotationProxy.Yaw;
            return MathUtils_1.MathUtils.WrapAngle(_ - t)
        }
        static OpenFreezeOnSightGameplay() {
            this.ResumeTick(), AudioSystem_1.AudioSystem.PostEvent(START_HEART_BEAT_AUDIO_EVENT), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("World", 31, "开启木头人玩法")
        }
        static CloseFreezeOnSightGameplay() {
            this.PauseTick(), AudioSystem_1.AudioSystem.PostEvent(STOP_HEART_BEAT_AUDIO_EVENT), Log_1.Log
            .CheckInfo() && Log_1.Log.Info("World", 31, "关闭木头人玩法")
        }
        static IsBlock(e, t) {
            var _ = Vector_1.Vector.Create(e.ActorLocationProxy),
                r = e.HalfHeight,
                r = (_.Z += r, Vector_1.Vector.Create(t.ActorLocationProxy)),
                o = t.HalfHeight,
                o = (r.Z += o, this.Ljo()),
                e = (o.ActorsToIgnore.Empty(), o.ActorsToIgnore.Add(e.Owner), o.ActorsToIgnore.Add(t.Owner),
                    TraceElementCommon_1.TraceElementCommon.SetStartLocation(o, r), TraceElementCommon_1
                    .TraceElementCommon.SetEndLocation(o, _), TraceElementCommon_1.TraceElementCommon.LineTrace(o,
                        "FreezeOnSightController.IsBlock"));
            return e
        }
        static Ljo() {
            return this.mWi?.IsValid() || (this.mWi = new UE.TraceLineElement, this.mWi.bTraceComplex = !0, this.mWi
                .bIgnoreSelf = !0, this.mWi.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Visible),
                this.mWi.WorldContextObject = GlobalData_1.GlobalData.World), this.mWi
        }
    }(exports.FreezeOnSightController = FreezeOnSightController)
    .W9r = void 0, FreezeOnSightController.NHp = void 0, FreezeOnSightController.l_p = [], FreezeOnSightController.cka =
    MathUtils_1.MathUtils.MaxFloat, FreezeOnSightController.TickInterval = -1, FreezeOnSightController.mWi = void 0,
    FreezeOnSightController.ILp = Vector_1.Vector.Create();
//# sourceMappingURL=FreezeOnSightController.js.map
