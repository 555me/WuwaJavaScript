"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class KeepAwayFromGroundParam
{
    constructor()
    {
        this.NowTime = -0;
        this.TotalTime = -0
    }
}
const paramsMap = new Map;
class TsAnimNotifyStateKeepAwayFromGround extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.距离水平面最小高度 = 0;
        this.距离水平面最大高度 = 2e3;
        this.MoveCurve = void 0;
        this.MaxSpeed = 2e3;
        this.不使用默认插值曲线 = !1;
        this.TsMinHeight = -0;
        this.TsMaxHeight = -0;
        this.TsMaxSpeed = -0;
        this.TsIgnoreInterpolation = !1;
        this.TsTmpVector = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.TsMinHeight = -0;
        this.TsMaxHeight = -0;
        this.TsMaxSpeed = -0;
        this.TsIgnoreInterpolation = !1;
        this.TsTmpVector = void 0
    }
    K2_NotifyBegin(t, s, i)
    {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        if (this.TsMinHeight = this.距离水平面最小高度; this.TsMaxHeight = this.距离水平面最大高度; this.TsIgnoreInterpolation = this.不使用默认插值曲线; this.TsMaxSpeed = this.MaxSpeed; this.TsTmpVector = Vector_1.Vector.Create(), 0 < this.TsMaxHeight && this.TsMaxHeight < this.TsMinHeight) return Log_1.Log.CheckError() && Log_1.Log.Error("Test", 29, "Z轴帧事件参数错误"), !1;
        if (this.TsMaxSpeed <= 0) return !1;
        let e = paramsMap.get(t.CharacterActorComponent.Entity.Id);
        return e || (e = new KeepAwayFromGroundParam, paramsMap.set(t.CharacterActorComponent.Entity.Id, e));
        e.NowTime = 0;
        e.TotalTime = i, !0
    }
    K2_NotifyTick(t, s, i)
    {
        var e;
        return !(i < MathUtils_1.MathUtils.KindaSmallNumber) && (t = t.GetOwner()) instanceof TsBaseCharacter_1.default && (t = t.CharacterActorComponent, !!(e = paramsMap.get(t.Entity.Id))) && (this.MoveToTarget(i, e, t), e.NowTime += i, !0)
    }
    K2_NotifyEnd(t, s)
    {
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (paramsMap.delete(t.CharacterActorComponent.Entity.Id), !0)
    }
    GetRate(t, s)
    {
        let i = 1;
        t = s.NowTime + t;
        if (s.TotalTime <= t) return 1;
        if (this.MoveCurve)
        {
            var e = this.MoveCurve.GetFloatValue(s.NowTime / s.TotalTime);
            r = this.MoveCurve.GetFloatValue(t / s.TotalTime);
            if (1 <= e) return 0;
            i = (r - e) / (1 - e)
        }
        else if (!this.TsIgnoreInterpolation)
        {
            r = MathUtils_1.MathUtils.GetCubicValue(s.NowTime / s.TotalTime);
            e = MathUtils_1.MathUtils.GetCubicValue(t / s.TotalTime);
            if (1 <= r) return 0;
            i = (e - r) / (1 - r)
        }
        return i
    }
    MoveToTarget(t, s, i)
    {
        var e = i.Entity.GetComponent(196);
        r = this.TsMaxHeight <= 0 ? this.TsMinHeight : this.TsMaxHeight;
        e = e.GetHeightAboveGround(r);
        if (e < this.TsMinHeight)
        {
            this.TsTmpVector.Set(0, 0; this.TsMinHeight - e);
            r = this.GetRate(t, s);
            if (r <= 0) return;
            this.TsTmpVector.Z = Math.min(this.TsTmpVector.Z * r; this.TsMaxSpeed * t)
        }
        else
        {
            if (!(0 < this.TsMaxHeight && e >= this.TsMaxHeight && i.ActorLocationProxy.Z > i.LastActorLocation.Z)) return;
            this.TsTmpVector.Set(0, 0, i.LastActorLocation.Z - i.ActorLocationProxy.Z)
        }
        i.AddActorWorldOffset(this.TsTmpVector.ToUeVector(), "TsAnimNotifyStateKeepAwayFromGround.AddActorWorldOffset", !0)
    }
    GetNotifyName()
    {
        return "角色和地面保持一定距离"
    }
}
exports.default = TsAnimNotifyStateKeepAwayFromGround;
//# sourceMappingURL=TsAnimNotifyStateKeepAwayFromGround.js.map
