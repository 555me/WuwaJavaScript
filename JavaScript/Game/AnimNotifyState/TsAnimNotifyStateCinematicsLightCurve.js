"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateCinematicsLightCurve extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.LightYaw = new UE.KuroCurveFloat;
        this.LightPitch = new UE.KuroCurveFloat;
        this.FaceLightYaw = new UE.KuroCurveFloat
    }
    Constructor()
    {
        super.Constructor()
    }
    ApplyLightDirection(t)
    {
        var i = this.GetCurrentTimeLength();
        e = UE.KuroCurveLibrary.GetValue_Float(this.LightYaw, i);
        s = UE.KuroCurveLibrary.GetValue_Float(this.LightPitch, i);
        i = UE.KuroCurveLibrary.GetValue_Float(this.FaceLightYaw, i);
        e = e + t.K2_GetComponentRotation().Yaw;
        t.SetCustomPrimitiveDataFloat(TsAnimNotifyStateCinematicsLightCurve.SLOT_LIGHT_YAW, e);
        t.SetCustomPrimitiveDataFloat(TsAnimNotifyStateCinematicsLightCurve.SLOT_LIGHT_PITCH, s);
        t.SetCustomPrimitiveDataFloat(TsAnimNotifyStateCinematicsLightCurve.SLOT_RECEIVE_ROLE_LIGHT, 1), 0 < i ? (t.SetCustomPrimitiveDataFloat(TsAnimNotifyStateCinematicsLightCurve.SLOT_FACE_LIGHT_ENABLE, 1); t.SetCustomPrimitiveDataFloat(TsAnimNotifyStateCinematicsLightCurve.SLOT_FACE_LIGHT_YAW, i)) : t.SetCustomPrimitiveDataFloat(TsAnimNotifyStateCinematicsLightCurve.SLOT_FACE_LIGHT_ENABLE, 0)
    }
    RevertLightDirection(t)
    {
        t.SetCustomPrimitiveDataFloat(TsAnimNotifyStateCinematicsLightCurve.SLOT_LIGHT_YAW, 0);
        t.SetCustomPrimitiveDataFloat(TsAnimNotifyStateCinematicsLightCurve.SLOT_LIGHT_PITCH, 0);
        t.SetCustomPrimitiveDataFloat(TsAnimNotifyStateCinematicsLightCurve.SLOT_FACE_LIGHT_YAW, 0);
        t.SetCustomPrimitiveDataFloat(TsAnimNotifyStateCinematicsLightCurve.SLOT_RECEIVE_ROLE_LIGHT, 0);
        t.SetCustomPrimitiveDataFloat(TsAnimNotifyStateCinematicsLightCurve.SLOT_FACE_LIGHT_ENABLE, 0)
    }
    K2_NotifyBegin(t, i, e)
    {
        return !!t?.IsValid() && (this.ApplyLightDirection(t), !0)
    }
    K2_NotifyTick(t, i, e)
    {
        return !!t?.IsValid() && (this.ApplyLightDirection(t), !0)
    }
    K2_NotifyEnd(t, i)
    {
        return !!t?.IsValid() && (this.RevertLightDirection(t), !0)
    }
    GetNotifyName()
    {
        return "演出灯光曲线通知状态"
    }
}
TsAnimNotifyStateCinematicsLightCurve.SLOT_LIGHT_YAW = 0;
TsAnimNotifyStateCinematicsLightCurve.SLOT_LIGHT_PITCH = 22;
TsAnimNotifyStateCinematicsLightCurve.SLOT_FACE_LIGHT_YAW = 11;
TsAnimNotifyStateCinematicsLightCurve.SLOT_RECEIVE_ROLE_LIGHT = 1;
TsAnimNotifyStateCinematicsLightCurve.SLOT_FACE_LIGHT_ENABLE = 12;
exports.default = TsAnimNotifyStateCinematicsLightCurve;
//# sourceMappingURL=TsAnimNotifyStateCinematicsLightCurve.js.map
