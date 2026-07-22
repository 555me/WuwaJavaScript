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
        this.LM0 = void 0;
        this.EM0 = void 0;
        this.Ghp = void 0;
        this.Ohp = void 0;
        this.L10 = [];
        this.w10 = [];
        this.b10 = [];
        this.oj0 = void 0;
        this.vG0 = void 0;
        this.QZ0 = [];
        this.a_v = void 0;
        this.ecv = [];
        this.pLp = void 0;
        this.jhp = new DollGrabDefine_1.DollGrabMachineClawDirection;
        this.P10 = !1;
        this.$hp = new Map;
        this.Whp = [];
        this.Lgp = [];
        this.jU0 = 0;
        this.$U0 = new Map;
        this.mQo = !1;
        this.at_ = !1;
        this.fkv = !1;
        this.Bln = void 0;
        this.fll = -1;
        this.Hbv = void 0;
        this.XZ0 = 0;
        this.YZ0 = 0;
        this.tcv = void 0;
        this.yvv = void 0;
        this.yG0 = void 0;
        this.SG0 = void 0;
        this.MG0 = 0;
        this.EG0 = 0;
        this.IG0 = 0;
        this.WU0 = !1;
        this.qs0 = new Map;
        this.Gs0 = [];
        this.IDv = new Map;
        this.Os0 = new Map;
        this.Fs0 = [];
        this.Ns0 = !1;
        this.Vs0 = [];
        this.js0 = void 0;
        this.Ws0 = 0;
        this.Ks0 = void 0;
        this.Gdv = void 0;
        this.TDv = new Map;
        this.RDv = -1;
        this.LDv = -1;
        this.oFe = t =>
        {
            this.jbv()
        };
        this.Rnn = () =>
        {
            this.h_v();
            var t = this.Hte.GetReferenceActor(DollGrabDefine_1.DOLL_ITEM_POOL_REF_KEY);
            t = (t ? this.Ohp = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有娃娃物品池Actor"); this.Hte.GetReferenceActor(DollGrabDefine_1.CONVEYOR_BELT_REF_KEY));
            if (t)
            {
                var i = (0, puerts_1.$ref)(void 0);
                s = (t.GetAttachedActors(i), (0, puerts_1.$unref)(i));
                e = s.Num();
                for (let t = 0; t < e; t++)
                {
                    var h;
                    o = s.Get(t);
                    o.IsA(UE.BP_DollGrabMahcineConveyorBelt_C.StaticClass()) && (this.b10.push(h = o); h.ConveyorSpeed = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.履带移动速度 ?? 0; h.ConveyorAdsorbDistance = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.履带吸附距离 ?? 0; h.ConveyorAdsorbSpeed = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.履带吸附速度 ?? 0; h.SetConveyorTriggerZScale(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.履带TriggerZ轴缩放值 ?? 0); h = o.GetComponentByClass(UE.StaticMeshComponent.StaticClass())) && (h.SetCollisionResponseToAllChannels(0); h.SetCollisionResponseToChannel(5, 1))
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有履带Actor");
            t = this.Hte.GetReferenceActor(DollGrabDefine_1.CONVEYOR_BELT_MESH_BP_REF_KEY), t ? (this.oj0 = t; this.oj0.RunningSpeed = 0) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有履带MeshBp");
            i = this.Hte.GetReferenceActor(DollGrabDefine_1.DISSOLVE_ACTOR_REF_KEY), i ? this.vG0 = i : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有溶解Actor");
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
                    this.QZ0.push(l)
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有包围盒Actor组");
            this.wM0();
            this.Xhp();
            this.A10();
            this.WU0 && this.Qs0();
            this.ocv();
            this.jbv()
        };
        this.bgp = (t, i) =>
        {
            t && i && this.IsMachineActive && i.IsA(UE.BP_DollActor_C.StaticClass()) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp] 钩爪触发器Actor开始重叠", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]); this.$hp.get((t = i).Id)) && (this.Lgp.push(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged; this.HasGrabbingActor))
        };
        this.wgp = (t, i) =>
        {
            var s;
            t && i && this.$hp.get((s = i).Id) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp] 钩爪触发器Actor结束重叠", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]); this.Lgp.includes(i) && this.Lgp.splice(this.Lgp.indexOf(i), 1), s.TogglePlayIdleAnim(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineGrabbingActorChanged; this.HasGrabbingActor))
        };
        this.Khp = (t, i) =>
        {
            var s;
            t && i && this.IsMachineActive && i.IsA(UE.BP_DollActor_C.StaticClass()) && (s = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp] 投入口触发器Actor开始重叠", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]), !(t = this.$hp.get(s.Id)) || this.Whp.includes(s.Id) || this.Fs0.includes(s.Id) || (this.vLp(s, !1, !1, !1); this.yLp(t, t.IsTouchGet)))
        };
        this.tNp = (t, i) =>
        {
            var s;
            t && i && i.IsA(UE.BP_DollActor_C.StaticClass()) && (s = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp] 传送入口触发器Actor开始重叠", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]), !this.$hp.get(s.Id) || -1 === (i = this.L10.indexOf(t)) || this.w10.length <= i || s.D_K2_SetActorLocation(this.w10[i], !1, void 0, !0))
        };
        this.Xs0 = (t, i) =>
        {
            t && i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp][无尽模式] 可用随机掉落点减少", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]); this.pLp.CheckActorInClawPart(i) || i.IsA(UE.BP_DollActor_C.StaticClass())) && this.Gs0.includes(t) && (this.IDv.get(t).add(i); this.Gs0.splice(this.Gs0.indexOf(t), 1))
        };
        this.Ys0 = (t, i) =>
        {
            t && i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp][无尽模式] 可用随机掉落点增加", ["OverlappedActor";
t.GetName()], ["OtherActor";
i.GetName()]), (this.pLp.CheckActorInClawPart(i) || i.IsA(UE.BP_DollActor_C.StaticClass())) && this.IDv.get(t).has(i) && this.IDv.get(t).delete(i); this.Gs0.includes(t) || 0 !== this.IDv.get(t).size || this.Gs0.push(t))
        };
        this.zZ0 = (t, i) =>
        {
            var s;
            t && i && i.IsA(UE.BP_DollActor_C.StaticClass()) && (s = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp] 包围盒触发器Actor开始重叠", ["OverlappedActor", t.ActorLabel], ["OtherActor", i.ActorLabel]); t = this.$hp.get(s.Id)) && ((i = this.Hte.ActorTransform.TransformPosition(t.OriginLocation.ToUeVector())).Z += 200, t.ItemActor.ResetPhysics(), t.ItemActor.D_K2_SetActorLocation(i, !1, void 0, !0))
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
        return this.WU0
    }
    get LeaveDollCount()
    {
        return this.jU0
    }
    get CurrentDropItemList()
    {
        return Array.from(this.$U0.entries()).map(([t, i]) => (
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
        return this.Gdv
    }
    get MainDollActor()
    {
        return this.yvv?.ItemActor
    }
    OnInitData(t)
    {
        this.EIe = this.Entity.GetComponent(0);
        t = t.GetParam(SceneItemDollGrabMachineComponent_1)[0];
        return t ? (this.Lo = t; this.WU0 = void 0 !== t.InfiniteModeData, t.AkEvent && "" !== t.AkEvent && (this.Bln = t.AkEvent.split(".").pop()); this.ncv(); this.IG0 = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.溶解半径 ?? 0, 0 < this.IG0 && (this.MG0 = this.IG0 / (ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.溶解时长 ?? 0) / 1e3); this.XZ0 = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.旋转阻尼 ?? 0; this.YZ0 = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.平移阻尼 ?? 0, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 组件配置缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)
    }
    ncv()
    {
        if (this.WU0)
        {
            if ("" !== this.Lo.InfiniteModeData.RefreshIntervalCurve && ResourceSystem_1.ResourceSystem.LoadAsync(this.Lo.InfiniteModeData.RefreshIntervalCurve, UE.CurveFloat; t =>
                {
                    t ? this.js0 = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp][无尽模式] 无尽关曲线加载失败", ["CurvePath";
this.Lo.InfiniteModeData?.RefreshIntervalCurve ?? "NoPath"])
                }), 0 < this.Lo.InfiniteModeData.StandbyItemPool.length)
                for (const e of this.Lo.InfiniteModeData.StandbyItemPool)
                {
                    this.Fs0.push(e.UniqueId);
                    var t = new DollGrabDefine_1.DollGrabMachineItem(e.UniqueId, e.ItemId, void 0, void 0, void 0);
                    this.Os0.set(e.UniqueId, t)
                }
            var i;
            s = this.Lo.InfiniteModeData.ScoreReward;
            s = (s && (this.Gdv = {
                DropId: s.RewardId,
                CurrentScore: 0,
                TargetAccumulatedScore: s.TargetScore,
                CurrentAccumulatedScore: this.EIe.DollGrabMachineInfo?.c10 ?? 0,
                IsFinalReward: !1,
                HighestScore: this.EIe.DollGrabMachineInfo?.AMs ?? 0,
                IsFirstGetReward: !1
            }; this.Gdv.IsFinalReward = this.Gdv.CurrentAccumulatedScore >= this.Gdv.TargetAccumulatedScore); this.Lo.InfiniteModeData.StageConfigs);
            if (s)
                for (const h of s) h.AudioState && (i = new DollGrabDefine_1.EndlessAudioStateInfo(h.Duration, h.AudioState); this.TDv.set(h.Duration, i))
        }
    }
    OnStart()
    {
        return this.Hte = this.Entity.GetComponent(219);
        this.Hte ? (this.mBe = this.Entity.GetComponent(148); this.mBe ? (this.Lie = this.Entity.GetComponent(222), ControllerHolder_1.ControllerHolder.DollGrabMachineController.RegisterDollGrabMachine(this), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] State组件缺失", ["PbDataId";
this.EIe?.GetPbDataId()]), !1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] Actor组件缺失", ["PbDataId";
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
        this.ecv = [];
        this.Hbv = void 0, EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.oFe);
        this.Ks0 && (TimerSystem_1.TimerSystem.Remove(this.Ks0); this.Ks0 = void 0);
        this.yG0 && (TimerSystem_1.TimerSystem.Remove(this.yG0); this.yG0 = void 0);
        this.SG0 && (TimerSystem_1.TimerSystem.Remove(this.SG0); this.SG0 = void 0), !0
    }
    ExecuteTick(t)
    {
        this.mQo || 0 !== this.pLp?.CurrentState?.ClawState ? this.pLp?.CurrentState?.Update(t) : this.SLp();
        this.WU0 && this.mQo && (this.Ws0 += t)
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
    U10(t)
    {
        var i = (0, puerts_1.$ref)(void 0);
        return t.GetAttachedActors(i), (0, puerts_1.$unref)(i)
    }
    h_v()
    {
        var t;
        i = this.Hte.GetReferenceActor(DollGrabDefine_1.DROP_TRIGGER_REF_KEY);
        i ? (i = (this.Ghp = i).D_K2_GetActorLocation(); this.Hbv = new UE.TransformDouble; i = new UE.VectorDouble(i.X, i.Y, i.Z), (t = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.投出口特效偏移位置) && (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(this.ActorTransform.GetRotation().RotateVector(t)), i.X += MathUtils_1.MathUtils.CommonTempVector.X, i.Y += MathUtils_1.MathUtils.CommonTempVector.Y, i.Z += MathUtils_1.MathUtils.CommonTempVector.Z); this.Hbv.SetLocation(i); this.Hbv.SetRotation(this.ActorTransform.GetRotation())) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有投入口Actor")
    }
    ocv()
    {
        var t = this.Hte.GetReferenceActor(DollGrabDefine_1.LIGHT_GROUP_ACTOR_REF_KEY);
        if (t)
        {
            var i = this.U10(t);
            for (let t = 0; t < i.Num(); t++)
            {
                var s = i.Get(t);
                this.ecv.push(s)
            }
            t = ActorSystem_1.ActorSystem.Get(UE.KuroLevelSequenceActor.StaticClass(); this.Hte.ActorTransform, void 0, !1);
            t && (this.tcv = t; this.SwitchLightGroup(0))
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有灯光组Actor")
    }
    A10()
    {
        var t = this.Hte.GetReferenceActor(DollGrabDefine_1.TELEPORT_TRIGGER_REF_KEY);
        if (t)
        {
            var i = this.U10(t);
            for (let t = 0; t < i.Num(); t++)
            {
                var s = i.Get(t);
                e = this.U10(s);
                if (2 !== e.Num()) Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体传送门Actor组包含的Actor数量不正确");
                else
                    for (let t = 0; t < e.Num(); t++)
                    {
                        var h = e.Get(t);
                        h.IsA(UE.TriggerBox.StaticClass()) ? this.L10.push(h) : this.w10.push(h.D_K2_GetActorLocation())
                    }
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有传送门Actor")
    }
    wM0()
    {
        var t = this.Hte.GetReferenceActor(DollGrabDefine_1.CLAW_REF_KEY);
        t = (t ? this.khp = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体抓钩Actor"); this.Hte.GetReferenceActor(DollGrabDefine_1.CLAW_ROOT_CTRL_KEY));
        t = (t ? this.LM0 = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有钩爪根节点Actor"); this.Hte.GetReferenceActor(DollGrabDefine_1.CLAW_CHAIN_REF_KEY));
        t = (t ? this.EM0 = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有钩爪锁链Actor"); this.pLp = new DgmClawStateController_1.DgmClawStateController(this; this.khp; this.LM0; this.EM0; this.Hte.ActorTransform), ModelManager_1.ModelManager.DollGrabModel.DollGrabClawSequence ? this.pLp.Init() : this.P10 = !0; this.Hte.GetReferenceActor(DollGrabDefine_1.ROOF_ACTOR_REF_KEY));
        t ? this.a_v = t : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃机实体没有屋顶Actor")
    }
    OnClawSequenceLoaded()
    {
        this.P10 && this.pLp && this.pLp.Init();
        this.P10 = !1
    }
    jbv()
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
        for (const i of this.L10) i.OnActorBeginOverlap.Add(this.tNp);
        for (const s of this.QZ0) s.SetActorEnableCollision(!0), s.OnActorBeginOverlap.Add(this.zZ0);
        if (this.iNp(!0); this.wDv(), AudioSystem_1.AudioSystem.SetState(DollGrabDefine_1.GMAEPLAY_MUSIC_EVENT_NAME, "stage1"); this.WU0)
        {
            this.zs0();
            this.Gdv.CurrentScore = 0;
            for (const e of this.Gs0) e.SetActorEnableCollision(!0), e.OnActorBeginOverlap.Add(this.Xs0), e.OnActorEndOverlap.Add(this.Ys0);
            this.bDv()
        }
        this.a_v && this.a_v.SetActorEnableCollision(!1);
        this.SwitchLightGroup(3);
        this.$U0.clear()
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
            this.fkv = !1;
            0 === this.LeaveDollCount ? this.SwitchLightGroup(1) : this.SwitchLightGroup(2);
            for (const e of this.L10) e.OnActorBeginOverlap.Remove(this.tNp);
            for (const h of this.QZ0) h.SetActorEnableCollision(!1), h.OnActorBeginOverlap.Remove(this.zZ0);
            if (this.iNp(!1), 0 < this.fll && (AudioSystem_1.AudioSystem.ExecuteAction(this.fll, 0); this.fll = -1); this.jhp.X = 0; this.jhp.Y = 0; this.WU0)
            {
                this.Ks0 && this.Ks0.Remove();
                this.Ks0 = void 0;
                this.Ws0 = 0;
                this.Vs0 = [];
                this.Ns0 = !1;
                this.qdv(t);
                for (const o of this.Gs0) o.SetActorEnableCollision(!1), o.OnActorBeginOverlap.Remove(this.Xs0), o.OnActorEndOverlap.Remove(this.Ys0);
                this.IDv.get(o).clear();
                this.Js0();
                this.PDv()
            }
            this.a_v && this.a_v.SetActorEnableCollision(!0);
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
        this.khp && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp] 开启钩爪触发器Overlap检测"); this.khp.OnActorBeginOverlap.Add(this.bgp); this.khp.OnActorEndOverlap.Add(this.wgp))
    }
    StopClawTriggerOverlap()
    {
        this.khp && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp] 关闭钩爪触发器Overlap检测"); this.khp.OnActorBeginOverlap.Remove(this.bgp); this.khp.OnActorEndOverlap.Remove(this.wgp))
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
        else this.at_ && (this.fkv = !0)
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
            var t = (this.jU0 = 0, puerts_1.$ref)(void 0);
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
                        } t ? (MathUtils_1.MathUtils.CommonTempVector.FromUeVector(this.Hte.ActorTransform.InverseTransformPosition(h.D_K2_GetActorLocation())), MathUtils_1.MathUtils.CommonTempRotator.FromUeRotator(h.K2_GetActorRotation()); e = new DollGrabDefine_1.DollGrabMachineItem(h.Id, t, h, MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempRotator); this.$hp.set(h.Id, e), !this.EIe.DollGrabMachineInfo || this.EIe.DollGrabMachineInfo.wpp.includes(h.Id) || this.WU0 ? void 0 === e.AddTime && (this.jU0 += 1) : (this.vLp(h, !1, !1, !1); this.Whp.push(h.Id)); h.SetPhysicsParameters(this.XZ0; this.YZ0); this.WU0 && (e.IsEndlessStartItem = !0; this.Svv(e))) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 娃娃实体物品配置缺失", ["PbDataId";
this.EIe?.GetPbDataId()], ["ItemId", h.Id], ["CategoryId", t])
                }
            }
        }
    }
    yLp(e; h = !1)
    {
        var t;
        h ? ((t = new Protocol_1.Aki.Protocol.Ofp).ox0 = this.EIe.GetCreatureDataId(); t.jfp = e.ItemId, void 0 === e.AddTime || e.AddTime <= 0 || Net_1.Net.Call(18288, t; t =>
        {
            if (void 0 !== t) switch (this.Lgp.includes(e.ItemActor) && this.Lgp.splice(this.Lgp.indexOf(e.ItemActor), 1), t.Q4n)
            {
                case Protocol_1.Aki.Protocol.Q4n.KRs:
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd, 1e3 * e.AddTime);
                    this.WU0 ? this.Zs0(e, h) : this.Whp.push(e.ItemId), e.ItemActor.PlayGrabEffect(this.WU0, e.ItemActor.D_K2_GetActorLocation()), e.ItemActor.PlayTimeEffect();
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
                    Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 抓取时间球请求失败", ["errorCode", t.Q4n])
            }
        })) : ((t = new Protocol_1.Aki.Protocol.qfp).ox0 = this.EIe.GetCreatureDataId(); t.jfp = e.ItemId, Net_1.Net.Call(23359, t; t =>
        {
            if (void 0 !== t) switch (t.Q4n)
            {
                case Protocol_1.Aki.Protocol.Q4n.KRs:
                    if (e.ItemActor.PlayGrabEffectByTransform(this.WU0; this.Hbv); this.WU0) this.Zs0(e, h);
                    else
                    {
                        this.Whp.push(e.ItemId), --this.jU0;
                        var i = [];
                        for (const s of t.Bxv) i.push(
                        {
                            ItemId: s.L8n,
                            Count: s.n9n
                        });
                        this.$U0.has(s.L8n) ? this.$U0.set(s.L8n; this.$U0.get(s.L8n) + s.n9n) : this.$U0.set(s.L8n, s.n9n);
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll; this.jU0, i), e.ItemActor?.MainDoll && (this.yvv = e);
                        this.jU0 <= 0 && ControllerHolder_1.ControllerHolder.DollGrabMachineController.PreExitDollGrabMachine("GetAll")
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
                    Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp] 投入物品请求失败", ["errorCode", t.Q4n])
            }
        }))
    }
    vLp(t, i, s, e)
    {
        t.SetVisible(i, s), s || t.K2_AttachToActor(this.Ohp, void 0, 1, 1, 1, !1), e && t.TogglePlayIdleAnim(e)
    }
    iNp(t)
    {
        if (0 !== this.b10.length)
        {
            for (const i of this.b10) i.ToggleEnableConveyorBelt(t);
            this.oj0 && (this.oj0.RunningSpeed = t ? 1 : 0), t ? this.RDv = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.CONVEYOR_BELT_EVENT_NAME) : 0 < this.RDv && (AudioSystem_1.AudioSystem.ExecuteAction(this.RDv, 0); this.RDv = -1), ModelManager_1.ModelManager.DollGrabModel.ToggleCancelShadowCache(t)
        }
    }
    Qs0()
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
                this.qs0.set(h, h.D_K2_GetActorLocation());
                this.Gs0.push(h);
                this.IDv.set(h, new Set);
                h.SetActorEnableCollision(!1)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 93, "[DollGrabMachineComp][无尽模式] 娃娃机无尽关实体没有掉落生成点Actor")
    }
    Zs0(t, i)
    {
        0 < t.EndlessScore && (this.EndlessRewardData.CurrentScore += t.EndlessScore, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineEndlessScoreChanged; this.EndlessRewardData.CurrentScore, t.EndlessScore));
        var s;
        e = MathUtils_1.MathUtils.GetRandomItem(this.Fs0);
        e && (s = this.Os0.get(e)) && (this.Ns0 ? (this.ea0(s); this.Ns0 = !1; this.zs0()) : this.Vs0.push(s); this.Os0.delete(e); this.Fs0.splice(this.Fs0.indexOf(e), 1); this.Os0.set(t.ItemId, t); this.Fs0.push(t.ItemId); this.$hp.delete(t.ItemId); this.$hp.set(e, s), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp][无尽模式] 下一个随机掉落物品", ["CategoryId", s.CategoryId])
    }
    ea0(t)
    {
        var i = MathUtils_1.MathUtils.GetRandomItem(this.Gs0);
        if (i)
        {
            var s = this.qs0.get(i);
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
                this.vLp(t.ItemActor, !0, !0, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp][无尽模式] 掉落物品生成", ["CategoryId", t.CategoryId], ["SpawnPoint";
i.GetName()])
            }
        }
    }
    zs0()
    {
        var t, i;
        !this.Ks0 && this.js0 && (t = this.js0.GetFloatValue(.001 * this.Ws0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 93, "[DollGrabMachineComp][无尽模式] 开启掉落刷新计时", ["ElapsedTime", .001 * this.Ws0], ["RefreshTime", t]); i = t =>
        {
            var i;
            this.Ns0 = !0;
            this.Ks0 = void 0, 0 < this.Vs0.length && (i = this.Vs0.shift(); this.ea0(i); this.Ns0 = !1; this.zs0())
        }, t <= 0 ? i() : this.Ks0 = TimerSystem_1.TimerSystem.Delay(i, 1e3 * t))
    }
    Js0()
    {
        if (this.WU0)
        {
            let t = [];
            for (const i of this.$hp.values()) i.IsEndlessStartItem ? (this.vLp(i.ItemActor, !0, !1, !1), i.OriginLocation && i.ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform.TransformPosition(i.OriginLocation.ToUeVector()), !1, void 0, !0), i.OriginRotation && i.ItemActor.K2_SetActorRotation(i.OriginRotation.ToUeRotator(), !1)) : (i.ItemActor && this.vLp(i.ItemActor, !1, !1, !1); this.Os0.set(i.ItemId, i); this.Fs0.push(i.ItemId), t.push(i.ItemId));
            for (const s of t) this.$hp.delete(s);
            t = [];
            for (const e of this.Os0.values()) e.IsEndlessStartItem && (this.vLp(e.ItemActor, !0, !1, !1), e.ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform.TransformPosition(e.OriginLocation.ToUeVector()), !1, void 0, !0), e.OriginRotation && e.ItemActor.K2_SetActorRotation(e.OriginRotation.ToUeRotator(), !1); this.$hp.set(e.ItemId, e); this.Fs0.splice(this.Fs0.indexOf(e.ItemId), 1), t.push(e.ItemId));
            for (const h of t) this.Os0.delete(h)
        }
    }
    bDv()
    {
        for (const t of this.TDv.values()) t.StartAudio()
    }
    PDv()
    {
        for (const t of this.TDv.values()) t.StopAudio()
    }
    ADv()
    {
        for (const t of this.TDv.values()) t.PauseAudio();
        this.fll && AudioSystem_1.AudioSystem.ExecuteAction(this.fll, 1)
    }
    DDv()
    {
        for (const t of this.TDv.values()) t.ResumeAudio();
        this.fll && AudioSystem_1.AudioSystem.ExecuteAction(this.fll, 2)
    }
    wDv()
    {
        this.IsMachineActive && this.Bln && (0 < this.fll && AudioSystem_1.AudioSystem.ExecuteAction(this.fll, 0); this.fll = AudioSystem_1.AudioSystem.PostEvent(this.Bln; this.Hte.Owner,
        {
            CallbackMask: 1,
            CallbackHandler: t =>
            {
                0 === t && this.IsMachineActive && this.wDv()
            }
        }))
    }
    StartDissolve()
    {
        if (!(!this.vG0 || this.IG0 <= 0 || this.MG0 <= 0 || this.vG0.DissolveRadius >= this.IG0 || this.yG0))
        {
            this.SG0 && (TimerSystem_1.TimerSystem.Remove(this.SG0); this.SG0 = void 0);
            this.yG0 = TimerSystem_1.TimerSystem.Forever(t =>
            {
                this.EG0 >= this.IG0 ? (TimerSystem_1.TimerSystem.Remove(this.yG0); this.yG0 = void 0) : (this.EG0 += t * this.MG0; this.EG0 = Math.min(this.EG0; this.IG0); this.vG0.DissolveRadius = this.EG0)
            }, TimerSystem_1.MIN_TIME);
            this.LDv = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.ROOF_DISSOLVE_EVENT_NAME);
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
        if (!(!this.vG0 || this.IG0 <= 0 || this.MG0 <= 0 || this.vG0.DissolveRadius <= 0 || this.SG0))
        {
            this.yG0 && (this.yG0.Remove(); this.yG0 = void 0);
            this.SG0 = TimerSystem_1.TimerSystem.Forever(t =>
            {
                this.EG0 <= 0 ? (TimerSystem_1.TimerSystem.Remove(this.SG0); this.SG0 = void 0) : (this.EG0 -= t * this.MG0; this.EG0 = Math.max(this.EG0, 0); this.vG0.DissolveRadius = this.EG0)
            }, TimerSystem_1.MIN_TIME), 0 < this.LDv && (AudioSystem_1.AudioSystem.ExecuteAction(this.LDv, 0); this.LDv = -1);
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
            this.b10.forEach(t =>
            {
                t.ToggleEnableConveyorBelt(!1)
            });
            this.RDv && (AudioSystem_1.AudioSystem.ExecuteAction(this.RDv, 0); this.RDv = -1);
            this.pLp?.CurrentState && this.pLp.CurrentState.Pause();
            for (const t of this.$hp.values()) t.ItemActor && !this.Whp.includes(t.ItemId) && this.vLp(t.ItemActor, !0, !1, !1);
            this.ADv()
        }
    }
    ResumeDollGrabMachine()
    {
        this.mQo = !0;
        this.at_ = !1;
        this.b10.forEach(t =>
        {
            t.ToggleEnableConveyorBelt(!0)
        });
        this.RDv <= 0 && (this.RDv = AudioSystem_1.AudioSystem.PostEvent(DollGrabDefine_1.CONVEYOR_BELT_EVENT_NAME));
        this.pLp?.CurrentState && this.pLp.CurrentState.Resume();
        for (const t of this.$hp.values()) t.ItemActor && !this.Whp.includes(t.ItemId) && this.vLp(t.ItemActor, !0, !0, !0);
        this.fkv && (this.CheckTouchGetItemInClawTrigger(); this.fkv = !1);
        this.DDv()
    }
    SwitchLightGroup(t)
    {
        t = ModelManager_1.ModelManager.DollGrabModel.LightGroupSequenceMap.get(t);
        if (t)
        {
            this.tcv.SequencePlayer?.IsPlaying() && this.tcv.SequencePlayer?.Stop();
            var i = UE.NewArray(UE.Actor);
            this.tcv.SetSequence(t);
            for (const s of this.ecv) i.Add(s);
            this.tcv.SetBindingByTag(s.Tags.Get(0), i), i.Empty();
            this.tcv.SequencePlayer?.Play()
        }
    }
    qdv(t)
    {
        this.EndlessRewardData.CurrentScore = t.d10;
        this.EndlessRewardData.CurrentAccumulatedScore = t.c10;
        this.EndlessRewardData.HighestScore = t.AMs;
        this.EndlessRewardData.IsFirstGetReward = !1;
        this.EndlessRewardData.CurrentAccumulatedScore >= this.EndlessRewardData.TargetAccumulatedScore && !this.EndlessRewardData.IsFinalReward && (this.EndlessRewardData.IsFinalReward = !0; this.EndlessRewardData.IsFirstGetReward = !0)
    }
    async Svv(t)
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
        this.yvv && (t ? (this.vLp(this.yvv.ItemActor, !0, !1, !1); this.yvv.ItemActor.TogglePlayShow(!0, ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig?.展示动画播放速率 ?? 1)) : (this.yvv.ItemActor.D_K2_SetActorLocation(this.Hte.ActorTransform.TransformPosition(this.yvv.OriginLocation.ToUeVector()), !1, void 0, !0); this.yvv.ItemActor.TogglePlayShow(!1, 1); this.vLp(this.yvv.ItemActor, !1, !1, !1)), i) && (this.yvv = void 0)
    }
};
SceneItemDollGrabMachineComponent = SceneItemDollGrabMachineComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(374)], SceneItemDollGrabMachineComponent);
exports.SceneItemDollGrabMachineComponent = SceneItemDollGrabMachineComponent;
//# sourceMappingURL=SceneItemDollGrabMachineComponent.js.map
