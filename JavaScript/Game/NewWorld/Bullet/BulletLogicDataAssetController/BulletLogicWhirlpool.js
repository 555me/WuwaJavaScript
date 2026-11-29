"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletLogicWhirlpool = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
ObjectUtils_1 = require("../../../../Core/Utils/ObjectUtils");
GlobalData_1 = require("../../../GlobalData");
ColorUtils_1 = require("../../../Utils/ColorUtils");
GameplayCueBeamCommonItem_1 = require("../../Character/Common/Component/Abilities/GameplayCueSFX/CommonItem/GameplayCueBeamCommonItem");
WhirlpoolPoint_1 = require("../../Character/Common/Component/Move/WhirlpoolPoint");
BulletConstant_1 = require("../BulletConstant");
BulletLogicController_1 = require("./BulletLogicController");
DEBUG_SEGMENTS = 10;
DEBUG_DURATION = 3;
DEBUG_THICKNESS = 3;
class WhirlpoolChain
{
    constructor(t)
    {
        this.Beam = t;
        this.BulletPoint = new UE.VectorDouble;
        this.CharacterPoint = new UE.VectorDouble;
        this.Points = [this.BulletPoint;
this.CharacterPoint]
    }
    Tick(t, i, o)
    {
        this.BulletPoint.Set(t.X, t.Y, t.Z);
        this.CharacterPoint.Set(i.X, i.Y, i.Z);
        this.Beam.Tick(this.Points, o)
    }
}
class BulletLogicWhirlpool extends BulletLogicController_1.BulletLogicController
{
    constructor(t, i)
    {
        super(t, i);
        this.Y7o = 0;
        this.a7o = void 0;
        this.xe = 0;
        this.J7o = 0;
        this.z7o = new Set;
        this.s3S = new Map;
        this.UAe = Vector_1.Vector.Create();
        this.NeedTick = !0;
        this.Y7o = t.WeightLimit;
        this.a7o = i.GetBulletInfo();
        this.xe = WhirlpoolPoint_1.WhirlpoolPoint.GenId();
        this.J7o = t.MoveTime
    }
    OnInit()
    {}
    Update(t)
    {
        var i;
        for ([i] of this.a7o.CollisionInfo.CharacterEntityMap) this.z7o.add(i);
        for (const o of this.z7o) this.Z7o(o, t)
    }
    Z7o(t, i)
    {
        var o = t?.GetComponent(197);
        !o?.Valid || this.Y7o < o.CharacterWeight ? this.a3S(t) : (o.GetWhirlpoolId() !== this.xe ? o.GetWhirlpoolEnable() && !o.CompareWhirlpoolPriority(this.J7o) || (this.XYf(), o.BeginWhirlpool(this.xe; this.J7o; this.UAe, o.ActorComp.ActorLocationProxy, -1; this.LogicController.VelocityCurve; this.LogicController.CancelByHit, GameplayTagUtils_1.GameplayTagUtils.IsValidTag(this.LogicController.TagNeed) ? GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.LogicController.TagNeed.TagName) : 0; this.LogicController.VelocityCurveAsset; this.LogicController.ArcHeight), BulletConstant_1.BulletConstant.OpenMoveLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 21, "吸附-添加", ["Entity", t.Id], ["ToLocation";
this.UAe], ["BeginLocation", o.ActorComp.ActorLocationProxy])) : (this.XYf(), BulletConstant_1.BulletConstant.OpenMoveLog && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 21, "吸附-刷新", ["Entity", t.Id], ["ToLocation";
this.UAe], ["BeginLocation", o.ActorComp.ActorLocationProxy]), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.UAe.ToUeVector(), 10, DEBUG_SEGMENTS, ColorUtils_1.ColorUtils.LinearGreen, DEBUG_DURATION, DEBUG_THICKNESS)), o.UpdateWhirlpoolLocation(this.UAe)); this.h3S(t, o, i))
    }
    h3S(i, o, e)
    {
        if (o.GetWhirlpoolEnable() && o.GetWhirlpoolId() === this.xe)
        {
            let t = this.s3S.get(i);
            if (!t)
            {
                if (!ObjectUtils_1.ObjectUtils.SoftObjectReferenceValid(this.LogicController.ChainEffect)) return;
                var s = GameplayCueBeamCommonItem_1.GameplayCueBeamCommonItem.Spawn(o.ActorComp.Actor; this.LogicController.ChainEffect.ToAssetPathName());
                t = new WhirlpoolChain(s);
                this.s3S.set(i, t)
            }
            t.Tick(this.UAe, o.ActorComp.ActorLocationProxy, e)
        }
        else this.a3S(i)
    }
    a3S(t)
    {
        var i = this.s3S.get(t);
        i && (i.Beam.Destroy(); this.s3S.delete(t))
    }
    XYf()
    {
        FNameUtil_1.FNameUtil.IsNothing(this.LogicController.AttackerSocketName) ? this.UAe.FromUeVector(this.a7o.ActorComponent.ActorLocationProxy) : this.UAe.FromUeVector(this.a7o.AttackerActorComp.GetSocketLocation(this.LogicController.AttackerSocketName))
    }
    OnBulletDestroy()
    {
        for (const i of this.s3S.values()) i.Beam.Destroy();
        this.s3S.clear();
        for (const o of this.z7o)
        {
            var t = o?.GetComponent(197);
            t?.Valid && t.GetWhirlpoolEnable() && t.GetWhirlpoolId() === this.xe && (t.EndWhirlpool("子弹销毁"), BulletConstant_1.BulletConstant.OpenMoveLog) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 21, "吸附-角色解除", ["Entity", o.Id], ["BulletLocation";
this.a7o.ActorComponent.ActorLocationProxy], ["ToLocation", t.ActorComp.ActorLocationProxy])
        }
        this.z7o.clear()
    }
}
exports.BulletLogicWhirlpool = BulletLogicWhirlpool;
//# sourceMappingURL=BulletLogicWhirlpool.js.map
