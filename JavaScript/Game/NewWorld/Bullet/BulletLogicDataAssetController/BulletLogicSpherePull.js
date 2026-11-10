"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletLogicSpherePull = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
CurveUtils_1 = require("../../../../Core/Utils/Curve/CurveUtils");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../GlobalData");
ColorUtils_1 = require("../../../Utils/ColorUtils");
GravityUtils_1 = require("../../../Utils/GravityUtils");
SpherePullPoint_1 = require("../../Character/Common/Component/Move/SpherePullPoint");
BulletConstant_1 = require("../BulletConstant");
BulletLogicController_1 = require("./BulletLogicController");
DEBUG_SEGMENTS = 10;
DEBUG_DURATION = 3;
DEBUG_THICKNESS = 3;
class BulletLogicSpherePull extends BulletLogicController_1.BulletLogicController
{
    constructor(t, e)
    {
        super(t, e);
        this.a7o = void 0;
        this.J7o = 0;
        this.Cpy = 0;
        this.z7o = new Set;
        this.ppy = new Map;
        this.vpy = Vector_1.Vector.Create();
        this.ffc = Vector_1.Vector.Create(0, 0, -1);
        this.ypy = {
            Center: this.vpy,
            Radius: 0,
            GroundHeight: 0,
            GravityDirection: this.ffc,
            Curve: CurveUtils_1.CurveUtils.DefaultLinear
        };
        this.NeedTick = !0;
        this.a7o = e.GetBulletInfo();
        this.J7o = t.MoveTime;
        this.ypy.Radius = t.SphereRadius;
        this.ypy.Curve = CurveUtils_1.CurveUtils.CreateCurveByStruct(t.VelocityCurve);
        this.Cpy = t.GroundHeightOffset
    }
    OnInit()
    {
        BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 21, "BulletLogicSpherePull 逻辑正在使用，测试日志");
        var t = this.a7o.AttackerActorComp;
        t && this.ffc.DeepCopy(t.ActorGravityDirectProxy)
    }
    Update(t)
    {
        var e;
        BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 21, "BulletLogicSpherePull Update");
        for ([e] of this.a7o.CollisionInfo.CharacterEntityMap) this.z7o.add(e);
        this.vpy.DeepCopy(this.a7o.ActorComponent.ActorLocationProxy);
        this.ypy.GroundHeight = GravityUtils_1.GravityUtils.GetZnInGravity(this.ffc; this.vpy) + this.Cpy;
        var i = t * MathUtils_1.MathUtils.MillisecondToSecond;
        for (const l of this.z7o) this.Spy(l, i)
    }
    Spy(e, i)
    {
        var l = e?.GetComponent(197);
        if (l?.Valid)
        {
            let t = this.ppy.get(e);
            t ? BulletConstant_1.BulletConstant.OpenMoveLog && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 21, "BulletLogicSpherePull 球体牵引-刷新", ["Entity", e.Id], ["Center";
this.vpy], ["BeginLocation", l.ActorComp.ActorLocationProxy]), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.vpy.ToUeVector(), 10, DEBUG_SEGMENTS, ColorUtils_1.ColorUtils.LinearGreen, DEBUG_DURATION, DEBUG_THICKNESS)) : ((t = new SpherePullPoint_1.SpherePullPoint).Begin(this.J7o, l.ActorComp); this.ppy.set(e, t), BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 21, "BulletLogicSpherePull 球体牵引-添加", ["Entity", e.Id], ["Center";
this.vpy], ["BeginLocation", l.ActorComp.ActorLocationProxy])), t.Advance(i; this.ypy)
        }
    }
    OnBulletDestroy()
    {
        for (var [t, e] of this.ppy) e.OnEnd(), BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 21, "球体牵引-角色解除", ["Entity", t.Id], ["BulletLocation";
this.a7o.ActorComponent.ActorLocationProxy]);
        this.ppy.clear();
        this.z7o.clear()
    }
}
exports.BulletLogicSpherePull = BulletLogicSpherePull;
//# sourceMappingURL=BulletLogicSpherePull.js.map
