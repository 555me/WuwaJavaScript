"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GravityHookController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../Core/Net/Net"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager");
class GravityHookController {
    static ChangeGravity(e, t, o, r, a) {
        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        e?.Valid && ((e = e.Entity)
            .GetComponent(254)
            ?.Valid ? this.tX0(e, t, o, r, a) : this.iX0(e, t, o, r, a))
    }
    static iX0(e, t, o, r, a) {
        var i, l, _ = e.GetComponent(192);
        _?.Valid && (e = e.GetComponent(59))
            ?.Valid && (e = e.InteractingTarget)
            ?.Valid && (i = Vector_1.Vector.Create(), e.GetGravityDirect(i, !0)) && (l = _.GravityDirect, l =
                MathUtils_1.MathUtils.GetAngleByVectorDot(l, i), l = MathUtils_1.MathUtils.RangeClamp(l, t, o, r,
                a), _.SetGravityDirectByNumber(i.X, i.Y, i.Z, !0, l * MathUtils_1.MathUtils.SecondToMillisecond),
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "重力钩锁 更新重力方向", ["GravityDirect", i], [
                    "SmoothSecond", l
                ]), t = e.Entity.GetComponent(1), (o = new Protocol_1.Aki.Protocol.DIf)
                .F4n = MathUtils_1.MathUtils.NumberToLong(t.CreatureData.GetCreatureDataId()), Net_1.Net.Call(18866,
                    o, e => {
                        e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error(
                            "LevelPlay", 48, "重力钩锁 请求更新重力方向失败")
                    }))
    }
    static tX0(t, o, r, a, i) {
        var l = t.GetComponent(254);
        if (l?.Valid) {
            var _ = t.GetComponent(61);
            if (_?.Valid) {
                _ = _.InteractingTarget;
                if (_?.Valid) {
                    var s = Vector_1.Vector.Create();
                    if (_.GetGravityDirect(s, !1)) {
                        var t = t.GetComponent(253)
                            ?.GravityDirect;
                        let e = -1;
                        t && (t = MathUtils_1.MathUtils.GetAngleByVectorDot(t, s), t = MathUtils_1.MathUtils
                                .RangeClamp(t, o, r, a, i), e = t * MathUtils_1.MathUtils.SecondToMillisecond), l
                            .SetGravityDirectForVehicle(s, !1, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                "LevelPlay", 48, "重力钩锁 载具更新重力方向", ["GravityDirect", s], ["OverrideSmoothTime", e]);
                        o = l.Driver;
                        o && Global_1.Global.BaseCharacter && o.Id === Global_1.Global.BaseCharacter.EntityId && (
                            r = _.Entity.GetComponent(1), (a = new Protocol_1.Aki.Protocol.DIf)
                            .F4n = MathUtils_1.MathUtils.NumberToLong(r.CreatureData.GetCreatureDataId()), Net_1
                            .Net.Call(18866, a, e => {
                                e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() &&
                                    Log_1.Log.Error("LevelPlay", 48, "重力钩锁 载具请求更新驾驶员重力方向失败")
                            }))
                    }
                }
            }
        }
    }
    static GetGravityHookLockInfo(e) {
        var e = this.NQd(e),
            t = new UE.SGravityHookLockInfo;
        return e ? (t.IsValid = !0, t.Location = e.ToUeVector()) : (t.IsValid = !1, t.Location = Vector_1.Vector
            .ZeroVectorDouble), t
    }
    static NQd(e) {
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        if (e?.Valid) {
            e = e.Entity.GetComponent(110);
            if (e?.Valid) {
                e = e.GetCurrentTarget();
                if (e?.Valid) {
                    e = e.GetHookInteractConfig();
                    if (e && "GravityHook" === e.Type) {
                        e = e.CameraLookAtPointId;
                        if (e) {
                            e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e)
                                ?.Transform?.Pos;
                            if (e) return Vector_1.Vector.Create(e.X ?? 0, e.Y ?? 0, e.Z ?? 0)
                        }
                    }
                }
            }
        }
    }
}
exports.GravityHookController = GravityHookController;
//# sourceMappingURL=GravityHookController.js.map
