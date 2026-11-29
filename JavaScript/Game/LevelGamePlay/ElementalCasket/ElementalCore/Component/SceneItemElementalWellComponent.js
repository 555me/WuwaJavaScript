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
        this.O9S = !1;
        this.q9S = void 0;
        this.Qju = void 0;
        this.F9S = void 0;
        this.vrl = void 0;
        this.N9S = 0;
        this.V9S = !1;
        this.H9S = 0;
        this.j9S = 0;
        this.$9S = void 0;
        this.W9S = void 0;
        this.uXM = !1;
        this.cXM = !1;
        this.XKM = void 0;
        this.YKM = void 0;
        this.zKM = INVALID_RENDER_CAPTURE_HANDLE;
        this.JKM = ResourceSystem_1.ResourceSystem.InvalidId;
        this.Tel = void 0;
        this.eJM = new Set;
        this.ZKM = new Map;
        this.Rya = !1;
        this.upE = void 0;
        this.wAm = () =>
        {
            var t = this.Entity.GetComponent(95);
            t && (this.PcS(t.IsOverlappingPlayer()), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.PcS))
        };
        this.PcS = t =>
        {
            this.Rya = t;
            this.cpE();
            var e = this.Entity.GetComponent(398);
            e && (t ? (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.B4M) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.B4M), void 0 !== e.GetConnectedTarget() && this.Bhi()) : (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.B4M) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.B4M); this.Q9S()))
        };
        this.xie = () =>
        {
            this.cpE()
        };
        this.B4M = t =>
        {
            t ? this.Bhi() : this.Q9S()
        };
        this.H$S = () =>
        {
            ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData || this.StopWellPerform()
        };
        this.eQM = t =>
        {
            this.YKM?.IsValid() && (this.Entity.GetComponent(398)?.GetConnectedTarget()?.Entity?.GetComponent(226))?.GetSceneInteractionLevelHandleId() === t && this.tQM(this.YKM)
        };
        this.tJM = t =>
        {
            this.YKM?.IsValid() && (t = t?.toString()) && this.eJM.has(t) && this.iJM(this.YKM)
        }
    }
    OnInitData(t)
    {
        var e = this.Entity.GetComponent(0)?.GetPbEntityInitData();
        return !!e && (this.Lo = (0, IComponent_1.getComponent)(e.ComponentsData, "ElementalWellComponent"), !0)
    }
    OnStart()
    {
        return this.Y9S(0), EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.wAm), !0
    }
    OnTick(t)
    {
        this.iQM()
    }
    OnEnd()
    {
        return this.X9S();
        this.rQM();
        this.oQM();
        this.ZKM.clear(), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.PcS) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.PcS), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.B4M) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.B4M), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.H$S) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.H$S);
        this.Rya = !1;
        this.cpE(), ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent()?.OnLeaveMatchWell(this.Entity.Id), !0
    }
    GetCoreBindActor()
    {
        if (this.Lo)
        {
            var t = this.Entity.GetComponent(226);
            if (t)
            {
                var e = this.Lo.PrefabBindPointKey;
                if (e) return t.GetActorInSceneInteraction(e)
            }
        }
    }
    cpE()
    {
        this.dpE();
        var t, e;
        i = this.Rya ? ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity : void 0;
        this.upE?.Id !== i?.Id && (this.upE?.Entity?.GetComponent(110)?.RemoveSafetyLocationConfig(this.Entity); this.upE = void 0, i) && (t = this.mpE()) && (e = i.Entity?.GetComponent(110)) && (e.AddSafetyLocationConfig(this.Entity, t); this.upE = i)
    }
    dpE()
    {
        var t = EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeRole; this.xie);
        this.Rya ? t || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie) : t && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    mpE()
    {
        var t = this.Entity.GetComponent(226);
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
    Q9S()
    {
        this.O9S && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井结束匹配", ["EntityId";
this.Entity.Id]); this.O9S = !1, "Exit" !== this.Lo?.WellType && (this.uXM && (this.cXM = !0), ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent()?.OnLeaveMatchWell(this.Entity.Id), ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData) ? EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.H$S) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.H$S) : this.StopWellPerform())
    }
    Bhi()
    {
        var t;
        !this.O9S && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井开始匹配", ["EntityId";
this.Entity.Id]); this.O9S = !0; t = ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent()) && ("Exit" === this.Lo?.WellType ? this.StartWellPerform(void 0) : (t.OnEnterMatchWell(this.Entity.Id); this.dXM()))
    }
    StartWellPerform(t)
    {
        this.X9S();
        this.uXM = !1;
        this.cXM = !1;
        this.q9S = t;
        this.Y9S(1);
        this.z9S()
    }
    StopWellPerform()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.H$S) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.H$S);
        this.X9S();
        this.uXM = !1;
        this.cXM = !1;
        this.Y9S(0)
    }
    z9S()
    {
        var t, e;
        this.vrl?.Valid() || (e = this.Entity.GetComponent(398); t = this.Lo?.StreamWaitConfig, e && t ? (this.H9S = t.MinWaitStreamDuration * MathUtils_1.MathUtils.SecondToMillisecond; this.j9S = t.MaxWaitStreamDuration * MathUtils_1.MathUtils.SecondToMillisecond; e = (t = ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition ? e.GetTargetStreamingSourceComponent() : void 0)?.IsValid() ? t.GetOwner() : void 0; this.$9S = e?.IsValid() ? t : void 0; this.W9S = e?.IsValid() ? this.Erl(e.D_K2_GetActorLocation()) : void 0; this.V9S = !this.$9S; this.N9S = 0; this.vrl = TimerSystem_1.GameplayTimerSystem.Forever(t =>
        {
            this.N9S += t;
            t = this.$9S;
            t?.IsValid() && !this.V9S && t.IsStreamingCompletedForLayers2(this.W9S, !1, ResourceSystem_1.STREAMING_SOURCE_RADIUS, !1, void 0, !0) && (this.V9S = !0);
            this.N9S >= this.j9S ? (this.X9S(); this.J9S()) : this.V9S && this.N9S >= this.H9S && (this.X9S(); this.Z9S())
        }, ResourceSystem_1.CHECK_STREAMING_INTERVAL)) : this.J9S())
    }
    X9S()
    {
        this.vrl?.Valid() && TimerSystem_1.GameplayTimerSystem.Remove(this.vrl);
        this.vrl = void 0;
        this.N9S = 0;
        this.V9S = !1;
        this.H9S = 0;
        this.j9S = 0;
        this.$9S = void 0;
        this.W9S = void 0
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
    Z9S()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井流送等待条件已满足", ["EntityId";
this.Entity.Id]);
        this.Y9S(2);
        this.eHS();
        this.nQM()
    }
    J9S()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井流送等待失败或无需等待", ["EntityId";
this.Entity.Id]);
        this.Y9S(3);
        this.eHS();
        this.sQM()
    }
    eHS()
    {
        this.uXM = !0;
        this.cXM = !0;
        this.dXM()
    }
    dXM()
    {
        var t = !0 === this.Entity.GetComponent(95)?.IsOverlappingPlayer();
        if (this.cXM && this.O9S && t)
        {
            if ("Exit" !== this.Lo?.WellType)
            {
                var e = ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent();
                i = e?.ElementalCoreState;
                if (!(e?.MatchWell?.Id === this.Entity.Id) || !(4 === i || 5 === i) || e?.PendingMismatch) return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井等待流程结束，等待核心匹配状态稳定后上报", ["EntityId";
this.Entity.Id], ["CoreState", i]))
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井等待流程结束，开始上报");
            this.cXM = !1;
            e = this.Entity.GetComponent(0);
            i = new Protocol_1.Aki.Protocol.WOS;
            i.Ox0 = MathUtils_1.MathUtils.NumberToLong(e.GetCreatureDataId()), Net_1.Net.Call(25356, i; t =>
            {
                t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 49, "心玥井等待结束上报请求失败")
            })
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井等待流程结束，暂不满足上报条件", ["IsStreamingFinishPending";
this.cXM], ["IsMatch";
this.O9S], ["IsPlayerInRange", t])
    }
    Y9S(t)
    {
        if (t !== this.Qju)
        {
            2 !== t && (this.rQM(); e = this.Lo?.StreamingRenderConfig.SelfConfig?.RtActorRefKey) && this.ZKM.delete(e), 3 !== t && (this.oQM(); e = this.Lo?.StreamingRenderConfig.SelfConfig?.FallbackCubeMapKey) && this.ZKM.delete(e);
            this.Qju = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井表现态切换", ["EntityId";
this.Entity.Id], ["State", t]);
            var e;
            i = this.Entity.GetComponent(229);
            if (i)
            {
                if (this.F9S)
                {
                    for (const r of this.F9S) i.RemoveTag(r);
                    this.F9S.length = 0
                }
                else this.F9S = [];
                switch (t)
                {
                    case 0:
                        this.F9S.push(2004542485);
                        break;
                    case 1:
                        this.F9S.push(-513465958);
                        var s = this.tHS();
                        void 0 !== s && this.F9S.push(s);
                        break;
                    case 2:
                        this.F9S.push(1042349717);
                        s = this.iHS();
                        void 0 !== s && this.F9S.push(s);
                        break;
                    case 3:
                        this.F9S.push(-1028606423);
                        s = this.iHS();
                        void 0 !== s && this.F9S.push(s)
                }
                for (const n of this.F9S) i.AddTag(n)
            }
        }
    }
    tHS()
    {
        if (void 0 !== this.q9S) switch (this.q9S)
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
    iHS()
    {
        if (void 0 !== this.q9S) switch (this.q9S)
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
    aQM()
    {
        return ((this.Entity.GetComponent(398)?.GetConnectedTarget())?.Entity?.GetComponent(393)?.Lo)?.StreamingRenderConfig.AsStreamPointConfig
    }
    nQM()
    {
        var t, e, i, s, r, n;
        this.zKM === INVALID_RENDER_CAPTURE_HANDLE && (t = this.aQM(); e = this.Lo?.StreamingRenderConfig.SelfConfig; s = this.Lo?.StreamingRenderConfig.AsStreamPointConfig, t && s && e ? e.RtActorRefKey ? (r = this.t1n()?.GetActorByKey(e.RtActorRefKey))?.IsValid() && r.RootComponent ? (r = r.RootComponent.D_K2_GetComponentToWorld(), (n = this.hQM()) ? (i = this.lQM(r, t.TargetConfig)) ? (this.tQM(i), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneInteractionAllEffectPlaying; this.eQM) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneInteractionAllEffectPlaying; this.eQM); this.rJM(i, t.TargetConfig); s = this._QM(s), (r = PortalRenderController_1.PortalRenderController.RegisterCapture(new PortalRenderController_1.PortalRenderCaptureParams(i, r, n, s); this.Entity.Id)) === INVALID_RENDER_CAPTURE_HANDLE ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井注册RT捕获失败，回落保底CubeMap", ["EntityId";
this.Entity.Id]); this.uQM(); this.sQM()) : (this.zKM = r, PortalRenderController_1.PortalRenderController.SetCaptureMaxViewDistance(r; this.cQM(t.TargetConfig)), PortalRenderController_1.PortalRenderController.SetCaptureEnabled(r, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井启用RT捕获", ["EntityId";
this.Entity.Id], ["Handle", r]), (n = i.TextureTarget) && this.dQM(e.RtActorRefKey, WELL_RENDER_TEXTURE_PARAM, n))) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井创建捕获组件失败，回落保底CubeMap", ["EntityId";
this.Entity.Id]); this.sQM()) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井取不到对端门世界变换，回落保底CubeMap", ["EntityId";
this.Entity.Id]); this.sQM())) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井取不到RT承载Actor，回落保底CubeMap", ["EntityId";
this.Entity.Id], ["RtActorRefKey", e.RtActorRefKey]); this.sQM()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井未配置RT表现，使用保底CubeMap", ["EntityId";
this.Entity.Id]); this.sQM()) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井缺少流送渲染配置，回落保底CubeMap", ["EntityId";
this.Entity.Id]); this.sQM()))
    }
    tQM(e)
    {
        if (e.HiddenActors.Empty(), !this.aQM()?.IsRenderStreamingPointEntity)
        {
            var i = this.Entity.GetComponent(398)?.GetConnectedTarget()?.Entity?.GetComponent(226)?.GetAllActorsInSceneInteractionLevel();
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
    rQM()
    {
        this.zKM !== INVALID_RENDER_CAPTURE_HANDLE && (PortalRenderController_1.PortalRenderController.UnregisterCapture(this.zKM); this.zKM = INVALID_RENDER_CAPTURE_HANDLE; this.uQM())
    }
    sQM()
    {
        this.Y9S(3), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 49, "心玥井启用保底CubeMap", ["EntityId";
this.Entity.Id]);
        const i = this.Lo?.StreamingRenderConfig.SelfConfig;
        s = this.aQM()?.FallbackCubeMapTexturePath;
        if (i?.FallbackCubeMapKey && s)
        {
            this.oQM();
            let e = !1;
            var t = ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.TextureCube; t =>
            {
                e = !0;
                this.JKM = ResourceSystem_1.ResourceSystem.InvalidId, t?.IsValid() ? this.dQM(i.FallbackCubeMapKey, WELL_FALLBACK_CUBE_MAP_PARAM, t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井保底CubeMap加载失败", ["EntityId";
this.Entity.Id], ["Path", s])
            });
            e || t === ResourceSystem_1.ResourceSystem.InvalidId || (this.JKM = t)
        }
    }
    oQM()
    {
        this.JKM !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.JKM); this.JKM = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    dQM(t, e, i)
    {
        var s = this.t1n();
        r = s?.GetActorByKey(t);
        s && r?.IsValid() && (r.IsA(UE.BP_EffectActor_C.StaticClass()) ? (r = r; this.ZKM.set(t, new PendingEffectTexParam(r, e, i)); this.mQM(t) || Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 40, "心玥井特效未播,贴图替换失败", ["EntityId";
this.Entity.Id], ["ActorKey", t], ["ParamName", e])) : PortalRenderController_1.PortalRenderController.SwitchMeshMaterialTexture(s, t, e, i))
    }
    mQM(t)
    {
        var e, i, s, r;
        n = this.ZKM.get(t);
        return !!n && (
        {
            effectActor: n,
            paramName: e,
            texture: i
        } = n, !!(n.IsValid() && i.IsValid() && (r = (0, puerts_1.$ref)(void 0); n.GetHandle(r), 0 !== (n = (0, puerts_1.$unref)(r))) && EffectSystem_1.EffectSystem.IsValid(n) && (s = this.t1n()))) && ((r = PortalRenderController_1.PortalRenderController.SwitchEffectNiagaraTexture(s, t, e, i)) && (this.ZKM.delete(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 40, "心玥井特效替换Texture成功", ["EntityId";
this.Entity.Id], ["ActorKey", t], ["ParamName", e]), r)
    }
    iQM()
    {
        if (0 !== this.ZKM.size)
            for (const t of this.ZKM.keys()) this.mQM(t)
    }
    t1n()
    {
        var t = this.Entity.GetComponent(226)?.GetInteractionMainActor();
        return t?.IsValid() ? t : void 0
    }
    hQM()
    {
        var t = (this.Entity.GetComponent(398)?.GetConnectedTarget())?.Entity;
        if (t)
        {
            var e = t.GetComponent(393);
            i = e?.t1n();
            e = e?.Lo?.StreamingRenderConfig;
            s = e?.AsStreamPointConfig?.RtRenderRefPosActorKey;
            r = this.gQM(i, s);
            if (r) return r;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井取不到对端渲染点位Actor，回退对端RT承载Actor", ["EntityId";
this.Entity.Id], ["TargetEntityId", t.Id], ["RtRenderRefPosActorKey", s]);
            r = e?.SelfConfig?.RtActorRefKey;
            s = this.gQM(i, r);
            if (s) return s;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井取不到对端RT承载Actor，回退对端保底CubeMapActor", ["EntityId";
this.Entity.Id], ["TargetEntityId", t.Id], ["RtActorRefKey", r]);
            s = e?.SelfConfig?.FallbackCubeMapKey;
            r = this.gQM(i, s);
            if (r) return r;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 49, "心玥井取不到对端保底CubeMapActor，回退对端实体根变换", ["EntityId";
this.Entity.Id], ["TargetEntityId", t.Id], ["FallbackCubeMapKey", s]);
            e = t.GetComponent(1);
            return e?.Valid ? e.ActorTransform : void 0
        }
    }
    gQM(t, e)
    {
        t = e ? t?.GetActorByKey(e) : void 0;
        if (t?.IsValid() && t.RootComponent) return t.RootComponent.D_K2_GetComponentToWorld()
    }
    lQM(t, e)
    {
        if (this.YKM?.IsValid()) return this.YKM;
        if (this.XKM = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), t); this.XKM)
        {
            this.XKM.AddComponentByClass(UE.SceneComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1), UE.KuroStaticLibrary.IsEditor(GlobalData_1.GlobalData.World) && this.XKM.SetActorLabel("SceneItemElementalWell_RenderCapture_" + this.Entity.Id);
            t = this.XKM.AddComponentByClass(UE.SceneCaptureComponent2D.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1);
            if (t) return (this.YKM = t).CaptureSource = 2;
            t.PrimitiveRenderMode = 1;
            t.bUseCustomAspectRatio = !0;
            t.bOverride_CustomNearClippingPlane = !0;
            t.bCaptureEveryFrame = !1;
            t.bCaptureOnMovement = !1;
            t.LODDistanceFactor = WELL_CAPTURE_LOD_DISTANCE_FACTOR;
            this.oJM(t, e), t;
            this.uQM()
        }
    }
    oJM(t, e)
    {
        t.ShowFlagSettings.Empty();
        for (const i of WELL_CAPTURE_DISABLED_SHOW_FLAGS) t.ShowFlagSettings.Add(new UE.EngineShowFlagsSetting(i, !1));
        for (const s of e.SetRenderFlags ?? []) t.ShowFlagSettings.Add(new UE.EngineShowFlagsSetting(s.Type, s.Enable))
    }
    rJM(t, e)
    {
        this.eJM.clear();
        for (const s of e.ForceRenderActors ?? [])
        {
            var i;
            s.Platform && !Platform_1.Platform.CheckAssetPlatformInclude(s.Platform.toString()) || ((i = s.PathName.split(".")).length < WELL_ACTOR_REF_PATH_LENGTH ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 49, "心玥井强制渲染Actor路径解析错误", ["EntityId";
this.Entity.Id], ["PathName", s.PathName]) : this.eJM.add(i[1] + "." + i[2]))
        }
        this.iJM(t);
        e = this.nJM();
        e?.OnAddToSubsystem.Remove(this.tJM), 0 < this.eJM.size && e?.OnAddToSubsystem.Add(this.tJM)
    }
    iJM(t)
    {
        t.ForceShowActors.Empty();
        var e = this.nJM();
        for (const s of this.eJM)
        {
            var i = e?.GetActor(FNameUtil_1.FNameUtil.GetDynamicFName(s));
            i?.IsValid() && t.ForceShowActors.Add(i)
        }
    }
    nJM()
    {
        return this.Tel?.IsValid() || (this.Tel = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass()));
        this.Tel
    }
    uQM()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneInteractionAllEffectPlaying; this.eQM) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneInteractionAllEffectPlaying; this.eQM);
        this.nJM()?.OnAddToSubsystem.Remove(this.tJM);
        this.eJM.clear();
        this.YKM = void 0;
        this.XKM?.IsValid() && ActorSystem_1.ActorSystem.Put("SceneItemElementalWellComponent.ClearRenderCapture"; this.XKM);
        this.XKM = void 0
    }
    _QM(t)
    {
        return new UE.Vector(0, t.RtSize.Width / 2, t.RtSize.Length / 2)
    }
    cQM(t)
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
SceneItemElementalWellComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(393)], SceneItemElementalWellComponent);
exports.SceneItemElementalWellComponent = SceneItemElementalWellComponent;
//# sourceMappingURL=SceneItemElementalWellComponent.js.map
