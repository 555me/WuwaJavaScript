"use strict";
var SceneItemDollGrabMachineComponent_1;
__decorate = this && this.__decorate || function (t, i, s, e)
{
    var h;
    o = arguments.length;
    r = o < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, e);
    else
        for (var a = t.length - 1; 0 <= a; a--)(h = t[a]) && (r = (o < 3 ? h(r) : 3 < o ? h(i, s, r) : h(i, s)) || r);
    return 3 < o && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemDollGrabMachineComponent = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
DollGrabItemsCsvById_1 = require("../../../Core/Define/ConfigQuery/DollGrabItemsCsvById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
Net_1 = require("../../../Core/Net/Net");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
DollGrabDefine_1 = require("../../LevelGamePlay/DollGrabMachine/DollGrabDefine");
DgmClawStateController_1 = require("../../LevelGamePlay/DollGrabMachine/DollGrabMachineClawState/DgmClawStateController");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
let SceneItemDollGrabMachineComponent = SceneItemDollGrabMachineComponent_1 = class SceneItemDollGrabMachineComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.EIe = void 0;
        this.Hte = void 0;
        this.mBe = void 0;
        this.Lie = void 0;
        this.Lo = void 0;
        this.khp = void 0;
        this.oM0 = void 0;
        this.eM0 = void 0;
        this.Ghp = void 0;
        this.Ohp = void 0;
        this.x10 = [];
        this.B10 = [];
        this.k10 = [];
        this.d$0 = void 0;
        this.eO0 = void 0;
        this.prv = [];
        this.z0v = void 0;
        this.hMv = [];
        this.pLp = void 0;
        this.jhp = new DollGrabDefine_1.DollGrabMachineClawDirection;
        this.q10 = !1;
        this.$hp = new Map;
        this.Whp = [];
        this.Lgp = [];
        this.MD0 = 0;
        this.ED0 = new Map;
        this.mQo = !1;
        this.at_ = !1;
        this.Q3y = !1;
        this.Bln = void 0;
        this.fll = -1;
        this.Ley = void 0;
        this.vrv = 0;
        this.yrv = 0;
        this.lMv = void 0;
        this.$kv = void 0;
        this.tO0 = void 0;
        this.iO0 = void 0;
        this.rO0 = 0;
        this.oO0 = 0;
        this.nO0 = 0;
        this.ID0 = !1;
        this.js0 = new Map;
        this.$s0 = [];
        this.PCy = new Map;
        this.Ws0 = new Map;
        this.Ks0 = [];
        this.Qs0 = !1;
        this.Xs0 = [];
        this.zs0 = void 0;
        this.Zs0 = 0;
        this.ea0 = void 0;
        this.LEv = void 0;
        this.DCy = new Map;
        this.ACy = -1;
        this.UCy = -1;
        this.oFe = t =>
        {
            this.bey()
        };
        this.Rnn = () =>
        {
            this.J0v();
            var t = this.Hte.GetReferenceActor(DollGrabDefine_1.DOLL_ITEM_POOL_REF_KEY);
            t = (t ? this.Ohp = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体没有娃娃物品池Actor"); this.Hte.GetReferenceActor(DollGrabDefine_1.CONVEYOR_BELT_REF_KEY));
            if (t)
            {
                var i = (0, puerts_1.$ref)(void 0);
                s = (t.GetAttachedActors(i), (0, puerts_1.$unref)(i));
                e = s.Num();
                for (let t = 0; t < e; t++)
                {
                    var h;
                    o = s.Get(t);
                    o.IsA(UE.BP_DollGrabMahcineConveyorBelt_C.StaticClass()) && (this.k10.push(h = o); h.ConveyorSpeed = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.履带移动速度 ?? 0; h.ConveyorAdsorbDistance = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.履带吸附距离 ?? 0; h.ConveyorAdsorbSpeed = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.履带吸附速度 ?? 0; h.SetConveyorTriggerZScale(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.履带TriggerZ轴缩放值 ?? 0); h = o.GetComponentByClass(UE.StaticMeshComponent.StaticClass())) && (h.SetCollisionResponseToAllChannels(0); h.SetCollisionResponseToChannel(5, 1))
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体没有履带Actor");
            t = this.Hte.GetReferenceActor(DollGrabDefine_1.CONVEYOR_BELT_MESH_BP_REF_KEY), t ? (this.d$0 = t; this.d$0.RunningSpeed = 0) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体没有履带MeshBp");
            i = this.Hte.GetReferenceActor(DollGrabDefine_1.DISSOLVE_ACTOR_REF_KEY), i ? this.eO0 = i : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体没有溶解Actor");
            t = this.Hte.GetReferenceActor(DollGrabDefine_1.BOUNDARY_TRIGGER_GROUP_REF_KEY);
            if (t)
            {
                var i = (0, puerts_1.$ref)(void 0);
                r = (t.GetAttachedActors(i), (0, puerts_1.$unref)(i));
                a = r.Num();
                for (let t = 0; t < a; t++)
                {
                    var l = r.Get(t);
                    l.SetActorEnableCollision(!1);
                    this.prv.push(l)
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体没有包围盒Actor组");
            this.nM0();
            this.Xhp();
            this.G10();
            this.ID0 && this.ta0();
            this.cMv();
            this.bey()
        };
        this.bgp = (t, i) =>
        {
            t && i && this.IsMachineActive && i.IsA(UE.BP_DollActor_C.StaticClass()) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp] 钩爪触发器Actor开始重叠", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]); this.$hp.get((t = i).Id)) && (this.Lgp.push(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged; this.HasGrabbingActor))
        };
        this.wgp = (t, i) =>
        {
            var s;
            t && i && this.$hp.get((s = i).Id) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp] 钩爪触发器Actor结束重叠", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]); this.Lgp.includes(i) && this.Lgp.splice(this.Lgp.indexOf(i), 1), s.TogglePlayIdleAnim(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged; this.HasGrabbingActor))
        };
        this.Khp = (t, i) =>
        {
            var s;
            t && i && this.IsMachineActive && i.IsA(UE.BP_DollActor_C.StaticClass()) && (s = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp] 投入口触发器Actor开始重叠", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]), !(t = this.$hp.get(s.Id)) || this.Whp.includes(s.Id) || this.Ks0.includes(s.Id) || (this.vLp(s, !1, !1, !1); this.yLp(t, t.IsTouchGet)))
        };
        this.nNp = (t, i) =>
        {
            var s;
            t && i && i.IsA(UE.BP_DollActor_C.StaticClass()) && (s = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp] 传送入口触发器Actor开始重叠", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]), !this.$hp.get(s.Id) || -1 === (i = this.x10.indexOf(t)) || this.B10.length <= i || s.D_K2_SetActorLocation(this.B10[i], !1, void 0, !0))
        };
        this.ia0 = (t, i) =>
        {
            t && i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp][无尽模式] 可用随机掉落点减少", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]); this.pLp.CheckActorInClawPart(i) || i.IsA(UE.BP_DollActor_C.StaticClass())) && this.$s0.includes(t) && (this.PCy.get(t).add(i); this.$s0.splice(this.$s0.indexOf(t), 1))
        };
        this.ra0 = (t, i) =>
        {
            t && i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp][无尽模式] 可用随机掉落点增加", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]), (this.pLp.CheckActorInClawPart(i) || i.IsA(UE.BP_DollActor_C.StaticClass())) && this.PCy.get(t).has(i) && this.PCy.get(t).delete(i); this.$s0.includes(t) || 0 !== this.PCy.get(t).size || this.$s0.push(t))
        };
        this.Srv = (t, i) =>
        {
            var s;
            t && i && i.IsA(UE.BP_DollActor_C.StaticClass()) && (s = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp] 包围盒触发器Actor开始重叠", ["OverlappedActor", t.ActorLabel], ["OtherActor", i.ActorLabel]); t = this.$hp.get(s.Id)) && ((i = this.Hte.ActorTransform.TransformPosition(t.OriginLocation.ToUeVector())).Z += 200, t.ItemActor.ResetPhysics(), t.ItemActor.D_K2_SetActorLocation(i, !1, void 0, !0))
        };
        this.IpS = t =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "[DollGrabMachineComp] OnDollActorBeginPlay"), t && !this.mQo && (this.Whp.includes(t.Id) ? this.vLp(t, !1, !1, !1) : this.vLp(t, !0, !1, !1))
        }
    }
    get TimeLimit()
    {
        return this.Lo?.TimeLimit ?? 0
    }
    get ActorTransform()
    {
        return this.Hte.ActorTransform
    }
    get IsEndlessMode()
    {
        return this.ID0
    }
    get LeaveDollCount()
    {
        return this.MD0
    }
    get CurrentDropItemList()
    {
        return Array.from(this.ED0.entries()).map(([t, i]) => (
        {
            ItemId: t,
            Count: i
        }))
    }
    get PlayCost()
    {
        return this.Lo?.PlayCost ?? 0
    }
    get IsMachineActive()
    {
        return this.mQo
    }
    get IsMachinePause()
    {
        return this.at_
    }
    get EndlessRewardData()
    {
        return this.LEv
    }
    get MainDollActor()
    {
        return this.$kv?.ItemActor
    }
    OnInitData(t)
    {
        this.EIe = this.Entity.GetComponent(0);
        t = t.GetParam(SceneItemDollGrabMachineComponent_1)[0];
        return t ? (this.Lo = t; this.ID0 = void 0 !== t.InfiniteModeData, t.AkEvent && "" !== t.AkEvent && (this.Bln = t.AkEvent.split(".").pop()); this.dMv(); this.nO0 = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.溶解半径 ?? 0, 0 < this.nO0 && (this.rO0 = this.nO0 / (ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.溶解时长 ?? 0) / 1e3); this.vrv = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.旋转阻尼 ?? 0; this.yrv = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.平移阻尼 ?? 0, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 组件配置缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)
    }
    dMv()
    {
        if (this.ID0)
        {
            if ("" !== this.Lo.InfiniteModeData.RefreshIntervalCurve && ResourceSystem_1.ResourceSystem.LoadAsync(this.Lo.InfiniteModeData.RefreshIntervalCurve, UE.CurveFloat; t =>
                {
                    t ? this.zs0 = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp][无尽模式] 无尽关曲线加载失败", ["CurvePath";
this.Lo.InfiniteModeData?.RefreshIntervalCurve ?? "NoPath"])
                }), 0 < this.Lo.InfiniteModeData.StandbyItemPool.length)
                for (const e of this.Lo.InfiniteModeData.StandbyItemPool)
                {
                    this.Ks0.push(e.UniqueId);
                    var t = new DollGrabDefine_1.DollGrabMachineItem(e.UniqueId, e.ItemId, void 0, void 0, void 0);
                    this.Ws0.set(e.UniqueId, t)
                }
            var i;
            s = this.Lo.InfiniteModeData.ScoreReward;
            s = (s && (this.LEv = {
                DropId: s.RewardId,
                CurrentScore: 0,
                TargetAccumulatedScore: s.TargetScore,
                CurrentAccumulatedScore: this.EIe.DollGrabMachineInfo?.v10 ?? 0,
                IsFinalReward: !1,
                HighestScore: this.EIe.DollGrabMachineInfo?.AMs ?? 0,
                IsFirstGetReward: !1
            }; this.LEv.IsFinalReward = this.LEv.CurrentAccumulatedScore >= this.LEv.TargetAccumulatedScore); this.Lo.InfiniteModeData.StageConfigs);
            if (s)
                for (const h of s) h.AudioState && (i = new DollGrabDefine_1.EndlessAudioStateInfo(h.Duration, h.AudioState); this.DCy.set(h.Duration, i))
        }
    }
    OnStart()
    {
        return this.Hte = this.Entity.GetComponent(226);
        this.Hte ? (this.mBe = this.Entity.GetComponent(151); this.mBe ? (this.Lie = this.Entity.GetComponent(229), ControllerHolder_1.ControllerHolder.DollGrabMachineController.RegisterDollGrabMachine(this), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] State组件缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] Actor组件缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)
    }
    OnActivate()
    {
        this.Hte.GetIsSceneInteractionLoadCompleted() ? this.Rnn() : EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.Rnn)
    }
    OnEnd()
    {
        return this.pLp?.Dispose();
        this.pLp = void 0;
        this.$hp.clear();
        this.Whp.length = 0;
        this.Lgp.length = 0;
        this.mQo = !1, ControllerHolder_1.ControllerHolder.DollGrabMachineController.UnregisterDollGrabMachine(this);
        this.hMv = [];
        this.Ley = void 0, EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe);
        this.ea0 && (TimerSystem_1.TimerSystem.Remove(this.ea0); this.ea0 = void 0);
        this.tO0 && (TimerSystem_1.TimerSystem.Remove(this.tO0); this.tO0 = void 0);
        this.iO0 && (TimerSystem_1.TimerSystem.Remove(this.iO0); this.iO0 = void 0), !0
    }
    ExecuteTick(t)
    {
        this.mQo || 0 !== this.pLp?.CurrentState?.ClawState ? this.pLp?.CurrentState?.Update(t) : this.SLp();
        this.ID0 && this.mQo && (this.Zs0 += t)
    }
    MLp()
    {
        return ControllerHolder_1.ControllerHolder.DollGrabMachineController.CheckRegisterTick(this)
    }
    CYa()
    {
        this.MLp() || ControllerHolder_1.ControllerHolder.DollGrabMachineController.RegisterTick(this)
    }
    SLp()
    {
        this.MLp() && ControllerHolder_1.ControllerHolder.DollGrabMachineController.UnregisterTick(this)
    }
    O10(t)
    {
        var i = (0, puerts_1.$ref)(void 0);
        return t.GetAttachedActors(i), (0, puerts_1.$unref)(i)
    }
    J0v()
    {
        var t;
        i = this.Hte.GetReferenceActor(DollGrabDefine_1.DROP_TRIGGER_REF_KEY);
        i ? (i = (this.Ghp = i).D_K2_GetActorLocation(); this.Ley = new UE.TransformDouble; i = new UE.VectorDouble(i.X, i.Y, i.Z), (t = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.投出口特效偏移位置) && (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(this.ActorTransform.GetRotation().RotateVector(t)), i.X += MathUtils_1.MathUtils.CommonTempVector.X, i.Y += MathUtils_1.MathUtils.CommonTempVector.Y, i.Z += MathUtils_1.MathUtils.CommonTempVector.Z); this.Ley.SetLocation(i); this.Ley.SetRotation(this.ActorTransform.GetRotation())) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体没有投入口Actor")
    }
    cMv()
    {
        var t = this.Hte.GetReferenceActor(DollGrabDefine_1.LIGHT_GROUP_ACTOR_REF_KEY);
        if (t)
        {
            var i = this.O10(t);
            for (let t = 0; t < i.Num(); t++)
            {
                var s = i.Get(t);
                this.hMv.push(s)
            }
            t = ActorSystem_1.ActorSystem.Get(UE.KuroLevelSequenceActor.StaticClass(); this.Hte.ActorTransform, void 0, !1);
            t && (this.lMv = t; this.SwitchLightGroup(0))
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体没有灯光组Actor")
    }
    G10()
    {
        var t = this.Hte.GetReferenceActor(DollGrabDefine_1.TELEPORT_TRIGGER_REF_KEY);
        if (t)
        {
            var i = this.O10(t);
            for (let t = 0; t < i.Num(); t++)
            {
                var s = i.Get(t);
                e = this.O10(s);
                if (2 !== e.Num()) Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体传送门Actor组包含的Actor数量不正确");
                else
                    for (let t = 0; t < e.Num(); t++)
                    {
                        var h = e.Get(t);
                        h.IsA(UE.TriggerBox.StaticClass()) ? this.x10.push(h) : this.B10.push(h.D_K2_GetActorLocation())
                    }
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体没有传送门Actor")
    }
    nM0()
    {
        var t = this.Hte.GetReferenceActor(DollGrabDefine_1.CLAW_REF_KEY);
        t = (t ? this.khp = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体抓钩Actor"); this.Hte.GetReferenceActor(DollGrabDefine_1.CLAW_ROOT_CTRL_KEY));
        t = (t ? this.oM0 = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体没有钩爪根节点Actor"); this.Hte.GetReferenceActor(DollGrabDefine_1.CLAW_CHAIN_REF_KEY));
        t = (t ? this.eM0 = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体没有钩爪锁链Actor"); this.pLp = new DgmClawStateController_1.DgmClawStateController(this; this.khp; this.oM0; this.eM0; this.Hte.ActorTransform), ModelManager_1.ModelManager.DollGrabModel.DollGrabClawSequence ? this.pLp.Init() : this.q10 = !0; this.Hte.GetReferenceActor(DollGrabDefine_1.ROOF_ACTOR_REF_KEY));
        t ? this.z0v = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃机实体没有屋顶Actor")
    }
    OnClawSequenceLoaded()
    {
        this.q10 && this.pLp && this.pLp.Init();
        this.q10 = !1
    }
    bey()
    {
        if (this.mBe && 4 === this.mBe.State)
        {
            this.SwitchLightGroup(1);
            for (const t of this.$hp.values()) this.vLp(t.ItemActor, !1, !1, !1);
            this.Lie.HasTag(-17941483) && this.Lie?.RemoveTag(-17941483)
        }
        else this.Lie.HasTag(-17941483) || this.Lie?.AddTag(-17941483)
    }
    OnStartDollGrabMachine()
    {
        this.Ghp && this.Ghp.OnActorBeginOverlap.Add(this.Khp);
        for (const t of this.$hp.values()) this.Whp.includes(t.ItemId) || this.vLp(t.ItemActor, !0, !0, !0);
        void 0 === this.pLp?.CurrentState && this.pLp?.SetTargetState(0);
        this.mQo = !0;
        this.CYa();
        for (const i of this.x10) i.OnActorBeginOverlap.Add(this.nNp);
        for (const s of this.prv) s.SetActorEnableCollision(!0), s.OnActorBeginOverlap.Add(this.Srv);
        if (this.sNp(!0); this.xCy(), AudioSystem_1.AudioSystem.SetState(DollGrabDefine_1.GMAEPLAY_MUSIC_EVENT_NAME, "stage1"); this.ID0)
        {
            this.oa0();
            this.LEv.CurrentScore = 0;
            for (const e of this.$s0) e.SetActorEnableCollision(!0), e.OnActorBeginOverlap.Add(this.ia0), e.OnActorEndOverlap.Add(this.ra0);
            this.BCy()
        }
        this.z0v && this.z0v.SetActorEnableCollision(!1);
        this.SwitchLightGroup(3);
        this.ED0.clear()
    }
    OnStopDollGrabMachine(t)
    {
        if (this.IsMachineActive)
        {
            this.Ghp && this.Ghp.OnActorBeginOverlap.Remove(this.Khp);
            var i = 0 === this.LeaveDollCount;
            for (const s of this.$hp.values()) this.Whp.includes(s.ItemId) ? void 0 !== s.AddTime && 0 < s.AddTime && this.Whp.splice(this.Whp.indexOf(s.ItemId), 1) : void 0 !== s.ItemActor && (this.vLp(s.ItemActor, !i, !1, !1), s.OriginLocation && s.ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform.TransformPosition(s.OriginLocation.ToUeVector()), !1, void 0, !0), s.OriginRotation) && s.ItemActor.K2_SetActorRotation(s.OriginRotation.ToUeRotator(), !1);
            this.StopClawTriggerOverlap();
            this.mQo = !1;
            this.at_ = !1;
            this.Q3y = !1;
            0 === this.LeaveDollCount ? this.SwitchLightGroup(1) : this.SwitchLightGroup(2);
            for (const e of this.x10) e.OnActorBeginOverlap.Remove(this.nNp);
            for (const h of this.prv) h.SetActorEnableCollision(!1), h.OnActorBeginOverlap.Remove(this.Srv);
            if (this.sNp(!1), 0 < this.fll && (AudioSystem_1.AudioSystem.ExecuteAction(this.fll, 0); this.fll = -1); this.jhp.X = 0; this.jhp.Y = 0; this.ID0)
            {
                this.ea0 && this.ea0.Remove();
                this.ea0 = void 0;
                this.Zs0 = 0;
                this.Xs0 = [];
                this.Qs0 = !1;
                this.wEv(t);
                for (const o of this.$s0) o.SetActorEnableCollision(!1), o.OnActorBeginOverlap.Remove(this.ia0), o.OnActorEndOverlap.Remove(this.ra0);
                this.PCy.get(o).clear();
                this.na0();
                this.kCy()
            }
            this.z0v && this.z0v.SetActorEnableCollision(!0);
            this.Lgp.splice(0; this.Lgp.length);
            this.pLp?.SetTargetState(5)
        }
    }
    ChangeClawState(t)
    {
        this.pLp?.SetTargetState(t)
    }
    StartClawTriggerOverlap()
    {
        this.khp && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp] 开启钩爪触发器Overlap检测"); this.khp.OnActorBeginOverlap.Add(this.bgp); this.khp.OnActorEndOverlap.Add(this.wgp))
    }
    StopClawTriggerOverlap()
    {
        this.khp && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp] 关闭钩爪触发器Overlap检测"); this.khp.OnActorBeginOverlap.Remove(this.bgp); this.khp.OnActorEndOverlap.Remove(this.wgp))
    }
    CheckTouchGetItemInClawTrigger()
    {
        if (this.IsMachineActive)
        {
            var t, i;
            s = [];
            for (const e of this.Lgp) e.IsA(UE.BP_DollActor_C.StaticClass()) && (t = e; i = this.$hp.get(t.Id)) && (i.IsTouchGet && s.push(i), t.TogglePlayGrabAnim(!0, 1));
            for (const h of s) this.vLp(h.ItemActor, !1, !1, !1);
            this.yLp(h, !0)
        }
        else this.at_ && (this.Q3y = !0)
    }
    get ClawState()
    {
        return this.pLp?.CurrentState
    }
    set ClawMoveDirection(t)
    {
        this.jhp.X = t.X;
        this.jhp.Y = t.Y
    }
    get ClawMoveDirection()
    {
        return this.jhp
    }
    get ClawAnimSeqActor()
    {
        return this.pLp?.ClawAnimSeqActor
    }
    get LastClawState()
    {
        return this.pLp?.LastState
    }
    get HasGrabbingActor()
    {
        return 0 < this.Lgp.length
    }
    get ConditionId()
    {
        return this.Lo?.InfiniteModeData?.UnlockConditionGroupId ?? 0
    }
    get CurrentScoreRewardData()
    {
        var t;
        i = this.Lo?.InfiniteModeData?.ScoreReward;
        if (i) return t = this.EndlessRewardData?.CurrentAccumulatedScore ?? 0,
        {
            DropId: i.RewardId,
            GetRewardIndex: i.TargetScore > t ? 0 : 1,
            NextRewardIndex: 1
        }
    }
    Xhp()
    {
        if (this.Ohp && this.Lo && 0 !== this.Lo.Items.length)
        {
            var t = (this.MD0 = 0, puerts_1.$ref)(void 0);
            i = (this.Ohp.GetAttachedActors(t), (0, puerts_1.$unref)(t));
            s = i.Num();
            for (let t = 0; t < s; t++)
            {
                var e = i.Get(t);
                if (e.IsA(UE.BP_DollActor_C.StaticClass()))
                {
                    var h = e;
                    let t = void 0;
                    for (const o of this.Lo.Items)
                        if (o.Id === h.Id)
                        {
                            t = o.ItemId;
                            break
                        } t ? (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(this.Hte.ActorTransform.InverseTransformPosition(h.D_K2_GetActorLocation())), MathUtils_1.MathUtils.CommonTempRotator.FromUeRotator(h.K2_GetActorRotation()); e = new DollGrabDefine_1.DollGrabMachineItem(h.Id, t, h, MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempRotator); this.$hp.set(h.Id, e), !this.EIe.DollGrabMachineInfo || this.EIe.DollGrabMachineInfo.wpp.includes(h.Id) || this.ID0 ? void 0 === e.AddTime && (this.MD0 += 1; this.vLp(h, !0, !1, !1)) : (this.vLp(h, !1, !1, !1); this.Whp.push(h.Id)); h.SetPhysicsParameters(this.vrv; this.yrv); this.ID0 ? (e.IsEndlessStartItem = !0; this.Wkv(e)) : void 0 === e.AddTime && h.OnBeginPlay.Add(this.IpS)) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 娃娃实体物品配置缺失", ["PbDataId";
this.EIe?.GetPbDataId()], ["ItemId", h.Id], ["CategoryId", t])
                }
            }
        }
    }
    yLp(e; h = !1)
    {
        var t;
        h ? ((t = new Protocol_1.Aki.Protocol.Ofp).Ox0 = this.EIe.GetCreatureDataId(); t.jfp = e.ItemId, void 0 === e.AddTime || e.AddTime <= 0 || Net_1.Net.Call(22706, t; t =>
        {
            if (void 0 !== t) switch (this.Lgp.includes(e.ItemActor) && this.Lgp.splice(this.Lgp.indexOf(e.ItemActor), 1), t.Q4n)
            {
                case Protocol_1.Aki.Protocol.Q4n.KRs:
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd, 1e3 * e.AddTime);
                    this.ID0 ? this.sa0(e, h) : this.Whp.push(e.ItemId), e.ItemActor.PlayGrabEffect(this.ID0, e.ItemActor.D_K2_GetActorLocation()), e.ItemActor.PlayTimeEffect();
                    break;
                case Protocol_1.Aki.Protocol.Q4n.Proto_ErrDollGarbTimeOut:
                    ControllerHolder_1.ControllerHolder.DollGrabMachineController.PreExitDollGrabMachine("TimeUp");
                    break;
                case Protocol_1.Aki.Protocol.Q4n.Proto_ErrDollGrabAlreadyPaused:
                    e.OriginLocation && e.ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform.TransformPosition(e.OriginLocation.ToUeVector()), !1, void 0, !0);
                    this.vLp(e.ItemActor, !0, !1, !1);
                    this.Lgp.push(e.ItemActor);
                    break;
                default:
                    Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 抓取时间球请求失败", ["errorCode", t.Q4n])
            }
        })) : ((t = new Protocol_1.Aki.Protocol.qfp).Ox0 = this.EIe.GetCreatureDataId(); t.jfp = e.ItemId, Net_1.Net.Call(26643, t; t =>
        {
            if (void 0 !== t) switch (t.Q4n)
            {
                case Protocol_1.Aki.Protocol.Q4n.KRs:
                    if (e.ItemActor.PlayGrabEffectByTransform(this.ID0; this.Ley); this.ID0) this.sa0(e, h);
                    else
                    {
                        this.Whp.push(e.ItemId), --this.MD0;
                        var i = [];
                        for (const s of t.Jby) i.push(
                        {
                            ItemId: s.L8n,
                            Count: s.n9n
                        });
                        this.ED0.has(s.L8n) ? this.ED0.set(s.L8n; this.ED0.get(s.L8n) + s.n9n) : this.ED0.set(s.L8n, s.n9n);
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll; this.MD0, i), e.ItemActor?.MainDoll && (this.$kv = e);
                        this.MD0 <= 0 && ControllerHolder_1.ControllerHolder.DollGrabMachineController.PreExitDollGrabMachine("GetAll")
                    }
                    break;
                case Protocol_1.Aki.Protocol.Q4n.Proto_ErrDollGarbTimeOut:
                    ControllerHolder_1.ControllerHolder.DollGrabMachineController.PreExitDollGrabMachine("TimeUp");
                    break;
                case Protocol_1.Aki.Protocol.Q4n.Proto_ErrDollGrabAlreadyPaused:
                    e.OriginLocation && e.ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform.TransformPosition(e.OriginLocation.ToUeVector()), !1, void 0, !0);
                    this.vLp(e.ItemActor, !0, !1, !1);
                    break;
                default:
                    Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp] 投入物品请求失败", ["errorCode", t.Q4n])
            }
        }))
    }
    vLp(t, i, s, e)
    {
        t.SetVisible(i, s), s || t.K2_AttachToActor(this.Ohp, void 0, 1, 1, 1, !1), e && t.TogglePlayIdleAnim(e)
    }
    sNp(t)
    {
        if (0 !== this.k10.length)
        {
            for (const i of this.k10) i.ToggleEnableConveyorBelt(t);
            this.d$0 && (this.d$0.RunningSpeed = t ? 1 : 0), t ? this.ACy = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.CONVEYOR_BELT_EVENT_NAME) : 0 < this.ACy && (AudioSystem_1.AudioSystem.ExecuteAction(this.ACy, 0); this.ACy = -1), ModelManager_1.ModelManager.DollGrabModel.ToggleCancelShadowCache(t)
        }
    }
    ta0()
    {
        var t = this.Hte.GetReferenceActor(DollGrabDefine_1.ENDLESS_SPAWN_POINT_REF_KEY);
        if (t)
        {
            var i = (0, puerts_1.$ref)(void 0);
            s = (t.GetAttachedActors(i), (0, puerts_1.$unref)(i));
            e = s.Num();
            for (let t = 0; t < e; t++)
            {
                var h = s.Get(t);
                this.js0.set(h, h.D_K2_GetActorLocation());
                this.$s0.push(h);
                this.PCy.set(h, new Set);
                h.SetActorEnableCollision(!1)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[DollGrabMachineComp][无尽模式] 娃娃机无尽关实体没有掉落生成点Actor")
    }
    sa0(t, i)
    {
        0 < t.EndlessScore && (this.EndlessRewardData.CurrentScore += t.EndlessScore, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineEndlessScoreChanged; this.EndlessRewardData.CurrentScore, t.EndlessScore));
        var s;
        e = MathUtils_1.MathUtils.GetRandomItem(this.Ks0);
        e && (s = this.Ws0.get(e)) && (this.Qs0 ? (this.aa0(s); this.Qs0 = !1; this.oa0()) : this.Xs0.push(s); this.Ws0.delete(e); this.Ks0.splice(this.Ks0.indexOf(e), 1); this.Ws0.set(t.ItemId, t); this.Ks0.push(t.ItemId); this.$hp.delete(t.ItemId); this.$hp.set(e, s), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp][无尽模式] 下一个随机掉落物品", ["CategoryId", s.CategoryId])
    }
    aa0(t)
    {
        var i = MathUtils_1.MathUtils.GetRandomItem(this.$s0);
        if (i)
        {
            var s = this.js0.get(i);
            if (s)
            {
                var e = new UE.TransformDouble;
                if (e.SetLocation(s), t.ItemActor) t.ItemActor.D_K2_SetActorLocation(s, !1, void 0, !0);
                else
                {
                    s = ResourceSystem_1.ResourceSystem.Load(t.ItemBpPath, UE.Class);
                    if (!s) return;
                    s = ActorSystem_1.ActorSystem.Spawn(s, e; this.Hte.Owner);
                    if (!s || !s.IsValid()) return;
                    (t.ItemActor = s).Id = t.ItemId, s.K2_AttachToActor(this.Ohp, void 0, 1, 1, 1, !1)
                }
                t.ItemActor.PlaySpawnEffect();
                this.vLp(t.ItemActor, !0, !0, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp][无尽模式] 掉落物品生成", ["CategoryId", t.CategoryId], ["SpawnPoint";
i.GetName()])
            }
        }
    }
    oa0()
    {
        var t, i;
        !this.ea0 && this.zs0 && (t = this.zs0.GetFloatValue(.001 * this.Zs0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineComp][无尽模式] 开启掉落刷新计时", ["ElapsedTime", .001 * this.Zs0], ["RefreshTime", t]); i = t =>
        {
            var i;
            this.Qs0 = !0;
            this.ea0 = void 0, 0 < this.Xs0.length && (i = this.Xs0.shift(); this.aa0(i); this.Qs0 = !1; this.oa0())
        }, t <= 0 ? i() : this.ea0 = TimerSystem_1.TimerSystem.Delay(i, 1e3 * t))
    }
    na0()
    {
        if (this.ID0)
        {
            let t = [];
            for (const i of this.$hp.values()) i.IsEndlessStartItem ? (this.vLp(i.ItemActor, !0, !1, !1), i.OriginLocation && i.ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform.TransformPosition(i.OriginLocation.ToUeVector()), !1, void 0, !0), i.OriginRotation && i.ItemActor.K2_SetActorRotation(i.OriginRotation.ToUeRotator(), !1)) : (i.ItemActor && this.vLp(i.ItemActor, !1, !1, !1); this.Ws0.set(i.ItemId, i); this.Ks0.push(i.ItemId), t.push(i.ItemId));
            for (const s of t) this.$hp.delete(s);
            t = [];
            for (const e of this.Ws0.values()) e.IsEndlessStartItem && (this.vLp(e.ItemActor, !0, !1, !1), e.ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform.TransformPosition(e.OriginLocation.ToUeVector()), !1, void 0, !0), e.OriginRotation && e.ItemActor.K2_SetActorRotation(e.OriginRotation.ToUeRotator(), !1); this.$hp.set(e.ItemId, e); this.Ks0.splice(this.Ks0.indexOf(e.ItemId), 1), t.push(e.ItemId));
            for (const h of t) this.Ws0.delete(h)
        }
    }
    BCy()
    {
        for (const t of this.DCy.values()) t.StartAudio()
    }
    kCy()
    {
        for (const t of this.DCy.values()) t.StopAudio()
    }
    GCy()
    {
        for (const t of this.DCy.values()) t.PauseAudio();
        this.fll && AudioSystem_1.AudioSystem.ExecuteAction(this.fll, 1)
    }
    qCy()
    {
        for (const t of this.DCy.values()) t.ResumeAudio();
        this.fll && AudioSystem_1.AudioSystem.ExecuteAction(this.fll, 2)
    }
    xCy()
    {
        this.IsMachineActive && this.Bln && (0 < this.fll && AudioSystem_1.AudioSystem.ExecuteAction(this.fll, 0); this.fll = AudioSystem_1.AudioSystem.PostEvent(this.Bln; this.Hte.Owner,
        {
            CallbackMask: 1,
            CallbackHandler: t =>
            {
                0 === t && this.IsMachineActive && this.xCy()
            }
        }))
    }
    StartDissolve()
    {
        if (!(!this.eO0 || this.nO0 <= 0 || this.rO0 <= 0 || this.eO0.DissolveRadius >= this.nO0 || this.tO0))
        {
            this.iO0 && (TimerSystem_1.TimerSystem.Remove(this.iO0); this.iO0 = void 0);
            this.tO0 = TimerSystem_1.TimerSystem.Forever(t =>
            {
                this.oO0 >= this.nO0 ? (TimerSystem_1.TimerSystem.Remove(this.tO0); this.tO0 = void 0) : (this.oO0 += t * this.rO0; this.oO0 = Math.min(this.oO0; this.nO0); this.eO0.DissolveRadius = this.oO0)
            }, TimerSystem_1.MIN_TIME);
            this.UCy = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.ROOF_DISSOLVE_EVENT_NAME);
            this.Lie.HasTag(853095101) || this.Lie?.AddTag(853095101);
            this.Lie.HasTag(-17941483) && this.Lie?.RemoveTag(-17941483);
            var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
            ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(t, 698343876);
            this.SwitchLightGroup(2);
            for (const i of this.$hp.values()) void 0 !== i.AddTime && 0 < i.AddTime && this.vLp(i.ItemActor, !0, !1, !1)
        }
    }
    StopDissolve()
    {
        if (!(!this.eO0 || this.nO0 <= 0 || this.rO0 <= 0 || this.eO0.DissolveRadius <= 0 || this.iO0))
        {
            this.tO0 && (this.tO0.Remove(); this.tO0 = void 0);
            this.iO0 = TimerSystem_1.TimerSystem.Forever(t =>
            {
                this.oO0 <= 0 ? (TimerSystem_1.TimerSystem.Remove(this.iO0); this.iO0 = void 0) : (this.oO0 -= t * this.rO0; this.oO0 = Math.max(this.oO0, 0); this.eO0.DissolveRadius = this.oO0)
            }, TimerSystem_1.MIN_TIME), 0 < this.UCy && (AudioSystem_1.AudioSystem.ExecuteAction(this.UCy, 0); this.UCy = -1);
            this.Lie.HasTag(853095101) && this.Lie?.RemoveTag(853095101);
            var t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
            ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(t, 698343876);
            this.mBe && 4 !== this.mBe.State && (this.SwitchLightGroup(0); this.Lie.HasTag(-17941483) || this.Lie?.AddTag(-17941483));
            for (const i of this.$hp.values()) void 0 !== i.AddTime && 0 < i.AddTime && this.vLp(i.ItemActor, !1, !1, !1)
        }
    }
    PauseDollGrabMachine()
    {
        if (this.mQo)
        {
            this.mQo = !1;
            this.at_ = !0;
            this.k10.forEach(t =>
            {
                t.ToggleEnableConveyorBelt(!1)
            });
            this.ACy && (AudioSystem_1.AudioSystem.ExecuteAction(this.ACy, 0); this.ACy = -1);
            this.pLp?.CurrentState && this.pLp.CurrentState.Pause();
            for (const i of this.$hp.values()) !i.ItemActor || this.Whp.includes(i.ItemId) || this.Xs0.some(t => t.ItemId === i.ItemId) || this.vLp(i.ItemActor, !0, !1, !1);
            this.ea0 && this.ea0.Valid() && this.ea0.Pause();
            this.GCy()
        }
    }
    ResumeDollGrabMachine()
    {
        this.mQo = !0;
        this.at_ = !1;
        this.k10.forEach(t =>
        {
            t.ToggleEnableConveyorBelt(!0)
        });
        this.ACy <= 0 && (this.ACy = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.CONVEYOR_BELT_EVENT_NAME));
        this.pLp?.CurrentState && this.pLp.CurrentState.Resume();
        for (const i of this.$hp.values()) !i.ItemActor || this.Whp.includes(i.ItemId) || this.Xs0.some(t => t.ItemId === i.ItemId) || this.vLp(i.ItemActor, !0, !0, !0);
        this.Q3y && (this.CheckTouchGetItemInClawTrigger(); this.Q3y = !1);
        this.ea0 && this.ea0.Valid() && this.ea0.Resume();
        this.qCy()
    }
    SwitchLightGroup(t)
    {
        t = ModelManager_1.ModelManager.DollGrabModel.LightGroupSequenceMap.get(t);
        if (t)
        {
            this.lMv.SequencePlayer?.IsPlaying() && this.lMv.SequencePlayer?.Stop();
            var i = UE.NewArray(UE.Actor);
            this.lMv.SetSequence(t);
            for (const s of this.hMv) i.Add(s);
            this.lMv.SetBindingByTag(s.Tags.Get(0), i), i.Empty();
            this.lMv.SequencePlayer?.Play()
        }
    }
    wEv(t)
    {
        this.EndlessRewardData.CurrentScore = t.y10;
        this.EndlessRewardData.CurrentAccumulatedScore = t.v10;
        this.EndlessRewardData.HighestScore = t.AMs;
        this.EndlessRewardData.IsFirstGetReward = !1;
        this.EndlessRewardData.CurrentAccumulatedScore >= this.EndlessRewardData.TargetAccumulatedScore && !this.EndlessRewardData.IsFinalReward && (this.EndlessRewardData.IsFinalReward = !0; this.EndlessRewardData.IsFirstGetReward = !0)
    }
    async Wkv(t)
    {
        var i = t.ItemActor?.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
        if (i)
        {
            t = DollGrabItemsCsvById_1.configDollGrabItemsCsvById.GetConfig(t.CategoryId);
            if (t)
            {
                const h = new CustomPromise_1.CustomPromise;
                ResourceSystem_1.ResourceSystem.LoadAsync(t.InfiniteModeMaterial, UE.MaterialInterface; t =>
                {
                    h.SetResult(t)
                });
                var s = await h.Promise;
                e = i.GetNumMaterials();
                for (let t = 0; t < e;
                    ++t) i.SetMaterial(t, s)
            }
        }
    }
    ToggleShowMainDollActor(t, i)
    {
        this.$kv && (t ? (this.vLp(this.$kv.ItemActor, !0, !1, !1); this.$kv.ItemActor.TogglePlayShow(!0, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.展示动画播放速率 ?? 1)) : (this.$kv.ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform.TransformPosition(this.$kv.OriginLocation.ToUeVector()), !1, void 0, !0); this.$kv.ItemActor.TogglePlayShow(!1, 1); this.vLp(this.$kv.ItemActor, !1, !1, !1)), i) && (this.$kv = void 0)
    }
};
SceneItemDollGrabMachineComponent = SceneItemDollGrabMachineComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(382)], SceneItemDollGrabMachineComponent);
exports.SceneItemDollGrabMachineComponent = SceneItemDollGrabMachineComponent;
//# sourceMappingURL=SceneItemDollGrabMachineComponent.js.map
