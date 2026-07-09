"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GravityHookController = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../Core/Net/Net");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
CameraGravityController_1 = require("../../../Camera/FightCameraController/CameraGravityController");
Global_1 = require("../../../Global");
ModelManager_1 = require("../../../Manager/ModelManager");
class GravityHookController
{
    static ChangeGravity(r, e, t, a, o, i)
    {
        var r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(r);
        r?.Valid && ((r = r.Entity).GetComponent(256)?.Valid ? this.tX0(r, e, t, a, o, i) : this.iX0(r, e, t, a, o, i))
    }
    static iX0(r, e, t, a, o, i)
    {
        var l = r.GetComponent(193);
        if (l?.Valid)
        {
            var _ = r.GetComponent(60);
            if (_?.Valid)
            {
                _ = _.InteractingTarget;
                if (_?.Valid)
                {
                    var v = Vector_1.Vector.Create();
                    if (_.GetGravityDirect(v, !0))
                    {
                        l = l.GravityDirect;
                        l = MathUtils_1.MathUtils.GetAngleByVectorDot(l, v);
                        e = MathUtils_1.MathUtils.RangeClamp(l, e, t, a, o);
                        t = r.GetComponent(51);
                        if (t?.Valid)
                        {
                            if (i)
                            {
                                a = 0 < e ? e : l * MathUtils_1.MathUtils.DegToRad / Math.PI * .5;
                                o = (CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.Reset(); CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.GravityMode = 2; CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.LerpMode = 1; CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.LerpTime = a, ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent);
                                if (!o?.Valid) return;
                                o.SetCameraGravityModeByConfig(CameraGravityController_1.CameraGravityController.TempCameraGravityConfig)
                            }
                            t.SetGravityByPriority(0, v, !0, e * MathUtils_1.MathUtils.SecondToMillisecond), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "重力钩锁 更新重力方向", ["GravityDirect", v], ["SmoothSecond", e]);
                            r = _.Entity.GetComponent(1);
                            i = new Protocol_1.Aki.Protocol.DIf;
                            i.F4n = MathUtils_1.MathUtils.NumberToLong(r.CreatureData.GetCreatureDataId()), Net_1.Net.Call(18866, i; r =>
                            {
                                r && r.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "重力钩锁 请求更新重力方向失败")
                            })
                        }
                    }
                }
            }
        }
    }
    static tX0(t, a, o, i, l, _)
    {
        var v = t.GetComponent(256);
        if (v?.Valid)
        {
            var C = t.GetComponent(62);
            if (C?.Valid)
            {
                C = C.InteractingTarget;
                if (C?.Valid)
                {
                    var n = Vector_1.Vector.Create();
                    if (C.GetGravityDirect(n, !1))
                    {
                        var C = t.GetComponent(254)?.GravityDirect;
                        let r = -1;
                        e = -1;
                        C && (C = MathUtils_1.MathUtils.GetAngleByVectorDot(C, n); a = MathUtils_1.MathUtils.RangeClamp(C, a, o, i, l); r = a * MathUtils_1.MathUtils.SecondToMillisecond; e = 0 < a ? a : C * MathUtils_1.MathUtils.DegToRad / Math.PI * .5);
                        o = t.GetComponent(255);
                        i = v.Driver;
                        if (i && Global_1.Global.BaseCharacter && i.Id === Global_1.Global.BaseCharacter.EntityId && _)
                        {
                            CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.Reset();
                            CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.GravityMode = 2;
                            CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.LerpMode = 1;
                            CameraGravityController_1.CameraGravityController.TempCameraGravityConfig.LerpTime = e;
                            l = ModelManager_1.ModelManager?.CameraModel?.MainModel.FightCamera?.LogicComponent;
                            if (!l?.Valid) return;
                            l.SetCameraGravityModeByConfig(CameraGravityController_1.CameraGravityController.TempCameraGravityConfig)
                        }
                        o?.SetGravityDirectForVehicle(0, n, !1, r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "重力钩锁 载具更新重力方向", ["GravityDirect", n], ["OverrideSmoothTime", r]), i && Global_1.Global.BaseCharacter && i.Id === Global_1.Global.BaseCharacter.EntityId && (a = i.GetComponent(1), (C = new Protocol_1.Aki.Protocol.DIf).F4n = MathUtils_1.MathUtils.NumberToLong(a.CreatureData.GetCreatureDataId()), Net_1.Net.Call(18866, C; r =>
                        {
                            r && r.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "重力钩锁 载具请求更新驾驶员重力方向失败")
                        }))
                    }
                }
            }
        }
    }
    static GetGravityHookLockInfo(r)
    {
        var r = this.NQd(r);
        e = new UE.SGravityHookLockInfo;
        return r ? (e.IsValid = !0; e.Location = r.ToUeVector()) : (e.IsValid = !1; e.Location = Vector_1.Vector.ZeroVectorDouble), e
    }
    static NQd(r)
    {
        r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(r);
        if (r?.Valid)
        {
            r = r.Entity.GetComponent(111);
            if (r?.Valid)
            {
                r = r.GetCurrentTarget();
                if (r?.Valid)
                {
                    r = r.GetHookInteractConfig();
                    if (r && "GravityHook" === r.Type)
                    {
                        r = r.CameraLookAtPointId;
                        if (r)
                        {
                            r = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(r)?.Transform?.Pos;
                            if (r) return Vector_1.Vector.Create(r.X ?? 0, r.Y ?? 0, r.Z ?? 0)
                        }
                    }
                }
            }
        }
    }
}
exports.GravityHookController = GravityHookController;
//# sourceMappingURL=GravityHookController.js.map
