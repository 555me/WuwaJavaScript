"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventCaptureRequest = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    SceneItemCaptureComponent_1 = require("../../../Game/NewWorld/SceneItem/SceneItemCaptureComponent"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    BattleNetController_1 = require("../../World/Controller/BattleNetController"),
    LevelGameplayActionsDefine_1 = require("../LevelGameplayActionsDefine"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine");
class LevelEventCaptureRequest extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.NLe = "", this.E0 = 0
    }
    ExecuteNew(a, e) {
        if (1 !== e.Type) this.FinishExecute(!1);
        else if (EntitySystem_1.EntitySystem.Get(e.EntityId)
            ?.Valid)
            if (this.E0 = e.EntityId, SceneItemCaptureComponent_1.VISION_CAPTURE_WITH_RANGE) {
                const c = [],
                    C = [],
                    u = [];
                e = SceneItemCaptureComponent_1.SceneItemCaptureUtility.HuluDistanceMin;
                const p = SceneItemCaptureComponent_1.SceneItemCaptureUtility.HuluDistanceMax;
                var t = SceneItemCaptureComponent_1.SceneItemCaptureUtility.HuluAltitude,
                    r = SceneItemCaptureComponent_1.SceneItemCaptureUtility.GetAbsorbRadius();
                const v = Vector_1.Vector.Create(0, 0, 0);
                var o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity;
                if (o?.Valid) {
                    var o = o.GetComponent(3),
                        l = (v.DeepCopy(o.ActorLocationProxy), Vector_1.Vector.Create(v)),
                        i = (l.Z -= o.ScaledHalfHeight, e => {
                            var t = EntitySystem_1.EntitySystem.Get(e);
                            u.includes(e) || (t?.Valid ? (t = t.GetComponent(1)
                                    .ActorLocationProxy, C.push(t), u.push(e), Vector_1.Vector.Distance(
                                        t, v) <= p && c.push(t)) : Log_1.Log.CheckDebug() && Log_1.Log
                                .Debug("Battle", 96, "无效的幻象", ["entityId", e]))
                        }),
                        o = (i(this.E0), ModelManager_1.ModelManager.VisionCaptureModel?.AllVisionEntityIds);
                    if (o)
                        for (const h of o.keys()) i(h);
                    var o = EntitySystem_1.EntitySystem.Get(this.E0)
                        .GetComponent(218)
                        .ActorLocationProxy,
                        s = Vector_1.Vector.Distance(o, l),
                        s = MathUtils_1.MathUtils.Clamp(s, e, p);
                    let n = MathUtils_1.MathUtils.GetNextPointWithDistance(l, o, s);
                    n.Z += t;
                    var e = ModelManager_1.ModelManager.TraceElementModel.GetLineTrace(),
                        l = (e.WorldContextObject = GlobalData_1.GlobalData.World, e.ActorsToIgnore.Empty(),
                            TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, v), TraceElementCommon_1
                            .TraceElementCommon.SetEndLocation(e, n), TraceElementCommon_1.TraceElementCommon
                            .LineTrace(e, "VisionCaptureTest")),
                        _ = (l ? (TraceElementCommon_1.TraceElementCommon.GetHitLocation(e.HitResult, 0, n), o =
                            Vector_1.Vector.Distance(v, n) - SceneItemCaptureComponent_1
                            .SceneItemCaptureUtility.HuluOffsetOnHit, n = MathUtils_1.MathUtils
                            .GetNextPointWithDistance(v, n, o)) : e.ClearCacheData(), []);
                    for (let e = 0; e < u.length; e++) {
                        var m = u[e];
                        Vector_1.Vector.Distance(C[e], n) <= r && _.push(m)
                    }
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "掉落的幻象数量", ["all", u.length], [
                            "inRange", _.length
                        ], ["point", n]), BattleNetController_1.BattleNetController.RequestBatchCaptureEntity(_)
                        .then(t => {
                            if (0 < t.length) {
                                let e = !0;
                                for (const o of t) {
                                    var r = EntitySystem_1.EntitySystem.Get(o);
                                    r?.Valid && (this.kLe(a, o), r = r.GetComponent(160)) && (e ? (e = !1, r
                                        .ExecuteCapture(this.NLe, n)) : r.AfterCapture())
                                }
                                this.FinishExecute(!0)
                            } else this.FinishExecute(!1)
                        })
                } else this.FinishExecute(!1)
            } else BattleNetController_1.BattleNetController.RequestCaptureEntity(this.E0)
                .then(e => {
                    e ? (this.kLe(a, this.E0), this.OLe(this.E0), this.FinishExecute(!0)) : this
                        .FinishExecute(!1)
                });
        else this.FinishExecute(!1)
    }
    kLe(e, t) {
        var r = new LevelGameplayActionsDefine_1.CommonActionInfo,
            e = (r.Params = e.SuccessEvent, new Array);
        e.push(r), ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(e,
            LevelGeneralContextDefine_1.EntityContext.Create(t))
    }
    OLe(e) {
        var e = EntitySystem_1.EntitySystem.Get(e);
        e && (e = e.GetComponent(160)) && e.ExecuteCapture(this.NLe)
    }
    OnReset() {
        this.NLe = void 0, this.E0 = 0
    }
    static CollectInViewport() {
        var e = Global_1.Global.CharacterController;
        if (e) {
            var t = [],
                r = ModelManager_1.ModelManager.VisionCaptureModel?.AllVisionEntityIds;
            if (r) {
                var o, n, a = (0, puerts_1.$ref)(new UE.Vector2D(0, 0));
                for (const l of r.keys()) t.includes(l) || (o = EntitySystem_1.EntitySystem.Get(l))
                    ?.Valid && (n = o.GetComponent(1)
                        .ActorLocation, UE.GameplayStatics.D_ProjectWorldToScreen(e, n, a, !1)) && t.push(o.Id)
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "批量收集视口内的所有声骸 数量", ["", t.length]), this
                .IYp(t)
        }
    }
    static IYp(e) {
        0 !== e.length && BattleNetController_1.BattleNetController.RequestBatchCaptureEntity(e)
            .then(e => {
                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "批量收集掉落的幻象 成功", ["", e.length]),
                    0 < e.length)
                    for (const r of e) {
                        var t = EntitySystem_1.EntitySystem.Get(r);
                        t?.Valid && (t = t.GetComponent(160)) && t.AfterCapture(!0)
                    }
            })
    }
}
exports.LevelEventCaptureRequest = LevelEventCaptureRequest;
//# sourceMappingURL=LevelEventCaptureRequest.js.map
