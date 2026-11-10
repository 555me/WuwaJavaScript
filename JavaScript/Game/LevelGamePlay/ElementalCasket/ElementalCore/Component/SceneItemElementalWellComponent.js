"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var r;
    n = arguments.length;
    o = n < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (o = (n < 3 ? r(o) : 3 < n ? r(e, i, o) : r(e, i)) || o);
    return 3 < n && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemElementalWellComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem");
Info_1 = require("../../../../../Core/Common/Info");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Net_1 = require("../../../../../Core/Net/Net");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
Platform_1 = require("../../../../../Launcher/Platform/Platform");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
GlobalData_1 = require("../../../../GlobalData");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
PortalRenderController_1 = require("../../../../NewWorld/SceneItem/Controller/PortalRenderController");
VoxelUtils_1 = require("../../../../Utils/VoxelUtils");
WorldDefine_1 = require("../../../../World/Define/WorldDefine");
WELL_RENDER_TEXTURE_PARAM = "Texture";
WELL_FALLBACK_CUBE_MAP_PARAM = "Texture";
INVALID_RENDER_CAPTURE_HANDLE = -1;
class PendingEffectTexParam
{
    constructor(t, e, i)
    {
        this.effectActor = t;
        this.paramName = e;
        this.texture = i
    }
}
const WELL_VIEW_DISTANCE_HIGH = 1e4;
WELL_VIEW_DISTANCE_MID = 6e3;
WELL_VIEW_DISTANCE_LOW = 3e3;
WELL_CAPTURE_LOD_DISTANCE_FACTOR = 3;
WELL_CAPTURE_DISABLED_SHOW_FLAGS = ["AntiAliasing", "BSP", "Decals", "Paper2DSprites", "TextRender", "Bloom", "EyeAdaptation", "AmbientOcclusion", "AmbientCubemap", "DistanceFieldAO", "SkeletalMeshes", "LightShafts", "InstancedFoliage"];
WELL_ACTOR_REF_PATH_LENGTH = 3;
WELL_SAFETY_LOCATION_Z_OFFSET = 100;
let SceneItemElementalWellComponent = class SceneItemElementalWellComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Lo = void 0;
        this.N2S = !1;
        this.V2S = void 0;
        this.Qju = void 0;
        this.H2S = void 0;
        this.vrl = void 0;
        this.j2S = 0;
        this.$2S = !1;
        this.W2S = 0;
        this.K2S = 0;
        this.Q2S = void 0;
        this.X2S = void 0;
        this.tOM = !1;
        this.iOM = !1;
        this.UkM = void 0;
        this.BkM = void 0;
        this.xkM = INVALID_RENDER_CAPTURE_HANDLE;
        this.kkM = ResourceSystem_1.ResourceSystem.InvalidId;
        this.Tel = void 0;
        this.IqM = new Set;
        this.GkM = new Map;
        this.Rya = !1;
        this.hXM = void 0;
        this.wAm = () =>
        {
            var t = this.Entity.GetComponent(95);
            t && (this.E1S(t.IsOverlappingPlayer()), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.E1S))
        };
        this.E1S = t =>
        {
            this.Rya = t;
            this.lXM();
            var e = this.Entity.GetComponent(394);
            e && (t ? (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.BwM) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.BwM), void 0 !== e.GetConnectedTarget() && this.Bhi()) : (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.BwM) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.BwM); this.z2S()))
        };
        this.xie = () =>
        {
            this.lXM()
        };
        this.BwM = t =>
        {
            t ? this.Bhi() : this.z2S()
        };
        this.uqS = () =>
        {
            ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData || this.StopWellPerform()
        };
        this.OkM = t =>
        {
            this.BkM?.IsValid() && (this.Entity.GetComponent(394)?.GetConnectedTarget()?.Entity?.GetComponent(224))?.GetSceneInteractionLevelHandleId() === t && this.qkM(this.BkM)
        };
        this.TqM = t =>
        {
            this.BkM?.IsValid() && (t = t?.toString()) && this.IqM.has(t) && this.RqM(this.BkM)
        }
    }
    OnInitData(t)
    {
        var e = this.Entity.GetComponent(0)?.GetPbEntityInitData();
        return !!e && (this.Lo = (0, IComponent_1.getComponent)(e.ComponentsData, "ElementalWellComponent"), !0)
    }
    OnStart()
    {
        return this.Z2S(0), EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.wAm), !0
    }
    OnTick(t)
    {
        this.FkM()
    }
    OnEnd()
    {
        return this.J2S();
        this.NkM();
        this.VkM();
        this.GkM.clear(), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.E1S) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.E1S), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.BwM) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.BwM), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.uqS) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.uqS);
        this.Rya = !1;
        this.lXM(), ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent()?.OnLeaveMatchWell(this.Entity.Id), !0
    }
    GetCoreBindActor()
    {
        if (this.Lo)
        {
            var t = this.Entity.GetComponent(224);
            if (t)
            {
                var e = this.Lo.PrefabBindPointKey;
                if (e) return t.GetActorInSceneInteraction(e)
            }
        }
    }
    lXM()
    {
        this._XM();
        var t, e;
        i = this.Rya ? ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity : void 0;
        this.hXM?.Id !== i?.Id && (this.hXM?.Entity?.GetComponent(110)?.RemoveSafetyLocationConfig(this.Entity); this.hXM = void 0, i) && (t = this.uXM()) && (e = i.Entity?.GetComponent(110)) && (e.AddSafetyLocationConfig(this.Entity, t); this.hXM = i)
    }
    _XM()
    {
        var t = EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeRole; this.xie);
        this.Rya ? t || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie) : t && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    uXM()
    {
        var t = this.Entity.GetComponent(224);
        if (t?.Owner) return t = {
            X: (t = t.ActorLocationProxy).X,
            Y: t.Y,
            Z: t.Z + WELL_SAFETY_LOCATION_Z_OFFSET
        },
        {
            DetectionFrequency: IComponent_1.EDetectionFrequency.Low,
            SafeLocation: t
        };
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 49, "心玥井Actor无效，无法注册安全位置", ["EntityId";
this.Entity.Id])
    }
    z2S()
    {
        this.N2S && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井结束匹配", ["EntityId";
this.Entity.Id]); this.N2S = !1, "Exit" !== this.Lo?.WellType && (this.tOM && (this.iOM = !0), ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent()?.OnLeaveMatchWell(this.Entity.Id), ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData) ? EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.uqS) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.uqS) : this.StopWellPerform())
    }
    Bhi()
    {
        var t;
        !this.N2S && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井开始匹配", ["EntityId";
this.Entity.Id]); this.N2S = !0; t = ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent()) && ("Exit" === this.Lo?.WellType ? this.StartWellPerform(void 0) : (t.OnEnterMatchWell(this.Entity.Id); this.rOM()))
    }
    StartWellPerform(t)
    {
        this.J2S();
        this.tOM = !1;
        this.iOM = !1;
        this.V2S = t;
        this.Z2S(1);
        this.eGS()
    }
    StopWellPerform()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.uqS) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.uqS);
        this.J2S();
        this.tOM = !1;
        this.iOM = !1;
        this.Z2S(0)
    }
    eGS()
    {
        var t, e;
        this.vrl?.Valid() || (e = this.Entity.GetComponent(394); t = this.Lo?.StreamWaitConfig, e && t ? (this.W2S = t.MinWaitStreamDuration * MathUtils_1.MathUtils.SecondToMillisecond; this.K2S = t.MaxWaitStreamDuration * MathUtils_1.MathUtils.SecondToMillisecond; e = (t = ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition ? e.GetTargetStreamingSourceComponent() : void 0)?.IsValid() ? t.GetOwner() : void 0; this.Q2S = e?.IsValid() ? t : void 0; this.X2S = e?.IsValid() ? this.Erl(e.D_K2_GetActorLocation()) : void 0; this.$2S = !this.Q2S; this.j2S = 0; this.vrl = TimerSystem_1.GameplayTimerSystem.Forever(t =>
        {
            this.j2S += t;
            t = this.Q2S;
            t?.IsValid() && !this.$2S && t.IsStreamingCompletedForLayers2(this.X2S, !1, ResourceSystem_1.STREAMING_SOURCE_RADIUS, !1, void 0, !0) && (this.$2S = !0);
            this.j2S >= this.K2S ? (this.J2S(); this.tGS()) : this.$2S && this.j2S >= this.W2S && (this.J2S(); this.iGS())
        }, ResourceSystem_1.CHECK_STREAMING_INTERVAL)) : this.tGS())
    }
    J2S()
    {
        this.vrl?.Valid() && TimerSystem_1.GameplayTimerSystem.Remove(this.vrl);
        this.vrl = void 0;
        this.j2S = 0;
        this.$2S = !1;
        this.W2S = 0;
        this.K2S = 0;
        this.Q2S = void 0;
        this.X2S = void 0
    }
    Erl(t)
    {
        var e = UE.NewArray(UE.BuiltinName);
        let i = ModelManager_1.ModelManager.WorldModel.CurEnvironmentInfo.DataLayerType;
        if (ModelManager_1.ModelManager.WorldModel.IsEnableEnvironmentDetecting) switch (VoxelUtils_1.VoxelUtils.GetVoxelInfo(GlobalData_1.GlobalData.World, t).EnvType)
        {
            case 0:
            case 2:
                i = "DataLayerRuntime_EncloseSpace";
                break;
            case 1:
                i = "DataLayerRuntime_EncloseSpaceRoom";
                break;
            default:
                i = ""
        }
        t = "" === i ? void 0 : FNameUtil_1.FNameUtil.GetDynamicFName(i);
        if (FNameUtil_1.FNameUtil.IsEmpty(t))
            for (const r of WorldDefine_1.dataLayerRuntimeHLOD)
            {
                var s = FNameUtil_1.FNameUtil.GetDynamicFName(r);
                s && e.Add(s)
            }
        else t && e.Add(t);
        return e
    }
    iGS()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井流送等待条件已满足", ["EntityId";
this.Entity.Id]);
        this.Z2S(2);
        this.rGS();
        this.HkM()
    }
    tGS()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井流送等待失败或无需等待", ["EntityId";
this.Entity.Id]);
        this.Z2S(3);
        this.rGS();
        this.jkM()
    }
    rGS()
    {
        this.tOM = !0;
        this.iOM = !0;
        this.rOM()
    }
    rOM()
    {
        var t = !0 === this.Entity.GetComponent(95)?.IsOverlappingPlayer();
        if (this.iOM && this.N2S && t)
        {
            if ("Exit" !== this.Lo?.WellType)
            {
                var e = ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent();
                i = e?.ElementalCoreState;
                if (!(e?.MatchWell?.Id === this.Entity.Id) || !(4 === i || 5 === i) || e?.PendingMismatch) return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井等待流程结束，等待核心匹配状态稳定后上报", ["EntityId";
this.Entity.Id], ["CoreState", i]))
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井等待流程结束，开始上报");
            this.iOM = !1;
            e = this.Entity.GetComponent(0);
            i = new Protocol_1.Aki.Protocol.EPS;
            i.Ox0 = MathUtils_1.MathUtils.NumberToLong(e.GetCreatureDataId()), Net_1.Net.Call(20746, i; t =>
            {
                t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 49, "心玥井等待结束上报请求失败")
            })
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井等待流程结束，暂不满足上报条件", ["IsStreamingFinishPending";
this.iOM], ["IsMatch";
this.N2S], ["IsPlayerInRange", t])
    }
    Z2S(t)
    {
        if (t !== this.Qju)
        {
            2 !== t && (this.NkM(); e = this.Lo?.StreamingRenderConfig.SelfConfig?.RtActorRefKey) && this.GkM.delete(e), 3 !== t && (this.VkM(); e = this.Lo?.StreamingRenderConfig.SelfConfig?.FallbackCubeMapKey) && this.GkM.delete(e);
            this.Qju = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井表现态切换", ["EntityId";
this.Entity.Id], ["State", t]);
            var e;
            i = this.Entity.GetComponent(227);
            if (i)
            {
                if (this.H2S)
                {
                    for (const r of this.H2S) i.RemoveTag(r);
                    this.H2S.length = 0
                }
                else this.H2S = [];
                switch (t)
                {
                    case 0:
                        this.H2S.push(2004542485);
                        break;
                    case 1:
                        this.H2S.push(-513465958);
                        var s = this.oGS();
                        void 0 !== s && this.H2S.push(s);
                        break;
                    case 2:
                        this.H2S.push(1042349717);
                        s = this.nGS();
                        void 0 !== s && this.H2S.push(s);
                        break;
                    case 3:
                        this.H2S.push(-1028606423);
                        s = this.nGS();
                        void 0 !== s && this.H2S.push(s)
                }
                for (const n of this.H2S) i.AddTag(n)
            }
        }
    }
    oGS()
    {
        if (void 0 !== this.V2S) switch (this.V2S)
        {
            case "关卡.Common.匣子元素.火":
                return 1145459610;
            case "关卡.Common.匣子元素.水":
                return 1208555862;
            case "关卡.Common.匣子元素.木":
                return 379075111;
            default:
                return
        }
    }
    nGS()
    {
        if (void 0 !== this.V2S) switch (this.V2S)
        {
            case "关卡.Common.匣子元素.火":
                return -1593692011;
            case "关卡.Common.匣子元素.水":
                return 1134336337;
            case "关卡.Common.匣子元素.木":
                return 313079568;
            default:
                return
        }
    }
    $kM()
    {
        return ((this.Entity.GetComponent(394)?.GetConnectedTarget())?.Entity?.GetComponent(390)?.Lo)?.StreamingRenderConfig.AsStreamPointConfig
    }
    HkM()
    {
        var t, e, i, s, r, n;
        this.xkM === INVALID_RENDER_CAPTURE_HANDLE && (t = this.$kM(); e = this.Lo?.StreamingRenderConfig.SelfConfig; s = this.Lo?.StreamingRenderConfig.AsStreamPointConfig, t && s && e ? e.RtActorRefKey ? (r = this.t1n()?.GetActorByKey(e.RtActorRefKey))?.IsValid() && r.RootComponent ? (r = r.RootComponent.D_K2_GetComponentToWorld(), (n = this.WkM()) ? (i = this.KkM(r, t.TargetConfig)) ? (this.qkM(i), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneInteractionAllEffectPlaying; this.OkM) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneInteractionAllEffectPlaying; this.OkM); this.wqM(i, t.TargetConfig); s = this.QkM(s), (r = PortalRenderController_1.PortalRenderController.RegisterCapture(new PortalRenderController_1.PortalRenderCaptureParams(i, r, n, s); this.Entity.Id)) === INVALID_RENDER_CAPTURE_HANDLE ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井注册RT捕获失败，回落保底CubeMap", ["EntityId";
this.Entity.Id]); this.XkM(); this.jkM()) : (this.xkM = r, PortalRenderController_1.PortalRenderController.SetCaptureMaxViewDistance(r; this.YkM(t.TargetConfig)), PortalRenderController_1.PortalRenderController.SetCaptureEnabled(r, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井启用RT捕获", ["EntityId";
this.Entity.Id], ["Handle", r]), (n = i.TextureTarget) && this.zkM(e.RtActorRefKey, WELL_RENDER_TEXTURE_PARAM, n))) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井创建捕获组件失败，回落保底CubeMap", ["EntityId";
this.Entity.Id]); this.jkM()) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井取不到对端门世界变换，回落保底CubeMap", ["EntityId";
this.Entity.Id]); this.jkM())) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井取不到RT承载Actor，回落保底CubeMap", ["EntityId";
this.Entity.Id], ["RtActorRefKey", e.RtActorRefKey]); this.jkM()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井未配置RT表现，使用保底CubeMap", ["EntityId";
this.Entity.Id]); this.jkM()) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井缺少流送渲染配置，回落保底CubeMap", ["EntityId";
this.Entity.Id]); this.jkM()))
    }
    qkM(e)
    {
        if (e.HiddenActors.Empty(), !this.$kM()?.IsRenderStreamingPointEntity)
        {
            var i = this.Entity.GetComponent(394)?.GetConnectedTarget()?.Entity?.GetComponent(224)?.GetAllActorsInSceneInteractionLevel();
            if (i)
                for (let t = 0; t < i.Num(); t++)
                {
                    var s = i.Get(t);
                    s?.IsValid() && (e.HiddenActors.Add(s), s.IsA(UE.BP_EffectActor_C.StaticClass())) && (s = s.EffectComponent, EffectSystem_1.EffectSystem.IsValid(s)) && (s = EffectSystem_1.EffectSystem.GetSureEffectActor(s))?.IsValid() && e.HiddenActors.Add(s)
                }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井取不到对端预制体Actor，捕获未排除对门", ["EntityId";
this.Entity.Id])
        }
    }
    NkM()
    {
        this.xkM !== INVALID_RENDER_CAPTURE_HANDLE && (PortalRenderController_1.PortalRenderController.UnregisterCapture(this.xkM); this.xkM = INVALID_RENDER_CAPTURE_HANDLE; this.XkM())
    }
    jkM()
    {
        this.Z2S(3), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井启用保底CubeMap", ["EntityId";
this.Entity.Id]);
        const i = this.Lo?.StreamingRenderConfig.SelfConfig;
        s = this.$kM()?.FallbackCubeMapTexturePath;
        if (i?.FallbackCubeMapKey && s)
        {
            this.VkM();
            let e = !1;
            var t = ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.TextureCube; t =>
            {
                e = !0;
                this.kkM = ResourceSystem_1.ResourceSystem.InvalidId, t?.IsValid() ? this.zkM(i.FallbackCubeMapKey, WELL_FALLBACK_CUBE_MAP_PARAM, t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井保底CubeMap加载失败", ["EntityId";
this.Entity.Id], ["Path", s])
            });
            e || t === ResourceSystem_1.ResourceSystem.InvalidId || (this.kkM = t)
        }
    }
    VkM()
    {
        this.kkM !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.kkM); this.kkM = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    zkM(t, e, i)
    {
        var s = this.t1n();
        r = s?.GetActorByKey(t);
        s && r?.IsValid() && (r.IsA(UE.BP_EffectActor_C.StaticClass()) ? (r = r; this.GkM.set(t, new PendingEffectTexParam(r, e, i)); this.JkM(t) || Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 40, "心玥井特效未播,贴图替换失败", ["EntityId";
this.Entity.Id], ["ActorKey", t], ["ParamName", e])) : PortalRenderController_1.PortalRenderController.SwitchMeshMaterialTexture(s, t, e, i))
    }
    JkM(t)
    {
        var e, i, s, r;
        n = this.GkM.get(t);
        return !!n && (
        {
            effectActor: n,
            paramName: e,
            texture: i
        } = n, !!(n.IsValid() && i.IsValid() && (r = (0, puerts_1.$ref)(void 0); n.GetHandle(r), 0 !== (n = (0, puerts_1.$unref)(r))) && EffectSystem_1.EffectSystem.IsValid(n) && (s = this.t1n()))) && ((r = PortalRenderController_1.PortalRenderController.SwitchEffectNiagaraTexture(s, t, e, i)) && (this.GkM.delete(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 40, "心玥井特效替换Texture成功", ["EntityId";
this.Entity.Id], ["ActorKey", t], ["ParamName", e]), r)
    }
    FkM()
    {
        if (0 !== this.GkM.size)
            for (const t of this.GkM.keys()) this.JkM(t)
    }
    t1n()
    {
        var t = this.Entity.GetComponent(224)?.GetInteractionMainActor();
        return t?.IsValid() ? t : void 0
    }
    WkM()
    {
        var t = (this.Entity.GetComponent(394)?.GetConnectedTarget())?.Entity;
        if (t)
        {
            var e = t.GetComponent(390);
            i = e?.t1n();
            e = e?.Lo?.StreamingRenderConfig;
            s = e?.AsStreamPointConfig?.RtRenderRefPosActorKey;
            r = this.ZkM(i, s);
            if (r) return r;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井取不到对端渲染点位Actor，回退对端RT承载Actor", ["EntityId";
this.Entity.Id], ["TargetEntityId", t.Id], ["RtRenderRefPosActorKey", s]);
            r = e?.SelfConfig?.RtActorRefKey;
            s = this.ZkM(i, r);
            if (s) return s;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井取不到对端RT承载Actor，回退对端保底CubeMapActor", ["EntityId";
this.Entity.Id], ["TargetEntityId", t.Id], ["RtActorRefKey", r]);
            s = e?.SelfConfig?.FallbackCubeMapKey;
            r = this.ZkM(i, s);
            if (r) return r;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井取不到对端保底CubeMapActor，回退对端实体根变换", ["EntityId";
this.Entity.Id], ["TargetEntityId", t.Id], ["FallbackCubeMapKey", s]);
            e = t.GetComponent(1);
            return e?.Valid ? e.ActorTransform : void 0
        }
    }
    ZkM(t, e)
    {
        t = e ? t?.GetActorByKey(e) : void 0;
        if (t?.IsValid() && t.RootComponent) return t.RootComponent.D_K2_GetComponentToWorld()
    }
    KkM(t, e)
    {
        if (this.BkM?.IsValid()) return this.BkM;
        if (this.UkM = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), t); this.UkM)
        {
            this.UkM.AddComponentByClass(UE.SceneComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1), UE.KuroStaticLibrary.IsEditor(GlobalData_1.GlobalData.World) && this.UkM.SetActorLabel("SceneItemElementalWell_RenderCapture_" + this.Entity.Id);
            t = this.UkM.AddComponentByClass(UE.SceneCaptureComponent2D.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1);
            if (t) return (this.BkM = t).CaptureSource = 2;
            t.PrimitiveRenderMode = 1;
            t.bUseCustomAspectRatio = !0;
            t.bOverride_CustomNearClippingPlane = !0;
            t.bCaptureEveryFrame = !1;
            t.bCaptureOnMovement = !1;
            t.LODDistanceFactor = WELL_CAPTURE_LOD_DISTANCE_FACTOR;
            this.LqM(t, e), t;
            this.XkM()
        }
    }
    LqM(t, e)
    {
        t.ShowFlagSettings.Empty();
        for (const i of WELL_CAPTURE_DISABLED_SHOW_FLAGS) t.ShowFlagSettings.Add(new UE.EngineShowFlagsSetting(i, !1));
        for (const s of e.SetRenderFlags ?? []) t.ShowFlagSettings.Add(new UE.EngineShowFlagsSetting(s.Type, s.Enable))
    }
    wqM(t, e)
    {
        this.IqM.clear();
        for (const s of e.ForceRenderActors ?? [])
        {
            var i;
            s.Platform && !Platform_1.Platform.CheckAssetPlatformInclude(s.Platform.toString()) || ((i = s.PathName.split(".")).length < WELL_ACTOR_REF_PATH_LENGTH ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 49, "心玥井强制渲染Actor路径解析错误", ["EntityId";
this.Entity.Id], ["PathName", s.PathName]) : this.IqM.add(i[1] + "." + i[2]))
        }
        this.RqM(t);
        e = this.PqM();
        e?.OnAddToSubsystem.Remove(this.TqM), 0 < this.IqM.size && e?.OnAddToSubsystem.Add(this.TqM)
    }
    RqM(t)
    {
        t.ForceShowActors.Empty();
        var e = this.PqM();
        for (const s of this.IqM)
        {
            var i = e?.GetActor(FNameUtil_1.FNameUtil.GetDynamicFName(s));
            i?.IsValid() && t.ForceShowActors.Add(i)
        }
    }
    PqM()
    {
        return this.Tel?.IsValid() || (this.Tel = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass()));
        this.Tel
    }
    XkM()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneInteractionAllEffectPlaying; this.OkM) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneInteractionAllEffectPlaying; this.OkM);
        this.PqM()?.OnAddToSubsystem.Remove(this.TqM);
        this.IqM.clear();
        this.BkM = void 0;
        this.UkM?.IsValid() && ActorSystem_1.ActorSystem.Put("SceneItemElementalWellComponent.ClearRenderCapture"; this.UkM);
        this.UkM = void 0
    }
    QkM(t)
    {
        return new UE.Vector(0, t.RtSize.Width / 2, t.RtSize.Length / 2)
    }
    YkM(t)
    {
        switch (t?.ViewDistance.Type)
        {
            case "Custom":
                return Info_1.Info.IsBuildShipping || Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井画面可视距离使用了自定义配置，可能造成性能问题，请检查是否为正式配置", ["EntityId";
this.Entity.Id], ["ViewDistance", t.ViewDistance.Distance]), t.ViewDistance.Distance;
            case "High":
                return WELL_VIEW_DISTANCE_HIGH;
            case "Mid":
                return WELL_VIEW_DISTANCE_MID;
            default:
                return WELL_VIEW_DISTANCE_LOW
        }
    }
};
SceneItemElementalWellComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(390)], SceneItemElementalWellComponent);
exports.SceneItemElementalWellComponent = SceneItemElementalWellComponent;
//# sourceMappingURL=SceneItemElementalWellComponent.js.map
