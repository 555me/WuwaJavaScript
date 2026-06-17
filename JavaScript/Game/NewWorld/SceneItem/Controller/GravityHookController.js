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
ModelManager_1 = require("../../../Manager/ModelManager");
GravityUtils_1 = require("../../../Utils/GravityUtils");
class GravityHookController
{

    static ChangeGravity(e, t, o, r, i)
    {

        var a, l, _;
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        e?.Valid && (a = (e = e.Entity).GetComponent(191))?.Valid && (e = e.GetComponent(59))?.Valid && (e = e.InteractingTarget)?.Valid && (l = e.GetHookInteractConfig()) && "GravityHook" === l.Type && (_ = a.GravityDirect; e = e.Entity.GetComponent(1); l = GravityUtils_1.GravityUtils.GetGravityDirectionByConfigAndActor(l.GravityDirection, e); _ = MathUtils_1.MathUtils.GetAngleByVectorDot(_, l); _ = MathUtils_1.MathUtils.RangeClamp(_, t, o, r, i); a.SetGravityDirectByNumber(l.X, l.Y, l.Z, !0, _ * MathUtils_1.MathUtils.SecondToMillisecond), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 48, "重力钩锁 更新重力方向", ["GravityDirect", l], ["SmoothSecond", _]), (t = new Protocol_1.Aki.Protocol.DIf).F4n = MathUtils_1.MathUtils.NumberToLong(e.CreatureData.GetCreatureDataId()), Net_1.Net.Call(18866, t; e =>
        {

            e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "重力钩锁 请求更新重力方向失败")
        }))
    }
    static GetGravityHookLockInfo(e)
    {

        var e = this.NQd(e);
        t = new UE.SGravityHookLockInfo;
        return e ? (t.IsValid = !0; t.Location = e.ToUeVector()) : (t.IsValid = !1; t.Location = Vector_1.Vector.ZeroVectorDouble), t
    }
    static NQd(e)
    {

        e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        if (e?.Valid)
        {

            e = e.Entity.GetComponent(109);
            if (e?.Valid)
            {

                e = e.GetCurrentTarget();
                if (e?.Valid)
                {

                    e = e.GetHookInteractConfig();
                    if (e && "GravityHook" === e.Type)
                    {

                        e = e.CameraLookAtPointId;
                        if (e)
                        {

                            e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e)?.Transform?.Pos;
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
