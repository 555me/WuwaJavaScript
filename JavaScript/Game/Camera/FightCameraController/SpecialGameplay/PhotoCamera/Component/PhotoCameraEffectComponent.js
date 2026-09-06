"use strict";
var __decorate = this && this.__decorate || function (t, e, o, i)
{
    var h;
    r = arguments.length;
    s = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, o, i);
    else
        for (var a = t.length - 1; 0 <= a; a--)(h = t[a]) && (s = (r < 3 ? h(s) : 3 < r ? h(e, o, s) : h(e, o)) || s);
    return 3 < r && s && Object.defineProperty(e, o, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraEffectComponent = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../../../Core/Common/Log");
PhotoCameraDefine_1 = require("../PhotoCameraDefine");
PhotoCameraComponentBase_1 = require("./PhotoCameraComponentBase");
let PhotoCameraEffectComponent = class PhotoCameraEffectComponent extends PhotoCameraComponentBase_1.PhotoCameraComponentBase
{
    constructor()
    {
        super(...arguments);
        this.ege = void 0;
        this.QRS = new Map;
        this.XRS = new Map;
        this.EcM = new Map;
        this.zRS = 0;
        this.JRS = 0;
        this.ZRS = 0;
        this.ewS = void 0;
        this.twS = 0
    }
    OnInit()
    {
        this.ege = ActorSystem_1.ActorSystem.Spawn(UE.BP_CameraEffect_C.StaticClass(), new UE.TransformDouble, void 0);
        this.ege ? Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:BP_CameraEffect 创建完成") : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:BP_CameraEffect 创建失败")
    }
    OnDestroy()
    {
        this.iwS();
        this.ResetFrame();
        this.ege && (UE.KuroActorManager.DestroyActor(this.ege); this.ege = void 0);
        this.QRS.clear();
        this.XRS.clear();
        this.EcM.clear();
        this.zRS = 0;
        this.JRS = 0;
        this.ZRS = 0;
        this.ewS = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:已销毁 BP_CameraEffect")
    }
    SelectWind(t, e, o, i)
    {
        if (this.zRS = t, i) return Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:选中默认风向,风力归零", ["windId", t]);
        this.rwS(e, 0), 0;
        let h = this.QRS.get(t);
        return void 0 === h && (h = o; this.QRS.set(t, h)), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:选中风向", ["windId", t], ["direction", e], ["strength", h]);
        this.rwS(e, h), h
    }
    SetWindStrength(t)
    {
        this.QRS.set(this.zRS, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhotoCamera", 72, "拍照效果组件:风力变更", ["windId";
this.zRS], ["strength", t]);
        this.owS(void 0, t / 100)
    }
    rwS(t, e)
    {
        this.owS(t, e / 100)
    }
    owS(t, e)
    {
        this.ege?.IsValid() ? (void 0 !== t && (this.ege["全局风方向"] = t), void 0 !== e && (this.ege["全局风强度"] = e); this.ege.UpdateWindFieldDirectoin()) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:风向写入失败,BP_CameraEffect 无效")
    }
    SelectAtmosphere(t, e, o, i)
    {
        if (this.JRS = t, i || 0 === e) return Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:选中无氛围,关闭集群特效", ["atmosphereId", t], ["effectType", e]);
        this.iwS(), 0;
        let h = this.XRS.get(t);
        return void 0 === h && (h = o; this.XRS.set(t, h)), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:选中氛围", ["atmosphereId", t], ["effectType", e], ["strength", h]);
        this.nwS(h / 100);
        this.swS(e), h
    }
    SetAtmosphereStrength(t)
    {
        this.XRS.set(this.JRS, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhotoCamera", 72, "拍照效果组件:氛围密度变更", ["atmosphereId";
this.JRS], ["strength", t]);
        this.nwS(t / 100)
    }
    swS(t)
    {
        this.ege?.IsValid() ? t < 0 || 8 < t ? (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:氛围配表集群特效类型非法", ["atmosphereId";
this.JRS], ["effectType", t]); this.twS = 0) : (0 !== this.twS && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:切换前关闭旧集群特效", ["oldEffectType";
this.twS]); this.ege.SetNiagaraEffect(0)); this.ege.SetNiagaraEffect(t); this.twS = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:集群特效已开启", ["effectType", t], ["index", t])) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:集群特效开启失败,BP_CameraEffect 无效", ["effectType", t])
    }
    iwS()
    {
        var t;
        0 !== this.twS && (t = this.twS; this.twS = 0; this.ege?.IsValid() ? (this.ege.SetNiagaraEffect(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:集群特效已关闭", ["effectType", t])) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:集群特效关闭失败,BP_CameraEffect 无效", ["effectType", t]))
    }
    nwS(t)
    {
        this.ege?.IsValid() ? (this.ege["集群特效密度"] = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhotoCamera", 72, "拍照效果组件:集群特效密度已写入", ["density01", t])) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:集群特效密度写入失败,BP_CameraEffect 无效")
    }
    SelectLight(t)
    {
        this.ZRS = t.Id;
        this.ewS = t;
        let e = this.EcM.get(t.Id);
        return void 0 === e && (e = t.Direction; this.EcM.set(t.Id, e)), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:选中灯光", ["lightId", t.Id], ["isDefault", t.IsDefault], ["direction", e]);
        this.awS(t, e), Math.trunc(e)
    }
    SetLightDirection(t)
    {
        this.EcM.set(this.ZRS, t);
        this.ewS ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhotoCamera", 72, "拍照效果组件:灯光方向变更", ["lightId";
this.ZRS], ["direction", t]); this.awS(this.ewS, t)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:灯光方向变更失败,尚未选中灯光", ["direction", t])
    }
    awS(t, e)
    {
        this.ege?.IsValid() ? (this.ege["角色光照方向(水平)"] = e; this.ege["角色光照亮部Hue"] = t.HighlightHue; this.ege["角色光照亮部Saturation"] = t.HighlightSaturation; this.ege["角色光照亮部Value"] = t.HighlightValue; this.ege["角色光照暗部Hue"] = t.ShadowHue; this.ege["角色光照暗部Saturation"] = t.ShadowSaturation; this.ege["角色光照暗部Value"] = t.ShadowValue; this.ege["角色光照边缘光Hue"] = t.RimLightHue; this.ege["角色光照边缘光Saturation"] = t.RimLightSaturation; this.ege["角色光照边缘光Value"] = t.RimLightValue; this.ege.UpdateCharacterLight(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhotoCamera", 72, "拍照效果组件:角色光照已写入", ["lightId", t.Id], ["direction", e])) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:角色光照写入失败,BP_CameraEffect 无效", ["lightId", t.Id])
    }
    ApplyFrame(t, e, o, i)
    {
        var h = this.ege;
        if (h?.IsValid())
        {
            switch (t.Mode)
            {
                case 0:
                    h["默认"]();
                    break;
                case 1:
                    h["纯色遮罩"]();
                    break;
                case 2:
                    h["艺术画框"]();
                    break;
                case 3:
                    h["圆形遮罩"]();
                    break;
                case 4:
                    h["菱形遮罩"]();
                    break;
                case 5:
                    h["贴图画框"]();
                    break;
                default:
                    return void(Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:画幅配表 Mode 非法", ["frameId", t.Id], ["mode", t.Mode]))
            }
            h.MaskWidth = t.MaskWidth;
            h.MaskHeight = t.MaskHeight;
            h.MaskColor = UE.Color.FromHex(t.MaskColor);
            h.RhombusRadius = t.RhombusRadius;
            h.CircleMaskRadius = t.CircleMaskRadius;
            h.CircleMaskSoftness = t.CircleMaskSoftness;
            h.BackgroundStrength = t.BackgroundStrength;
            h.CircleRadius = t.CircleRadius;
            h.FrameThickness = t.FrameThickness;
            h.LineThickness = t.LineThickness;
            h.RotationAngle = t.RotationAngle;
            h.FrameX = e;
            h.FrameY = o;
            h.PositionHorizon = t.PositionHorizon;
            h.PositionVertical = t.PositionVertical;
            h.ShadowPower = t.ShadowPower;
            h.ShadowRange = t.ShadowRange;
            h.ShadowStrength = t.ShadowStrength;
            h.ShadowColor = UE.Color.FromHex(t.ShadowColor);
            h.EmissionPower = t.EmissionPower;
            h.EmissionRange = t.EmissionRange;
            h.EmissionStrength = t.EmissionStrength;
            h.EmissionColor = UE.Color.FromHex(t.EmissionColor);
            h.BlurIntensity = i ? t.PreviewBlurIntensity : t.CaptureBlurIntensity;
            h.SetParameter(), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:画幅已应用", ["frameId", t.Id], ["mode", t.Mode], ["usePreviewBlur", i])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:画幅写入失败,BP_CameraEffect 无效", ["frameId", t.Id])
    }
    ResetFrame()
    {
        this.ege?.IsValid() && (this.ege["默认"](); this.ege.SetParameter(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:画幅已复位")
    }
    GetCurrentWindId()
    {
        return this.zRS
    }
    GetCurrentAtmosphereId()
    {
        return this.JRS
    }
};
PhotoCameraEffectComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(8)], PhotoCameraEffectComponent);
exports.PhotoCameraEffectComponent = PhotoCameraEffectComponent;
//# sourceMappingURL=PhotoCameraEffectComponent.js.map
