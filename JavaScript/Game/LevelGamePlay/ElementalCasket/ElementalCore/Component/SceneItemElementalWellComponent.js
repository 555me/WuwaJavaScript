"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s)
{
    var r;
    n = arguments.length;
    o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
    else
        for (var h = e.length - 1; 0 <= h; h--)(r = e[h]) && (o = (n < 3 ? r(o) : 3 < n ? r(t, i, o) : r(t, i)) || o);
    return 3 < n && o && Object.defineProperty(t, i, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemElementalWellComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Net_1 = require("../../../../../Core/Net/Net");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../GlobalData");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
VoxelUtils_1 = require("../../../../Utils/VoxelUtils");
WorldDefine_1 = require("../../../../World/Define/WorldDefine");
let SceneItemElementalWellComponent = class SceneItemElementalWellComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Lo = void 0;
        this.iES = !1;
        this.rES = void 0;
        this.Qju = void 0;
        this.oES = void 0;
        this.vrl = void 0;
        this.nES = 0;
        this.sES = !1;
        this.aES = 0;
        this.hES = 0;
        this.lES = void 0;
        this._ES = void 0;
        this.wAm = () =>
        {
            var e = this.Entity.GetComponent(94);
            e && (this.XZy(e.IsOverlappingPlayer()), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.XZy))
        };
        this.XZy = e =>
        {
            var t = this.Entity.GetComponent(392);
            t && (e ? (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.E1M) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.E1M), void 0 !== t.GetConnectedTarget() && this.Bhi()) : (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.E1M) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.E1M); this.cES()))
        };
        this.E1M = e =>
        {
            e ? this.Bhi() : this.cES()
        };
        this.oTS = () =>
        {
            ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData || this.StopWellPerform()
        }
    }
    OnInitData(e)
    {
        var t = this.Entity.GetComponent(0)?.GetPbEntityInitData();
        return !!t && (this.Lo = (0, IComponent_1.getComponent)(t.ComponentsData, "ElementalWellComponent"), !0)
    }
    OnStart()
    {
        return this.mES(0), EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.wAm), !0
    }
    OnEnd()
    {
        return this.dES(), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.XZy) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal; this.XZy), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.E1M) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnStreamingTriggerConnected; this.E1M), ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent()?.OnLeaveMatchWell(this.Entity.Id), !0
    }
    GetCoreBindActor()
    {
        if (this.Lo)
        {
            var e = this.Entity.GetComponent(222);
            if (e)
            {
                var t = this.Lo.PrefabBindPointKey;
                if (t) return e.GetActorInSceneInteraction(t)
            }
        }
    }
    cES()
    {
        this.iES && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井结束匹配", ["EntityId";
this.Entity.Id]); this.iES = !1, "Exit" === this.Lo?.WellType && this.StopWellPerform(), ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent()?.OnLeaveMatchWell(this.Entity.Id), ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData ? EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.oTS) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.oTS) : this.StopWellPerform())
    }
    Bhi()
    {
        var e;
        !this.iES && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井开始匹配", ["EntityId";
this.Entity.Id]); this.iES = !0; e = ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent()) && ("Exit" === this.Lo?.WellType ? this.StartWellPerform(void 0) : e.OnEnterMatchWell(this.Entity.Id))
    }
    StartWellPerform(e)
    {
        this.rES = e;
        this.mES(1);
        this.gES()
    }
    StopWellPerform()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.oTS) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnElementalFoundationCoreChanged; this.oTS);
        this.dES();
        this.mES(0)
    }
    gES()
    {
        var e, t;
        this.vrl?.Valid() || (t = this.Entity.GetComponent(392); e = this.Lo?.StreamWaitConfig, t && e ? (this.aES = e.MinWaitStreamDuration * MathUtils_1.MathUtils.SecondToMillisecond; this.hES = e.MaxWaitStreamDuration * MathUtils_1.MathUtils.SecondToMillisecond; t = (e = ModelManager_1.ModelManager.GameModeModel?.UseWorldPartition ? t.GetTargetStreamingSourceComponent() : void 0)?.IsValid() ? e.GetOwner() : void 0; this.lES = t?.IsValid() ? e : void 0; this._ES = t?.IsValid() ? this.Erl(t.D_K2_GetActorLocation()) : void 0; this.sES = !this.lES; this.nES = 0; this.vrl = TimerSystem_1.GameplayTimerSystem.Forever(e =>
        {
            this.nES += e;
            e = this.lES;
            e?.IsValid() && !this.sES && e.IsStreamingCompletedForLayers2(this._ES, !1, ResourceSystem_1.STREAMING_SOURCE_RADIUS, !1, void 0, !0) && (this.sES = !0);
            this.nES >= this.hES ? (this.dES(); this.fES()) : this.sES && this.nES >= this.aES && (this.dES(); this.CES())
        }, ResourceSystem_1.CHECK_STREAMING_INTERVAL)) : this.fES())
    }
    dES()
    {
        this.vrl?.Valid() && TimerSystem_1.GameplayTimerSystem.Remove(this.vrl);
        this.vrl = void 0;
        this.nES = 0;
        this.sES = !1;
        this.aES = 0;
        this.hES = 0;
        this.lES = void 0;
        this._ES = void 0
    }
    Erl(e)
    {
        var t = UE.NewArray(UE.BuiltinName);
        let i = ModelManager_1.ModelManager.WorldModel.CurEnvironmentInfo.DataLayerType;
        if (ModelManager_1.ModelManager.WorldModel.IsEnableEnvironmentDetecting) switch (VoxelUtils_1.VoxelUtils.GetVoxelInfo(GlobalData_1.GlobalData.World, e).EnvType)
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
        e = "" === i ? void 0 : FNameUtil_1.FNameUtil.GetDynamicFName(i);
        if (FNameUtil_1.FNameUtil.IsEmpty(e))
            for (const r of WorldDefine_1.dataLayerRuntimeHLOD)
            {
                var s = FNameUtil_1.FNameUtil.GetDynamicFName(r);
                s && t.Add(s)
            }
        else e && t.Add(e);
        return t
    }
    CES()
    {
        this.mES(2);
        this.pES()
    }
    fES()
    {
        this.mES(3);
        this.pES()
    }
    pES()
    {
        var e, t;
        this.iES ? (e = this.Entity.GetComponent(0), (t = new Protocol_1.Aki.Protocol.w0S).Ox0 = MathUtils_1.MathUtils.NumberToLong(e.GetCreatureDataId()), Net_1.Net.Call(25917, t; e =>
        {
            e?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 49, "心玥井请求流送完成失败")
        })) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 49, "心玥井未匹配，忽略流送完成请求")
    }
    mES(e)
    {
        if (e !== this.Qju)
        {
            this.Qju = e;
            var t = this.Entity.GetComponent(225);
            if (t)
            {
                if (this.oES)
                {
                    for (const s of this.oES) t.RemoveTag(s);
                    this.oES.length = 0
                }
                else this.oES = [];
                switch (e)
                {
                    case 0:
                        this.oES.push(2004542485);
                        break;
                    case 1:
                        this.oES.push(-513465958);
                        var i = this.vES();
                        void 0 !== i && this.oES.push(i);
                        break;
                    case 2:
                        this.oES.push(1042349717);
                        i = this.yES();
                        void 0 !== i && this.oES.push(i);
                        break;
                    case 3:
                        this.oES.push(-1028606423);
                        i = this.yES();
                        void 0 !== i && this.oES.push(i)
                }
                for (const r of this.oES) t.AddTag(r)
            }
        }
    }
    vES()
    {
        if (void 0 !== this.rES) switch (this.rES)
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
    yES()
    {
        if (void 0 !== this.rES) switch (this.rES)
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
};
SceneItemElementalWellComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(388)], SceneItemElementalWellComponent);
exports.SceneItemElementalWellComponent = SceneItemElementalWellComponent;
//# sourceMappingURL=SceneItemElementalWellComponent.js.map
