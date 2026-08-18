"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
EntitySystem_1 = require("../../Core/Entity/EntitySystem");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
Global_1 = require("../Global");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class StareDetectParams
{
    constructor()
    {
        this.NowTime = 0
    }
}
class TsAnimNotifyStateStareDetect extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.发送GameplayEvent = void 0;
        this.持续时间 = 0;
        this.距离区间 = void 0;
        this.水平区间 = void 0;
        this.垂直区间 = void 0;
        this.ParamsMap = new Map
    }
    Constructor()
    {
        super.Constructor();
        this.ParamsMap = new Map
    }
    K2_NotifyBegin(t, e, s)
    {
        var r;
        return t.GetOwner() instanceof TsBaseCharacter_1.default && (r = new StareDetectParams; this.ParamsMap.set(t, r), !0)
    }
    K2_NotifyTick(t, e, s)
    {
        var r, i;
        a = t.GetOwner();
        return a instanceof TsBaseCharacter_1.default && !!(r = this.ParamsMap.get(t)) && (i = a.CharacterActorComponent; this.StareDetect(i) && (r.NowTime += s), r.NowTime > this.持续时间 && (this.ParamsMap.delete(t); this.SendGameplayEvent(a.EntityId)), !0)
    }
    K2_NotifyEnd(t, e)
    {
        return t.GetOwner() instanceof TsBaseCharacter_1.default && (this.ParamsMap.delete(t), !0)
    }
    GetNotifyName()
    {
        return "发送动画广播通知（基于相机位置）"
    }
    StareDetect(t)
    {
        var e = t.ActorForward;
        t = t.ActorLocation;
        t = Global_1.Global.CharacterCameraManager.D_GetCameraLocation().op_Subtraction(t);
        s = UE.VectorDouble.CrossProduct(e, Vector_1.Vector.UpVectorDouble);
        r = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(e, t, Vector_1.Vector.UpVectorDouble);
        e = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(e, t, s);
        s = t.Size();
        t = this.AngleInRangeDeg(r; this.水平区间);
        r = this.AngleInRangeDeg(e; this.垂直区间);
        e = this.DistanceInRange(s; this.距离区间);
        return !!(t && r && e)
    }
    SendGameplayEvent(t)
    {
        EntitySystem_1.EntitySystem.GetComponent(t, 19)?.SendGameplayEventToActor(this.发送GameplayEvent)
    }
    AngleInRangeDeg(t, e)
    {
        var t = MathUtils_1.MathUtils.NormalizeDeg180(t);
        s = MathUtils_1.MathUtils.NormalizeDeg180(e?.X ?? 0);
        e = MathUtils_1.MathUtils.NormalizeDeg180(e?.Y ?? 0);
        return MathUtils_1.MathUtils.IsAngleInRange(t, s, e)
    }
    DistanceInRange(t, e)
    {
        var s = e?.X ?? 0;
        e = e?.Y ?? 0;
        return (-1 === s || s <= t) && (-1 === e || t <= e)
    }
}
exports.default = TsAnimNotifyStateStareDetect;
//# sourceMappingURL=TsAnimNotifyStateStareDetect.js.map
