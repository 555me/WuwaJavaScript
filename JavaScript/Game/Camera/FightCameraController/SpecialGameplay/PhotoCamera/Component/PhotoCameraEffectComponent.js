"use strict";
var __decorate = this && this.__decorate || function (t, e, o, i)
{
    var h;
    r = arguments.length;
    a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i);
    else
        for (var s = t.length - 1; 0 <= s; s--)(h = t[s]) && (a = (r < 3 ? h(a) : 3 < r ? h(e, o, a) : h(e, o)) || a);
    return 3 < r && a && Object.defineProperty(e, o, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraEffectComponent = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../../../../Core/Actor/ActorSystem");
Log_1 = require("../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
GlobalData_1 = require("../../../../../GlobalData");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
TimeOfDayModel_1 = require("../../../../../Module/TimeOfDay/TimeOfDayModel");
PhotoCameraDefine_1 = require("../PhotoCameraDefine");
PhotoCameraComponentBase_1 = require("./PhotoCameraComponentBase");
PPV_WEATHER_PRIORITY = 9999999;
let PhotoCameraEffectComponent = class PhotoCameraEffectComponent extends PhotoCameraComponentBase_1.PhotoCameraComponentBase
{
    constructor()
    {
        super(...arguments);
        this.ege = void 0;
        this.SVS = new Map;
        this.MVS = new Map;
        this.rDM = new Map;
        this.IVS = 0;
        this.TVS = 0;
        this.RVS = 0;
        this.hOM = 0;
        this.wVS = void 0;
        this.LVS = 0;
        this.cNM = 0;
        this.dNM = !1;
        this.mNM = 0;
        this.SNM = -1;
        this.MNM = !1
    }
    OnInit()
    {
        this.ENM();
        this.ege = ActorSystem_1.ActorSystem.Spawn(UE.BP_CameraEffect_C.StaticClass(), new UE.TransformDouble, void 0);
        this.ege ? Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:BP_CameraEffect 创建完成") : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:BP_CameraEffect 创建失败")
    }
    OnDestroy()
    {
        this.TNM();
        this.PVS();
        this.ResetFrame();
        this.RNM();
        this.ege && (UE.KuroActorManager.DestroyActor(this.ege); this.ege = void 0);
        this.SVS.clear();
        this.MVS.clear();
        this.rDM.clear();
        this.IVS = 0;
        this.TVS = 0;
        this.RVS = 0;
        this.hOM = 0;
        this.wVS = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:已销毁 BP_CameraEffect")
    }
    SelectWind(t, e, o, i)
    {
        if (this.IVS = t, i) return Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:选中默认风向,风力归零", ["windId", t]);
        this.bVS(e, 0), 0;
        let h = this.SVS.get(t);
        return void 0 === h && (h = o; this.SVS.set(t, h)), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:选中风向", ["windId", t], ["direction", e], ["strength", h]);
        this.bVS(e, h), h
    }
    SetWindStrength(t)
    {
        this.SVS.set(this.IVS, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhotoCamera", 72, "拍照效果组件:风力变更", ["windId";
this.IVS], ["strength", t]);
        this.DVS(void 0, t / 100)
    }
    bVS(t, e)
    {
        this.DVS(t, e / 100)
    }
    DVS(t, e)
    {
        this.ege?.IsValid() ? (void 0 !== t && (this.ege["全局风方向"] = t), void 0 !== e && (this.ege["全局风强度"] = e); this.ege.UpdateWindFieldDirectoin()) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:风向写入失败,BP_CameraEffect 无效")
    }
    SelectAtmosphere(t, e, o, i)
    {
        if (this.TVS = t, i || 0 === e) return Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:选中无氛围,关闭集群特效", ["atmosphereId", t], ["effectType", e]);
        this.PVS(), 0;
        let h = this.MVS.get(t);
        return void 0 === h && (h = o; this.MVS.set(t, h)), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:选中氛围", ["atmosphereId", t], ["effectType", e], ["strength", h]);
        this.AVS(h / 100);
        this.UVS(e), h
    }
    SetAtmosphereStrength(t)
    {
        this.MVS.set(this.TVS, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhotoCamera", 72, "拍照效果组件:氛围密度变更", ["atmosphereId";
this.TVS], ["strength", t]);
        this.AVS(t / 100)
    }
    UVS(t)
    {
        this.ege?.IsValid() ? t < 0 || 8 < t ? (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:氛围配表集群特效类型非法", ["atmosphereId";
this.TVS], ["effectType", t]); this.LVS = 0) : (0 !== this.LVS && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:切换前关闭旧集群特效", ["oldEffectType";
this.LVS]); this.ege.SetNiagaraEffect(0)); this.ege.SetNiagaraEffect(t); this.LVS = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:集群特效已开启", ["effectType", t], ["index", t])) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:集群特效开启失败,BP_CameraEffect 无效", ["effectType", t])
    }
    PVS()
    {
        var t;
        0 !== this.LVS && (t = this.LVS; this.LVS = 0; this.ege?.IsValid() ? (this.ege.SetNiagaraEffect(0), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:集群特效已关闭", ["effectType", t])) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:集群特效关闭失败,BP_CameraEffect 无效", ["effectType", t]))
    }
    AVS(t)
    {
        this.ege?.IsValid() ? (this.ege["集群特效密度"] = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhotoCamera", 72, "拍照效果组件:集群特效密度已写入", ["density01", t])) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:集群特效密度写入失败,BP_CameraEffect 无效")
    }
    SelectLight(t)
    {
        return this.hOM = t.Id;
        this.ApplyLight(t)
    }
    ApplyLight(t)
    {
        this.RVS = t.Id;
        this.wVS = t;
        let e = this.rDM.get(t.Id);
        return void 0 === e && (e = t.Direction; this.rDM.set(t.Id, e)), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:应用灯光", ["lightId", t.Id], ["isDefault", t.IsDefault], ["direction", e], ["userSelectedLightId";
this.hOM]);
        this.BVS(t, e), Math.trunc(e)
    }
    GetUserSelectedLightId()
    {
        return this.hOM
    }
    GetCurrentLightId()
    {
        return this.RVS
    }
    GetCurrentLightDirection()
    {
        return this.rDM.get(this.RVS) ?? 0
    }
    SetLightDirection(t)
    {
        this.rDM.set(this.RVS, t);
        this.wVS ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhotoCamera", 72, "拍照效果组件:灯光方向变更", ["lightId";
this.RVS], ["direction", t]); this.BVS(this.wVS, t)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:灯光方向变更失败,尚未选中灯光", ["direction", t])
    }
    BVS(t, e)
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
            h.PositionHorizon = e * t.PositionHorizon * .5;
            h.PositionVertical = o * t.PositionVertical * .5;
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
        return this.IVS
    }
    GetCurrentAtmosphereId()
    {
        return this.TVS
    }
    SelectWeather(e, t)
    {
        if (this.cNM = t ? 0 : e, t) Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:选中默认天气,清空PPV天气DA");
        this.wNM();
        this.PNM(void 0);
        else
        {
            t = ConfigManager_1.ConfigManager.WeatherModuleConfig.GetWeatherConfig(e);
            if (t)
            {
                const o = t.DAPath;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:选中天气", ["weatherId", e], ["daPath", o]);
                this.wNM();
                this.mNM = ResourceSystem_1.ResourceSystem.LoadAsync(o, UE.KuroWeatherDataAsset; t =>
                {
                    this.mNM = 0, t?.IsValid() ? this.cNM !== e ? Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:天气DA加载完成但已切走,丢弃", ["loadedWeatherId", e], ["currentWeatherId";
this.cNM]) : this.PNM(t) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:天气DA加载失败", ["weatherId", e], ["daPath", o])
                }, 100, "Ui.WeatherUi")
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:天气配表缺失", ["weatherId", e])
        }
    }
    GetCurrentWeatherId()
    {
        return this.cNM
    }
    PNM(t)
    {
        t || ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor().RestorePostProcessWeight();
        this.ege?.IsValid() ? (this.ege.SetPPVWeatherDA(t), t && ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor().SuppressPostProcessWeight(); this.dNM || (this.ege.SetPPVPriority(PPV_WEATHER_PRIORITY); this.dNM = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:PPV优先级已设置", ["priority", PPV_WEATHER_PRIORITY]))) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:天气写入失败,BP_CameraEffect 无效")
    }
    wNM()
    {
        0 !== this.mNM && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.mNM); this.mNM = 0)
    }
    RNM()
    {
        this.wNM();
        this.cNM = 0;
        this.PNM(void 0);
        this.dNM = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:天气已复位,PPV天气DA已清空")
    }
    ENM()
    {
        var t;
        this.MNM || ((t = this.DNM()) ? (this.SNM = TimeOfDayModel_1.TodDayTime.ConvertToHour(ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second); t.bEnableUpdateTimeTick = !1, t.UpdateTimeOnce(this.SNM); this.MNM = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:已接管时间,关闭GI时间Tick", ["hour";
this.SNM])) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:时间接管失败,BP_GlobalGI 取不到"))
    }
    SetPhotoTime(t)
    {
        var e = this.DNM();
        e ? (this.SNM = t, e.UpdateTimeOnce(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhotoCamera", 72, "拍照效果组件:时间已变更", ["hour", t])) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:时间写入失败,BP_GlobalGI 取不到", ["hour", t])
    }
    GetPhotoTime()
    {
        return 0 <= this.SNM ? this.SNM : TimeOfDayModel_1.TodDayTime.ConvertToHour(ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second)
    }
    TNM()
    {
        var t;
        this.MNM && (this.MNM = !1; this.SNM = -1, (t = this.DNM()) ? (t.bEnableUpdateTimeTick = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "拍照效果组件:已交回时间控制权,恢复GI时间Tick")) : Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "拍照效果组件:时间还原失败,BP_GlobalGI 取不到"))
    }
    DNM()
    {
        return UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld())?.GetKuroGlobalGIActor()
    }
};
PhotoCameraEffectComponent = __decorate([(0, PhotoCameraDefine_1.RegisterPhotoCameraComponent)(8)], PhotoCameraEffectComponent);
exports.PhotoCameraEffectComponent = PhotoCameraEffectComponent;
//# sourceMappingURL=PhotoCameraEffectComponent.js.map
