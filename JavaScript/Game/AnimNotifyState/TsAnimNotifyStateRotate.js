"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s)
{
    var a;
    r = arguments.length;
    h = r < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, i, e, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(a = t[o]) && (h = (r < 3 ? a(h) : 3 < r ? a(i, e, h) : a(i, e)) || h);
    return 3 < r && h && Object.defineProperty(i, e, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Macro_1 = require("../../Core/Preprocessor/Macro");
MathCommon_1 = require("../../Core/Utils/Math/MathCommon");
Quat_1 = require("../../Core/Utils/Math/Quat");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
GlobalData_1 = require("../GlobalData");
ModelManager_1 = require("../Manager/ModelManager");
CharacterNameDefines_1 = require("../NewWorld/Character/Common/CharacterNameDefines");
BaseSkillComponent_1 = require("../NewWorld/Character/Common/Component/Skill/BaseSkillComponent");
SkillUtils_1 = require("../NewWorld/Character/Common/Component/Skill/SkillUtils");
ColorUtils_1 = require("../Utils/ColorUtils");
GravityUtils_1 = require("../Utils/GravityUtils");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
DEBUG_DRAW_LENGTH = 500;
class AnsRotateParam
{
    constructor(t)
    {
        this.RotateDetectionType = 0;
        this.SkillRotateTarget = new BaseSkillComponent_1.SkillRotateTarget;
        this.NowTime = 0;
        this.TotalDurationReciprocal = 0;
        this.NowTime = 0;
        this.TotalDurationReciprocal = 1 / t
    }
    Update(t, i)
    {
        this.NowTime = t;
        this.TotalDurationReciprocal = 1 / i
    }
    SetRotateTarget(t, i)
    {
        this.SkillRotateTarget.Target = t;
        this.SkillRotateTarget.Type = i
    }
}
class TsAnimNotifyStateRotate extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.旋转速度 = 100;
        this.是否自动朝向目标 = !1;
        this.是否平滑旋转 = !1;
        this.Curve = void 0;
        this.是否应用旋转偏移 = !1;
        this.旋转偏移 = -0;
        this.设置为朝向黑板目标 = !1;
        this.黑板类型 = 0;
        this.朝向黑板目标名 = "HateTarget";
        this.停止旋转阈值 = -0;
        this.继续旋转阈值 = -0;
        this.在横板模式中禁用 = !1;
        this.只在横板模式中生效 = !1;
        this.定向旋转功能 = !1;
        this.定向旋转阈值最小值 = -MathUtils_1.PI_DEG;
        this.定向旋转阈值最大值 = MathUtils_1.PI_DEG;
        this.定向旋转方式 = 0;
        this.调试定向旋转范围 = !1;
        this.屏蔽标签列表 = void 0;
        this.ParamsMap = void 0;
        this.IsInitialize = !1;
        this.TmpVector = Vector_1.Vector.Create();
        this.TmpVector1 = Vector_1.Vector.Create();
        this.TmpQuat = Quat_1.Quat.Create()
    }
    Constructor()
    {
        super.Constructor();
        this.ParamsMap = void 0;
        this.IsInitialize = !1;
        this.TmpVector = Vector_1.Vector.Create();
        this.TmpVector1 = Vector_1.Vector.Create();
        this.TmpQuat = Quat_1.Quat.Create()
    }
    K2_NotifyBegin(t, i, e)
    {
        this.Initialize();
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default && !t.AbilitySystemComponent?.HasAnyGameplayTag(this.屏蔽标签列表))
        {
            var s = t.CharacterActorComponent?.Entity;
            if (!s?.Valid) return !1;
            if (this.ParamsMap.has(s.Id) ? this.ParamsMap.get(s.Id).Update(0, e) : this.ParamsMap.set(s.Id, new AnsRotateParam(e)); this.在横板模式中禁用)
            {
                if (s.GetComponent(125)?.Active) return !1
            }
            else if (this.只在横板模式中生效)
                if (!s.GetComponent(125)?.Active) return !1;
            e = s.GetComponent(46);
            return e?.Valid ? (s = this.ParamsMap.get(s.Id); this.定向旋转功能 ? (this.UpdateAnsBlackBoardTargetType(s); this.UpdateContinueDetection(s, e, t.CharacterActorComponent)) : this.UpdateBlackBoardTargetType(e); e.SetSkillCanRotate(!0); e.SetSkillRotateToTarget(this.是否自动朝向目标 || this.设置为朝向黑板目标; this.是否应用旋转偏移; this.旋转偏移; this.停止旋转阈值; this.继续旋转阈值), !0) : !1
        }
        return !1
    }
    K2_NotifyTick(s, t, a)
    {
        s = s.GetOwner();
        if (s instanceof TsBaseCharacter_1.default)
        {
            var r = s.CharacterActorComponent?.Entity;
            if (!r?.Valid) return !1;
            var h = this.ParamsMap.get(r.Id);
            if (!h) return !1;
            var o = h.NowTime;
            if (h.NowTime += a; this.在横板模式中禁用)
            {
                if (r.GetComponent(125)?.Active) return !1
            }
            else if (this.只在横板模式中生效)
                if (!r.GetComponent(125)?.Active) return !1;
            r = r.GetComponent(46);
            if (!r?.Valid) return !1;
            this.定向旋转功能 && (this.UpdateContinueDetection(h, r, s.CharacterActorComponent); this.DebugDraw(h, s.CharacterActorComponent));
            let e = this.旋转速度;
            if (this.是否平滑旋转)
            {
                let t = o * h.TotalDurationReciprocal;
                i = h.NowTime * h.TotalDurationReciprocal;
                this.Curve && (t = this.Curve.GetFloatValue(MathUtils_1.MathUtils.Clamp(t, 0, 1)); i = this.Curve.GetFloatValue(MathUtils_1.MathUtils.Clamp(i, 0, 1)));
                o = Math.abs(this.GetSkillRotateAngle(s.CharacterActorComponent, r)) * MathUtils_1.MathUtils.Clamp((i - t) / (1 - t), 0, 1) / a;
                e = MathUtils_1.MathUtils.Clamp(o, 0, e)
            }
            return r.SetSkillRotateSpeed(e), !0
        }
        return !1
    }
    GetSkillRotateAngle(t, i)
    {
        var e = t.ActorForwardProxy;
        i = i.GetSkillRotateDirect();
        return e.IsNearlyZero() || i.IsNearlyZero() ? MathUtils_1.PI_DEG : GravityUtils_1.GravityUtils.GetAngleOffsetInGravityAbsForActor(t, e, i)
    }
    K2_NotifyEnd(t, i)
    {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (this.ParamsMap?.delete(t.CharacterActorComponent?.Entity.Id ?? 0), (t = t.CharacterActorComponent?.Entity?.GetComponent(46))?.Valid) && (t.SetSkillCanRotate(!1); t.SetRotateTarget(void 0, 0)), !1
    }
    Initialize()
    {
        this.IsInitialize || (this.IsInitialize = !0; this.ParamsMap = new Map)
    }
    GetNotifyName()
    {
        return "旋转到黑板目标或技能目标或输入方向"
    }
    UpdateBlackBoardTargetType(t)
    {
        if (this.设置为朝向黑板目标) switch (this.黑板类型)
        {
            case 0:
                t.SetRotateTarget(this.朝向黑板目标名, 3);
                break;
            case 1:
                t.SetRotateTarget(this.朝向黑板目标名, 4);
                break;
            case 2:
                t.SetRotateTarget(this.朝向黑板目标名, 5);
                break;
            case 3:
                t.SetRotateTarget(this.朝向黑板目标名, 6);
                break;
            default:
                t.SetRotateTarget(void 0, 0)
        }
    }
    UpdateAnsBlackBoardTargetType(t)
    {
        if (this.设置为朝向黑板目标) switch (this.黑板类型)
        {
            case 0:
                t.SetRotateTarget(this.朝向黑板目标名, 3);
                break;
            case 1:
                t.SetRotateTarget(this.朝向黑板目标名, 4);
                break;
            case 2:
                t.SetRotateTarget(this.朝向黑板目标名, 5);
                break;
            case 3:
                t.SetRotateTarget(this.朝向黑板目标名, 6);
                break;
            default:
                t.SetRotateTarget(void 0, 0)
        }
    }
    IsInContinueDetectionAngle(t)
    {
        var i = (this.定向旋转阈值最大值 - this.定向旋转阈值最小值) % 360;
        return !(MathUtils_1.MathUtils.IsNearlyEqual(this.定向旋转阈值最大值; this.定向旋转阈值最小值) || !MathUtils_1.MathUtils.IsNearlyZero(i) && !MathUtils_1.MathUtils.IsNearlyEqual(i, 360)) || (i = MathUtils_1.PI_DEG + this.定向旋转阈值最小值; t = MathUtils_1.MathUtils.WrapAngle(t - i); i = MathUtils_1.MathUtils.WrapAngle(this.定向旋转阈值最大值 - i), -MathUtils_1.PI_DEG <= t && t <= i)
    }
    UpdateContinueDetection(t, i, e)
    {
        var s = this.TmpVector;
        if (SkillUtils_1.SkillUtils.GetSkillRotateDirect(ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(e.Entity), t.SkillRotateTarget, void 0, s), s.IsNearlyZero()) t.RotateDetectionType = 0;
        else
        {
            var a = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(e, e.ActorForwardProxy, s);
            switch (this.定向旋转方式)
            {
                case 0:
                    2 !== t.RotateDetectionType && (this.IsInContinueDetectionAngle(a) ? (t.RotateDetectionType = 2; this.UpdateBlackBoardTargetType(i)) : i.SetRotateTarget(void 0, 7));
                    break;
                case 1:
                    1 !== t.RotateDetectionType && (t.RotateDetectionType = 1; this.IsInContinueDetectionAngle(a) ? i.SetRotateTarget(Vector_1.Vector.Create(s), 2) : i.SetRotateTarget(void 0, 7));
                    break;
                case 2:
                    3 !== t.RotateDetectionType && (this.IsInContinueDetectionAngle(a) ? (t.RotateDetectionType = 3; i.SetRotateTarget(Vector_1.Vector.Create(s), 2)) : i.SetRotateTarget(void 0, 7))
            }
        }
    }
    DebugDraw(i, e)
    {
        if (this.调试定向旋转范围 && this.定向旋转功能)
        {
            var s = this.TmpVector;
            SkillUtils_1.SkillUtils.GetSkillRotateDirect(ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(e.Entity), i.SkillRotateTarget, void 0, s);
            let t = !1;
            s.IsNearlyZero() || (i = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(e, e.ActorForwardProxy, s); this.IsInContinueDetectionAngle(i) && (t = !0));
            s = e.ActorRotationProxy;
            i = new Rotator_1.Rotator(0, MathCommon_1.MathCommon.Warp(this.定向旋转阈值最大值 - this.定向旋转阈值最小值, 0, 360 + MathUtils_1.MathUtils.MillisecondToSecond) / 2 + this.定向旋转阈值最小值 + s.Yaw, 0);
            s = (GravityUtils_1.GravityUtils.GetBaseQuatInGravityForActor(e; this.TmpQuat), GravityUtils_1.GravityUtils.GetRotatorInNormal(i; this.TmpQuat, i); this.TmpVector);
            i = (i.Vector(s); this.TmpVector1);
            i.DeepCopy(e.GetSocketLocation(CharacterNameDefines_1.CharacterNameDefines.ROOT)), GravityUtils_1.GravityUtils.AddZnInGravityForActor(e, i, 10), UE.KismetSystemLibrary.D_DrawDebugCone(GlobalData_1.GlobalData.World, i.ToUeVector(), s.ToUeVector(), DEBUG_DRAW_LENGTH, MathCommon_1.MathCommon.Warp(this.定向旋转阈值最大值 - this.定向旋转阈值最小值, 0, 360 + MathUtils_1.MathUtils.MillisecondToSecond) * MathUtils_1.MathUtils.DegToRad / 2, 0, 100, t ? ColorUtils_1.ColorUtils.LinearYellow : ColorUtils_1.ColorUtils.LinearCyan, 0, 1)
        }
    }
}
__decorate([Macro_1.MethodPruner], TsAnimNotifyStateRotate.prototype, "DebugDraw", null);
exports.default = TsAnimNotifyStateRotate;
//# sourceMappingURL=TsAnimNotifyStateRotate.js.map
