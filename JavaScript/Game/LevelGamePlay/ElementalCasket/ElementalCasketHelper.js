"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ElementalCasketHelper = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
ElementalBoxDefineById_1 = require("../../../Core/Define/ConfigQuery/ElementalBoxDefineById");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
ElementalCasketDefine_1 = require("./ElementalCasketDefine");
NORMAL_STATE_TAG = "关卡.Common.状态.常态";
ACTIVATE_STATE_TAG = "关卡.Common.状态.激活";
FINISH_STATE_TAG = "关卡.Common.状态.完成";
class ElementalCasketHelper
{
    static CreateElementalCoreData(r, a)
    {
        if (a && 0 !== a._XC)
        {
            var o = a.xsS;
            s = ElementalBoxDefineById_1.configElementalBoxDefineById.GetConfig(o);
            if (s)
            {
                var e = s.ElementalType;
                let t = void 0;
                if (void 0 !== (t = StringUtils_1.StringUtils.IsBlank(e) ? t : e))
                {
                    let e = void 0;
                    switch (a.Y4n)
                    {
                        case NORMAL_STATE_TAG:
                            e = 0;
                            break;
                        case ACTIVATE_STATE_TAG:
                            e = 1;
                            break;
                        case FINISH_STATE_TAG:
                            e = 2;
                            break;
                        default:
                            return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "获得核心状态时错误", ["state", a.Y4n]))
                    }
                    return new ElementalCasketDefine_1.ElementalCoreData(r, a._XC, o, t, e, s.CustomBoxPrefab)
                }
                Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "获得核心时类型错误", ["type", e])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "获得核心配置时错误", ["Id", o])
        }
    }
    static GetCasketElementType(e)
    {
        switch (e)
        {
            case 0:
                return "关卡.Common.匣子元素.火";
            case 1:
                return "关卡.Common.匣子元素.水";
            case 2:
                return "关卡.Common.匣子元素.木";
            default:
                return
        }
    }
    static GetElementalTag(e)
    {
        switch (e)
        {
            case "关卡.Common.匣子元素.火":
                return -888301232;
            case "关卡.Common.匣子元素.水":
                return -181361844;
            case "关卡.Common.匣子元素.木":
                return 1480127375;
            default:
                return
        }
    }
    static GetElementalCorePerformTag(e, t)
    {
        switch (e)
        {
            case "关卡.Common.匣子元素.火":
                switch (t)
                {
                    case 0:
                        return -1856102977;
                    case 1:
                        return 843126821;
                    case 2:
                        return 510312680;
                    default:
                        return 0
                }
            case "关卡.Common.匣子元素.水":
                switch (t)
                {
                    case 0:
                        return 1093854999;
                    case 1:
                        return 587321341;
                    case 2:
                        return 1133509280;
                    default:
                        return 0
                }
            case "关卡.Common.匣子元素.木":
                switch (t)
                {
                    case 0:
                        return -2128766934;
                    case 1:
                        return 306863716;
                    case 2:
                        return -945435975;
                    default:
                        return 0
                }
            default:
                return 0
        }
    }
    static InitShapeCompByConfig(e, t)
    {
        var r = t.Type;
        if ("Box" !== r && "Sphere" !== r) Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "元素机被检测形状不支持", ["shape", r]);
        else
        {
            var a = Vector_1.Vector.Create();
            switch (r)
            {
                case "Box":
                    e.Kind = 1, a.FromConfigVector(t.Size);
                    e.HalfExtent = a.ToUeVectorOld(), a.FromConfigVector(t.Center);
                    e.RelativeLocation = a.ToUeVectorOld();
                    var o = t.Rotator;
                    o && (o = Rotator_1.Rotator.Create(o.Y ?? 0, o.Z ?? 0, o.X ?? 0); e.RelativeRotation = o.ToUeRotator());
                    break;
                case "Sphere":
                    e.Kind = 0;
                    e.Radius = t.Radius, a.FromConfigVector(t.Center);
                    e.RelativeLocation = a.ToUeVectorOld()
            }
        }
    }
    static ComputeShapeCenterLocation(e)
    {
        var t = e.GetOwner();
        if (!t?.IsValid()) return new UE.VectorDouble(0, 0, 0);
        var r = e.SceneComponent;
        a = r?.IsValid() ?? !1;
        o = this.T4y;
        switch (e.CenterSource)
        {
            case 2:
                a ? o.FromUeVector(r.D_K2_GetComponentLocation()) : o.Set(0, 0, 0);
                break;
            case 1:
                o.FromUeVector(t.D_K2_GetActorLocation());
                break;
            default:
                o.FromUeVector(e.Center_Manual)
        }
        var s = this.R4y;
        switch (e.RotationSource)
        {
            case 1:
                s.FromUeQuat(t.K2_GetActorQuaternion());
                break;
            case 2:
                a ? s.FromUeQuat(r.K2_GetComponentQuaternion()) : s.FromUeQuat(Quat_1.Quat.Identity);
                break;
            default:
                s.FromUeQuat(Quat_1.Quat.Identity)
        }
        var n = this.w4y;
        return n.FromUeVector(e.RelativeLocation), s.RotateVector(n, n), o.Addition(n, o), o.ToUeVector()
    }
}(exports.ElementalCasketHelper = ElementalCasketHelper).T4y = Vector_1.Vector.Create();
ElementalCasketHelper.R4y = Quat_1.Quat.Create();
ElementalCasketHelper.w4y = Vector_1.Vector.Create();
//# sourceMappingURL=ElementalCasketHelper.js.map
