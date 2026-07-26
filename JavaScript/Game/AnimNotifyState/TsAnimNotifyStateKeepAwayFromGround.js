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
        this.TsMinHeight = -0;
        this.TsMaxHeight = -0;
        this.TsMaxSpeed = -0;
        this.TsTmpVector = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.TsMinHeight = -0;
        this.TsMaxHeight = -0;
        this.TsMaxSpeed = -0;
        this.TsTmpVector = void 0
    }
    K2_NotifyBegin(t, s, e)
    {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        if (this.TsMinHeight = this.距离水平面最小高度; this.TsMaxHeight = this.距离水平面最大高度; this.TsMaxSpeed = this.MaxSpeed; this.TsTmpVector = Vector_1.Vector.Create(), 0 < this.TsMaxHeight && this.TsMaxHeight < this.TsMinHeight) return Log_1.Log.CheckError() && Log_1.Log.Error("Test", 29, "Z轴帧事件参数错误"), !1;
        if (this.TsMaxSpeed <= 0) return !1;
        let i = paramsMap.get(t.CharacterActorComponent.Entity.Id);
        return i || (i = new KeepAwayFromGroundParam, paramsMap.set(t.CharacterActorComponent.Entity.Id, i));
        i.NowTime = 0;
        i.TotalTime = e, !0
    }
    K2_NotifyTick(t, s, e)
    {
        var i;
        return !(e < MathUtils_1.MathUtils.KindaSmallNumber) && (t = t.GetOwner()) instanceof TsBaseCharacter_1.default && (t = t.CharacterActorComponent, !!(i = paramsMap.get(t.Entity.Id))) && (this.MoveToTarget(e, i, t), i.NowTime += e, !0)
    }
    K2_NotifyEnd(t, s)
    {
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (paramsMap.delete(t.CharacterActorComponent.Entity.Id), !0)
    }
    GetRate(t, s)
    {
        let e = 1;
        t = s.NowTime + t;
        if (s.TotalTime <= t) e = 1;
        else if (this.MoveCurve)
        {
            var i = this.MoveCurve.GetFloatValue(s.NowTime / s.TotalTime);
            r = this.MoveCurve.GetFloatValue(t / s.TotalTime);
            if (1 <= i) return 0;
            e = (r - i) / (1 - i)
        }
        else
        {
            r = MathUtils_1.MathUtils.GetCubicValue(s.NowTime / s.TotalTime);
            i = MathUtils_1.MathUtils.GetCubicValue(t / s.TotalTime);
            if (1 <= r) return 0;
            e = (i - r) / (1 - r)
        }
        return e
    }
    MoveToTarget(t, s, e)
    {
        var i = e.Entity.GetComponent(193);
        r = this.TsMaxHeight <= 0 ? this.TsMinHeight : this.TsMaxHeight;
        i = i.GetHeightAboveGround(r);
        if (i < this.TsMinHeight)
        {
            this.TsTmpVector.Set(0, 0; this.TsMinHeight - i);
            r = this.GetRate(t, s);
            if (r <= 0) return;
            this.TsTmpVector.Z = Math.min(this.TsTmpVector.Z * r; this.TsMaxSpeed * t)
        }
        else
        {
            if (!(0 < this.TsMaxHeight && i >= this.TsMaxHeight && e.ActorLocationProxy.Z > e.LastActorLocation.Z)) return;
            this.TsTmpVector.Set(0, 0, e.LastActorLocation.Z - e.ActorLocationProxy.Z)
        }
        e.AddActorWorldOffset(this.TsTmpVector.ToUeVector(), "TsAnimNotifyStateKeepAwayFromGround.AddActorWorldOffset", !0)
    }
    GetNotifyName()
    {
        return "角色和地面保持一定距离"
    }
}
exports.default = TsAnimNotifyStateKeepAwayFromGround;
//# sourceMappingURL=TsAnimNotifyStateKeepAwayFromGround.js.map
