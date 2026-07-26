"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActorAssistant = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Info_1 = require("../../../../../Core/Common/Info");
Log_1 = require("../../../../../Core/Common/Log");
PlotAudioById_1 = require("../../../../../Core/Define/ConfigQuery/PlotAudioById");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Net_1 = require("../../../../../Core/Net/Net");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TickSystem_1 = require("../../../../../Core/Tick/TickSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ObjectUtils_1 = require("../../../../../Core/Utils/ObjectUtils");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
Global_1 = require("../../../../Global");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
CharacterBuffIds_1 = require("../../../../NewWorld/Character/Common/Component/Abilities/CharacterBuffIds");
WorldFunctionLibrary_1 = require("../../../../World/Bridge/WorldFunctionLibrary");
WaitEntityTask_1 = require("../../../../World/Define/WaitEntityTask");
HoldingHandsController_1 = require("../../../HoldHands/HoldingHandsController");
PlotAudioModel_1 = require("../../PlotAudioModel");
PlotSequenceInertiaKeeper_1 = require("../../PlotSequenceInertiaKeeper");
SequenceDefine_1 = require("../SequenceDefine");
SeqBaseAssistant_1 = require("./SeqBaseAssistant");
BindingActorAnimBlendOutTime = .2;
class ActorAssistant extends SeqBaseAssistant_1.SeqBaseAssistant
{
    constructor()
    {
        super(...arguments);
        this.jto = void 0;
        this.Wto = void 0;
        this.Kto = ResourceSystem_1.ResourceSystem.InvalidId;
        this.Qto = ResourceSystem_1.ResourceSystem.InvalidId;
        this.Xto = void 0;
        this.p1p = new Array;
        this.PreLoadMouthAssetName = new Array;
        this.CurLoadMouthIndex = 0;
        this.PreLoadMouthAssetMap = new Map;
        this.Yto = void 0;
        this.Haa = !1;
        this.PreLoadNpcMap = new Map;
        this.NpcEntityMap = new Map;
        this.ch0 = Vector_1.Vector.Create();
        this.dh0 = Rotator_1.Rotator.Create();
        this.mh0 = Vector_1.Vector.Create();
        this.gh0 = Rotator_1.Rotator.Create();
        this.fh0 = void 0
    }
    Load(e)
    {
        this.Jto();
        this.sjc();
        this.zto(t =>
        {
            this.Zto(t);
            this.JUg(e)
        })
    }
    PreAllPlay(t)
    {
        var e;
        if ((PlotSequenceInertiaKeeper_1.PlotSequenceInertiaKeeper.Stop("ActorAssistant.PreAllPlay"); this.Model.DoNotHandlePlayerForControlEntityMode || !this.Model.SequenceData.SaveFinalTransform || (e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Valid && e.Entity?.GetComponent(247)?.IsOnVehicle && "Motorcycle" === e.Entity?.GetComponent(247)?.VehicleType || Global_1.Global.BaseCharacter.KuroSetMovementMode(
            {
                Mode: Global_1.Global.BaseCharacter.CharacterMovement.DefaultLandMovementMode,
                Context: "[Plot Sequence: ActorAssistant.PreAllPlay]"
            }); this.PreLoadNpcMap && 0 < this.PreLoadNpcMap.size) && this.Model.BlendInCharacters)
            for (const r of this.PreLoadNpcMap.keys())
            {
                var i = this.PreLoadNpcMap.get(r);
                if (i)
                {
                    let t = void 0;
                    if (this.Model.BlendInCharacters)
                    {
                        for (const n of this.Model.BlendInCharacters)
                            if (n?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()))
                            {
                                var o = n;
                                if (o && o.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh)
                                {
                                    t = o;
                                    break
                                }
                            } i && t && (t.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh ? (t.BeginSwitchPose(i, t; this.Model.SequenceData.AnimationBlendInTime, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "[NPC Blend]BeginSwitchPose 开始", ["Actor";
t.GetName()]), TimerSystem_1.TimerSystem.Next(() =>
                        {
                            TimerSystem_1.TimerSystem.Next(() =>
                            {
                                t.EndSwitchPose(t, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "[NPC Blend]EndSwitchPose 结束", ["Actor";
t.GetName()])
                            })
                        }); this.NpcEntityMap.has(r) && ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet.add(this.NpcEntityMap.get(r))) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "[NPC Blend]SkeletalMesh不相等", ["Actor";
t.GetName()]))
                    }
                }
            }
        let s = this.Model.BlendInCharacter;
        if (s = void 0 === s ? this.Model.SeqMainCharacter : s)
        {
            const a = s;
            this.Model.DoNotHandlePlayerForControlEntityMode || a.SkeletalMeshComponent0.SkeletalMesh !== Global_1.Global.BaseCharacter.Mesh.SkeletalMesh || (a.BeginSwitchPose(Global_1.Global.BaseCharacter, a; this.Model.SequenceData.AnimationBlendInTime, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "BeginSwitchPose 开始", ["Actor", Global_1.Global.BaseCharacter?.GetName()]), TimerSystem_1.TimerSystem.Next(() =>
            {
                a.EndSwitchPose(a, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "EndSwitchPose 结束", ["Actor", a])
            }))
        }
        t(!0)
    }
    PreEachPlay()
    {
        this.Haa || (this.eio(); this.Haa = !0);
        const o = UE.NewArray(UE.Actor);
        this.Model.BindingActorMap.forEach((t, e) =>
        {
            t.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), o.Empty(), o.Add(t), e.op_Equality(SequenceDefine_1.HERO_TAG) ? ((i = UE.NewArray(UE.BuiltinName)).Add(SequenceDefine_1.HERO_TAG), i.Add(1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? SequenceDefine_1.MALE_TAG : SequenceDefine_1.FEMALE_TAG); i = UE.KuroSequenceRuntimeFunctionLibrary.FindMatchAllTagsBinding(i; this.Model.GetCurrentSequence()), UE.KuroSequenceRuntimeFunctionLibrary.SetBindings(this.Model.CurLevelSeqActor, i, o)) : this.Model.CurLevelSeqActor.SetBindingByTag(e, o, !1, !0);
            var i = t.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
            i && (e = i.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && e.Montage_MuteAllMontage()
        });
        this.Model.BindingEntityMap.forEach((t, e) =>
        {
            o.Empty();
            t = t.Entity?.GetComponent(1)?.Owner;
            t && (o.Add(t); this.Model.CurLevelSeqActor.SetBindingByTag(e, o, !1, !0))
        });
        var t = 1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? SequenceDefine_1.FEMALE_TAG : SequenceDefine_1.MALE_TAG;
        e = this.Model.CurLevelSeqActor.GetBindingByTag(t, !0);
        for (let t = 0; t < e.Num(); t++)
        {
            var i = e.Get(t);
            if (i)
            {
                var s = this.Model.CurLevelSeqActor.SequencePlayer?.GetObjectBindings(i);
                if (s)
                    for (let t = 0; t < s?.Num(); t++)
                    {
                        var r = s.Get(t);
                        r && this.Model.CurLevelSeqActor.RemoveBinding(r, i)
                    }
            }
        }
    }
    EachStop()
    {
        this.Model.BindingActorMap.forEach((t, e) =>
        {
            t.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0)
        })
    }
    async AllStopPromise()
    {
        if (this.Promise = new CustomPromise_1.CustomPromise, ModelManager_1.ModelManager.PlotModel.InSeamlessFormation && await ControllerHolder_1.ControllerHolder.PlotController.CheckFormation(); this.TeleportToFinal(); this.rio(); this.Model.BindingEntityMap.clear(); this.PreLoadMouthAssetMap.clear(); this.Model.IsSeamless && ControllerHolder_1.ControllerHolder.FlowController.CollectSeamlessFinalize(1)) return !0;
        let e = !1;
        if (this.PreLoadNpcMap && 0 < this.PreLoadNpcMap.size && this.Model.BlendOutCharacters)
            for (const n of this.PreLoadNpcMap.keys())
            {
                var i = this.PreLoadNpcMap.get(n);
                if (i)
                {
                    let t = void 0;
                    if (this.Model.BlendOutCharacters)
                    {
                        for (const a of this.Model.BlendOutCharacters)
                            if (a?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()))
                            {
                                var o = a;
                                if (o && o.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh)
                                {
                                    t = o;
                                    break
                                }
                            } i && t && (t.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh ? (e = !0, t.BeginSwitchPose(t, i; this.Model.SequenceData.AnimationBlendOutTime, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "[NPC Blend]BeginSwitchPose 开始", ["Actor";
i.GetName()])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "[NPC Blend]SkeletalMesh不相等", ["Actor";
i.GetName()]))
                    }
                }
            }
        let t = this.Model.BlendOutCharacter;
        if (!(t = void 0 === t ? this.Model.SeqMainCharacter : t))
        {
            if (e)
            {
                this.Model.BeginSwitchFrame = 2;
                const r = await this.Promise.Promise;
                return r
            }
            return !(this.Promise = void 0)
        }
        this.jaa(!1);
        var s = t;
        if (this.Model.DoNotHandlePlayerForControlEntityMode || s.SkeletalMeshComponent0.SkeletalMesh !== Global_1.Global.BaseCharacter.Mesh.SkeletalMesh)
        {
            if (e)
            {
                this.Model.BeginSwitchFrame = 2;
                const r = await this.Promise.Promise;
                return r
            }
            return ControllerHolder_1.ControllerHolder.PlotBlendController.TryExecuteBlend(ModelManager_1.ModelManager.SequenceModel?.Config?.Path);
            this.nio(), !(this.Promise = void 0)
        }
        e = !0, s.BeginSwitchPose(s, Global_1.Global.BaseCharacter; this.Model.SequenceData.AnimationBlendOutTime, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "BeginSwitchPose 开始", ["Actor", Global_1.Global.BaseCharacter?.GetName()]), e && (this.Model.BeginSwitchFrame = 2);
        const r = await this.Promise.Promise;
        return r
    }
    EndSwitchPose()
    {
        let t = this.Model.BlendOutCharacter;
        var e = t = void 0 === t ? this.Model.SeqMainCharacter : t;
        this.Model.DoNotHandlePlayerForControlEntityMode || (e?.EndSwitchPose(Global_1.Global.BaseCharacter, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "EndSwitchPose结束", ["Actor", Global_1.Global.BaseCharacter?.GetName()]));
        for (const s of this.PreLoadNpcMap.keys())
        {
            var i = this.PreLoadNpcMap.get(s);
            if (i)
            {
                let t = void 0;
                if (this.Model.BlendOutCharacters)
                {
                    for (const r of this.Model.BlendOutCharacters)
                        if (r?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()))
                        {
                            var o = r;
                            if (o && o.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh)
                            {
                                t = o;
                                break
                            }
                        } i && t && (t.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh ? (t.EndSwitchPose(i, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "[NPC Blend]EndSwitchPose 结束", ["Actor";
i.GetName()])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "[NPC Blend]SkeletalMesh不相等", ["Actor";
i.GetName()]))
                }
            }
        }
        this.PreLoadNpcMap.clear();
        this.nio();
        this.Promise && (this.Promise.SetResult(!0); this.Promise = void 0)
    }
    TeleportToFinal()
    {
        var t, e;
        this.Model.DoNotHandlePlayerForControlEntityMode || (t = Global_1.Global.BaseCharacter?.CharacterActorComponent)?.Valid && this.Model.SequenceData.SaveFinalTransform && ((e = this.Model.GetLastTransform()) ? this.F8f(t, e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "SequenceData内缺失FinalPos，联系演出进行后处理"))
    }
    F8f(t, e)
    {
        var i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        if (i?.Valid && i.Entity?.GetComponent(247)?.IsOnVehicle && "Motorcycle" === i.Entity?.GetComponent(247)?.VehicleType)
        {
            var o, s;
            i = Vector_1.Vector.Create();
            let t = void 0;
            for ([o, s] of this.Model.BindingActorMap)
                if (o.op_Equality(SequenceDefine_1.MOTOR_TAG))
                {
                    t = s;
                    break
                } t?.IsValid() && t.IsA(UE.BP_BaseVehicle_Seq_V2_C.StaticClass()) && (r = t; e.GetRotation().GetForwardVector(i), i.MultiplyEqual(r.velocity));
            var r = new UE.VectorDouble(e.GetLocation().X; e.GetLocation().Y; e.GetLocation().Z);
            ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle(
            {
                ClientReason: "Sequence最终位置同步",
                TargetPosition: r,
                TargetRotation: e.GetRotation().Rotator(),
                TeleportMode: 1,
                NeedWaitStreaming: !this.Model.SequenceData.SaveFinalTransform,
                TargetSpeed: i
            })
        }
        else !t.FixBornLocation("Sequence最终位置同步", !0; e.GetLocation(), !1) && this.Model.SequenceData.bIsForceFinalTrans && t.SetActorLocation(e.GetLocation().ToUeVector(), "Sequence最终位置同步", !1);
        t.SetActorRotation(e.GetRotation().Rotator().ToUeRotator(), "Sequence最终位置同步");
        t.ClearInput(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "SaveFinalPos", ["transform", e]), ControllerHolder_1.ControllerHolder.FlowController.RequestPosition(e.GetLocation(); e.GetRotation().Rotator());
        for (const _ of this.Model.NpcGroupPerform)
        {
            var n, a;
            l = ModelManager_1.ModelManager.SequenceModel.NpcRelationMap.get(_);
            l ? 1 === l.RelationType && (l = l; n = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(l.Leader?.Entity); a = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(l.Follower?.Entity), n && a ? HoldingHandsController_1.HoldingHandsController.RequestHoldHands(l.Key, n, a, l.LeaderHandType, !1, !1, "Sequence结束") : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 46, "牵手者获取失败", ["leaderHandle", n], ["followerHandle", a])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 46, "Relation获取失败")
        }
    }
    End()
    {
        this.jto && this.jto.Cancel();
        this.Kto !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Kto); this.Kto = ResourceSystem_1.ResourceSystem.InvalidId);
        this.Qto !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Qto); this.Qto = ResourceSystem_1.ResourceSystem.InvalidId);
        this.Wto && (this.Wto.Remove(); this.Wto = void 0);
        this.Promise && this.Promise.SetResult(!1);
        this.Ch0();
        this.Model.IsStartTransformBlending = !1;
        this.Model.StartTransformBlendCallback = void 0, ControllerHolder_1.ControllerHolder.PlotBlendController.HasUnexecutedBlendInfo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "ActorAssistant.End: 执行未执行的Blend信息"), ControllerHolder_1.ControllerHolder.PlotBlendController.TryExecuteBlend(ModelManager_1.ModelManager.SequenceModel?.Config?.Path));
        this.p1p.length = 0;
        this.rio();
        this.jaa(!1);
        this.nio();
        for (const t of ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet) ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !0, "显示NPC", !1);
        ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet.clear();
        ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = void 0
    }
    sjc()
    {
        this.PreLoadNpcMap.clear(), ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet.clear();
        this.NpcEntityMap.clear();
        ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = void 0;
        var e = this.Model.SequenceData.绑定角色标签;
        i = e.Num();
        if (0 !== i)
            for (let t = 0; t < i; t++)
            {
                var o, s;
                r = e.Get(t);
                if (r.toString().includes("Perform_NPC"))
                {
                    var n = new Array;
                    if (ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithTag(r.toString(), n), 1 !== n.length)
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 46, "[NPC Blend]tag获取的Entity数量并非唯一", ["Tag", r.toString()], ["num", n.length]);
                        continue
                    }
                    var a = n[0];
                    l = a.Entity?.GetComponent(0);
                    if (!l)
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 46, "[NPC Blend]不存在的Entity", ["Tag", r.toString()], ["num", n.length]);
                        continue
                    }
                    var a = a.Entity?.EntityData?.GetActor();
                    if (!a?.IsValid())
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 46, "[NPC Blend]不存在的Entity actor", ["Tag", r.toString()], ["num", n.length]);
                        continue
                    }
                    if (!a.IsA(UE.BP_BaseNPC_C.StaticClass()))
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 46, "[NPC Blend]非BP_BaseNPC_C", ["Tag", r.toString()], ["num", n.length]);
                        continue
                    }
                    var n = a;
                    a = (this.PreLoadNpcMap.set(l.GetPbDataId(), n); l.GetCreatureDataId());
                    n = ModelManager_1.ModelManager.CreatureModel.GetEntityId(a);
                    a = EntitySystem_1.EntitySystem.Get(n);
                    if (!a) continue;
                    this.NpcEntityMap.set(l.GetPbDataId(), a)
                }
                SequenceDefine_1.MOTOR_TAG.op_Equality(r) && (n = new Array, ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithTag(r.toString(), n); 0 === n.length && (a = (l = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Valid ? l.Entity?.GetComponent(247) : void 0)?.IsOnVehicle && "Motorcycle" === a.VehicleType && a.VehicleEntity && (o = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(a.VehicleEntity)) && (n.push(o), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 7, "[Motor Blend]使用当前摩托车Entity", ["Tag", r.toString()]), 1 !== n.length ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 46, "[Motor Blend]tag获取的Entity数量并非唯一", ["Tag", r.toString()], ["num", n.length]) : (o = n[0]).Entity?.GetComponent(0) ? (s = o.Entity?.EntityData?.GetActor())?.IsValid() ? s.IsA(UE.TsBaseVehicle_C.StaticClass()) ? ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = o : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 46, "[Motor Blend]非BP_BaseVehicle_C", ["Tag", r.toString()], ["num", n.length]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 46, "[Motor Blend]不存在的Entity actor", ["Tag", r.toString()], ["num", n.length]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 46, "[Motor Blend]不存在的Entity", ["Tag", r.toString()], ["num", n.length]))
            }
    }
    Jto()
    {
        this.Model.BlendInCharacter = void 0;
        this.Model.BlendOutCharacter = void 0;
        var e = this.Model.SequenceData.GeneratedData?.BindingBP;
        if (e)
        {
            var i = this.Model.SequenceData.GeneratedData?.BlendInTag;
            o = this.Model.SequenceData.GeneratedData?.BlendInTags;
            s = this.Model.SequenceData.GeneratedData?.BlendOutTag;
            r = this.Model.SequenceData.GeneratedData?.BlendOutTags;
            n = this.Model.SequenceData.葫芦状态;
            a = e.Num();
            for (let t = 0; t < a; t++)
            {
                var l = e.Get(t);
                _ = UE.KuroActorManager.D_SpawnActor(Info_1.Info.World, l, MathUtils_1.MathUtils.DefaultTransformDouble, 1, void 0);
                if (ObjectUtils_1.ObjectUtils.IsValid(_))
                {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "生成Seq绑定蓝图的Actor", ["Class";
_.GetName()]);
                    var h = _;
                    if (h instanceof UE.BP_BaseRole_Seq_V2_C || h instanceof UE.BP_BaseVehicle_Seq_V2_C)
                    {
                        if (this.Model.BindingActorMap.set(h.BindingTag, _), _.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), 0 < n && h instanceof UE.BP_BaseRole_Seq_V2_C && h.ChangeHuluState(n), i && i.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(i) && (this.Model.BlendInCharacter = h), o)
                            for (let t = 0; t < o.Num(); t++)
                            {
                                var d = o.Get(t);
                                if (d && d.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(d))
                                {
                                    this.Model.BlendInCharacters?.push(h);
                                    break
                                }
                            }
                        if (s && s.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(s) && (this.Model.BlendOutCharacter = h), s)
                            for (let t = 0; t < r.Num(); t++)
                            {
                                var g = r.Get(t);
                                if (g && g.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(g))
                                {
                                    this.Model.BlendOutCharacters?.push(h);
                                    break
                                }
                            }
                    }
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "Seq绑定蓝图生成Actor失败", ["Class";
l.GetName()])
            }
        }
    }
    nio()
    {
        this.Model.BindingActorMap && 0 !== this.Model.BindingActorMap.size && (this.Model.BindingActorMap.forEach(t =>
        {
            t.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), t instanceof UE.BP_BaseRole_Seq_V2_C && t.CleanHuluState(), UE.KuroActorManager.DestroyActor(t)
        }); this.Model.BindingActorMap.clear(); this.Model.SeqMainCharacter = void 0; this.Model.MainSeqCharacterMesh = void 0; this.Model.BlendInCharacter = void 0; this.Model.BlendOutCharacter = void 0; this.Model.BlendInCharacters = void 0; this.Model.BlendOutCharacters = void 0)
    }
    jaa(t)
    {
        var e;
        i = this.Model.HidePlayerEntityHandle;
        t ? (e = (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Entity, !i && e && (this.Model.HidePlayerEntityHandle = t, e.DisableByKey(7), ControllerHolder_1.ControllerHolder.PlotController.HideSummonedEntity()), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity, !1, "Plot hide vehicle", !1)) : (i && ((t = i.Entity) && t.EnableByKey(7); this.Model.HidePlayerEntityHandle = void 0), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity && (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity, !0, "Plot enable vehicle", !1); ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = void 0))
    }
    zto(e)
    {
        const i = new Map;
        var o = this.Model.SequenceData.绑定角色标签;
        s = o.Num();
        if (0 === s) e(void 0);
        else
        {
            var r = new Array;
            for (let t = 0; t < s; t++)
            {
                var n = new Array;
                a = o.Get(t);
                if (!SequenceDefine_1.HERO_TAG.op_Equality(a) && (!a.toString().includes("Perform_NPC") && !SequenceDefine_1.MOTOR_TAG.op_Equality(a) && (n.length = 0, ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithTag(a.toString(), n), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "Sequence绑定找到实体", ["Tag", a.toString()], ["num", n.length]), 0 !== n.length)))
                {
                    i.set(a, n);
                    for (const _ of n)
                    {
                        var l = _.Entity.GetComponent(0);
                        r.push(l.GetCreatureDataId())
                    }
                }
            }
            0 === r.length ? e(void 0) : this.jto = WaitEntityTask_1.WaitEntityTask.Create("ActorAssistant.WaitBindingEntities", r; t =>
            {
                t || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 27, "有需要绑定的实体，但实体创建失败了");
                this.jto = void 0, e(i)
            })
        }
    }
    Zto(e)
    {
        if (e)
        {
            var i;
            o = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
            if (o)
            {
                let t = void 0;
                for (var [s, r] of e)
                    if (t = void 0, r && 0 !== r.length)
                        for (const n of r) n?.IsInit && n?.Valid && (i = n.Entity.GetComponent(1).ActorLocationProxy; i = Vector_1.Vector.DistSquared(i, o), void 0 === t || t > i) && (this.Model.BindingEntityMap.set(s, n); t = i);
                this.Model.BindingEntityMap.forEach((t, e) =>
                {
                    t = t.Entity.GetComponent(0)?.GetCreatureDataId();
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "实体被绑定入Sequence：", ["Tag", e.toString()], ["PbDataId", t])
                })
            }
        }
    }
    eio()
    {
        for (var [t, e] of this.Model.BindingEntityMap)
        {
            var i, o;
            e.Valid && (i = new SequenceDefine_1.SequenceEntityInfo; this.Model.ControlEntityMap.set(e.Id, i), (o = e.Entity.GetComponent(45))?.Valid && o.StopAllSkills("ActorAssistant.ControlBindingEntity"), (o = e.Entity.GetComponent(1))?.Valid && (this.Model.IsControlEntity || (o.SetCollisionEnable(!1, "Plot Sequence Binding"), (0, RegisterComponent_1.isComponentInstance)(o, 3) && o.Actor.CharRenderingComponent?.SetDisableFightDither(!0)); o.SetSequenceBinding(!0)), (o = e.Entity.GetComponent(76))?.Valid && (i.CacheMovementSync = o.GetEnableMovementSync(); o.SetEnableMovementSync(!1, "ActorAssistant")), t.op_Equality(SequenceDefine_1.BOSS_TAG) && (o = e.Entity.GetComponent(192))?.Valid && (o.MainAnimInstance.Montage_Stop(0), o.StartForceDisableAnimOptimization(0, !1)), (t = e.Entity.GetComponent(50))?.Valid && (t.StopMove(!0); i.MoveCompDisableHandle = t.Disable("Plot Sequence Binding")), (o = e.Entity.GetComponent(128))?.Valid && (i.UeMoveCompDisableHandle = o.Disable("Plot Sequence Binding")); this.Model.IsControlEntity && (t = e.Entity.GetComponent(49))?.Valid && (t.DisableHumanIk = !0; i.CacheDisableHumanIk = !0), (o = e.Entity.GetComponent(189))?.Valid && o.AddBuff(CharacterBuffIds_1.buffId.StoryInvincibleCommon,
            {
                InstigatorId: o.CreatureDataId,
                Reason: "ActorAssistant.ControlBindingEntity"
            }), e.Entity.GetComponent(53)?.DisableAi("Plot Sequence Binding"))
        }
    }
    rio()
    {
        if (this.Haa = !1; this.Model.BindingEntityMap && 0 !== this.Model.BindingEntityMap.size)
        {
            for (var [t, e] of this.Model.BindingEntityMap)
            {
                var i, o, s, r;
                n = this.Model.ControlEntityMap.get(e.Id);
                e?.Valid && ((s = e.Entity.GetComponent(1))?.Valid && (this.Model.IsControlEntity || s.SetCollisionEnable(!0, "Plot Sequence Binding"); s.SetSequenceBinding(!1), (0, RegisterComponent_1.isComponentInstance)(s, 3)) && (s.ClearInput(); this.Model.IsControlEntity || s.Actor.CharRenderingComponent?.SetDisableFightDither(!1), s.Actor.Mesh.SetBoundsScale(1); i = s.Actor.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass())) && (i = i.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && i.StopSlotAnimation(BindingActorAnimBlendOutTime, SequenceDefine_1.ABP_Seq_Slot_Name), t.op_Equality(SequenceDefine_1.BOSS_TAG) && (i = e.Entity.GetComponent(192))?.Valid && (i.CancelForceDisableAnimOptimization(0), i.ConsumeRootMotion()), n.CacheDisableHumanIk && (o = e.Entity.GetComponent(49))?.Valid && (o.DisableHumanIk = !1), t !== SequenceDefine_1.HERO_TAG && (o = e.Entity.GetComponent(76))?.Valid && n.CacheMovementSync && (o.SetEnableMovementSync(!0, "ActorAssistant"), o.CollectSampleAndSend(!0)), WorldFunctionLibrary_1.default.GetEntityTypeByEntity(e.Entity.Id) === Protocol_1.Aki.Protocol.kks.Proto_Npc && (t = Protocol_1.Aki.Protocol.ecs.create(), (r = Protocol_1.Aki.Protocol.Zks.create()).F4n = MathUtils_1.MathUtils.NumberToLong(s.CreatureData.GetCreatureDataId()); r.P5n = s.ActorLocationProxy; r.g8n = s.ActorRotationProxy; t.iVn = [r], Net_1.Net.Send(22126, t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("AI", 43, "向服务器同步NPC位置", ["实体ID", r.F4n], ["X", r.P5n.X], ["Y", r.P5n.Y], ["Z", r.P5n.Z]), (s = e.Entity.GetComponent(50))?.Valid && -1 !== n.MoveCompDisableHandle && (s.StopMove(!1), s.Enable(n.MoveCompDisableHandle, "[ActorAssistant.ReleaseBindingEntity] moveComp.Valid=true")), (t = e.Entity.GetComponent(128))?.Valid && -1 !== n.UeMoveCompDisableHandle && t.Enable(n.UeMoveCompDisableHandle, "[ActorAssistant.ReleaseBindingEntity] ueMoveComp.Valid=true"), (r = e.Entity.GetComponent(189))?.Valid && r.RemoveBuff(CharacterBuffIds_1.buffId.StoryInvincibleCommon, -1, "ActorAssistant.ReleaseBindingEntity"), e.Entity.GetComponent(53)?.EnableAi("Plot Sequence Binding"))
            }
            this.Model.BindingEntityMap.clear()
        }
    }
    JUg(i)
    {
        !this.Model.DoNotHandlePlayerForControlEntityMode && this.Model.SequenceData.NeedSwitchMainCharacter ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "剧情加载等待-Seq主角BP-开始"); this.Kto = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(this.Model.GetPlayerBpClass(), UE.Class; t =>
        {
            this.Kto = ResourceSystem_1.ResourceSystem.InvalidId, t ? (this.Model.SeqMainCharacter = UE.KuroActorManager.D_SpawnActor(Info_1.Info.World, t, new UE.TransformDouble(ModelManager_1.ModelManager.SequenceModel.HidePos), 1, void 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "剧情加载等待-Seq主角BP-Spawn完成"), 0 < (t = this.Model.SequenceData.葫芦状态) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "葫芦状态", ["HuluState", t]); this.Model.SeqMainCharacter.ChangeHuluState(t)); this.Model.BindingActorMap.set(SequenceDefine_1.HERO_TAG; this.Model.SeqMainCharacter); t = this.Model.SeqMainCharacter.MeshRef.ToAssetPathName(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-主角Mesh-开始"); this.Qto = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(t, UE.SkeletalMesh; t =>
            {
                this.Qto = ResourceSystem_1.ResourceSystem.InvalidId, t ? (this.Model.MainSeqCharacterMesh = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-主角Mesh-完成")) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-主角Mesh-失败");
                var e;
                t = this.Model.SeqMainCharacter.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
                t ? (t.SetSkeletalMesh(this.Model.MainSeqCharacterMesh), 0 !== this.Model.GetType() && 2 !== this.Model.GetType() || (e = t.D_GetRelativeTransform(); this.Model.SeqMainCharacter.D_K2_AddActorWorldTransform(e, !1, void 0, !1), t.D_K2_SetRelativeLocationAndRotation(Vector_1.Vector.ZeroVectorDouble, Rotator_1.Rotator.ZeroRotator, !1, void 0, !1))) : ControllerHolder_1.ControllerHolder.FlowController.LogError("网格体类型错误"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "剧情加载等待-Seq主角BP-完成"), i(!0)
            })) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "剧情加载等待-Seq主角BP-失败"), i(!1))
        })) : i(!0)
    }
    sio()
    {
        if (this.CurLoadMouthIndex >= this.PreLoadMouthAssetName.length) Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "预加载口型资源完成");
        this.Yto.SetResult(!0);
        else
        {
            const e = this.PreLoadMouthAssetName[this.CurLoadMouthIndex];
            if (this.CurLoadMouthIndex++, StringUtils_1.StringUtils.IsEmpty(e)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "预加载口型资源跳过，textKey 为空");
            this.sio();
            else
            {
                var t = PlotAudioById_1.configPlotAudioById.GetConfig(e);
                if (t)
                {
                    const i = PlotAudioModel_1.PlotAudioModel.GetAudioMouthAnimName(t);
                    t.GenLipSync ? ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(i, UE.AnimSequence; t =>
                    {
                        t ? (this.PreLoadMouthAssetMap.set(e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "预加载口型资源", ["assetPath", i])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 39, "预加载口型资源错误：有语音没口型", ["textKey", e], ["assetPath", i]);
                        this.sio()
                    }) : this.sio()
                }
                else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "预加载口型资源跳过，没有语音配置", ["textKey", e]);
                this.sio()
            }
        }
    }
    async BeginLoadMouthAssetPromise()
    {
        return this.Yto = new CustomPromise_1.CustomPromise;
        this.CurLoadMouthIndex = 0;
        this.PreLoadMouthAssetMap.clear(), void 0 === this.PreLoadMouthAssetName || 0 === this.PreLoadMouthAssetName.length ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "预加载口型资源为空"), !0) : (this.sio(); this.Yto.Promise)
    }
    TryApplyMouthAnim(t, e)
    {
        if (this.Model.TalkNpcList = this.Model.CurLevelSeqActor?.GetBindingByTag(SequenceDefine_1.TALK_NPC_TAG, !0); this.StopMouthAnim(); this.Xto = void 0; this.p1p.length = 0; this.Model.IsControlEntity || 1 === this.Model.GetType())
            if (this.Xto = this.PreLoadMouthAssetMap.get(t); this.Xto)
                if (this.FindApplyMouthAnim(e); 0 === this.p1p.length) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 39, "MouthAnim 没有找到口型ABP", ["ID", e]);
                else
                    for (const i of this.p1p) i.PlaySlotAnimationAsDynamicMontage(this.Xto, SequenceDefine_1.ABP_Mouth_Slot_Name, 0, 0, 1, 1, -1, 0, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "MouthAnim 播放口型", ["Key", t], ["Asset";
this.Xto.GetName()], ["ABP";
i.GetName()]);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 39, "MouthAnim 没有口型资源", ["TextKey", t])
    }
    FindApplyMouthAnim(e)
    {
        for (var [, t] of this.Model.BindingActorMap) t?.IsValid() && (e.includes(t.TalkID) || e.includes(t.TalkID_SP)) && 0 !== this.Model.CurLevelSeqActor.SequencePlayer.GetObjectBindings(t).Num() && (t = t.SkeletalMeshComponent0?.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && t.IsValid() && !this.p1p.includes(t) && this.p1p.push(t);
        if (void 0 !== this.Model.TalkNpcList)
        {
            var i = this.Model.TalkNpcList.Num();
            for (let t = 0; t < i; t++)
            {
                var o = this.Model.TalkNpcList.Get(t);
                s = o;
                s = (s?.IsValid() && (e.includes(s.TalkID) || e.includes(s.TalkID_SP)) && (s = s.SkeletalMeshComponent0?.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && s.IsValid() && !this.p1p.includes(s) && this.p1p.push(s), o);
                s = (s?.IsValid() && (e.includes(s.TalkID) || e.includes(s.TalkID_SP)) && (s = s.Skel_Main?.GetAnimInstance()) && s.IsValid() && !this.p1p.includes(s) && this.p1p.push(s), o);
                s = (s?.IsValid() && (e.includes(s.TalkID) || e.includes(s.TalkID_SP)) && (s = s.SkeletalMesh?.GetAnimInstance()) && s.IsValid() && !this.p1p.includes(s) && this.p1p.push(s), o);
                s?.IsValid() && (e.includes(s.TalkID) || e.includes(s.TalkID_SP)) && (o = s.SkeletalMesh?.GetAnimInstance()) && o.IsValid() && !this.p1p.includes(o) && this.p1p.push(o)
            }
        }
        this.Model.IsControlEntity && this.x0v(e)
    }
    x0v(t)
    {
        var e = this.Model.SequenceData?.实体说话人ID;
        if (e && 0 !== e.Num())
            for (const s of t)
            {
                var i;
                o = e.Get(s);
                !o || FNameUtil_1.FNameUtil.IsNothing(o) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "MouthAnim ControlEntity 说话人没有实体映射", ["TalkerId", s]) : (i = SequenceDefine_1.HERO_TAG.op_Equality(o) ? ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity : this.B0v(o); this.k0v(i, o, s))
            }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "MouthAnim ControlEntity 没有配置实体说话人ID")
    }
    B0v(t)
    {
        for (var [e, i] of this.Model.BindingEntityMap)
            if (t.op_Equality(e)) return i
    }
    k0v(t, e, i)
    {
        t?.Valid && t.Entity ? (t = t.Entity.GetComponent(192))?.Valid ? (t = t.MainAnimInstance)?.IsValid() ? this.p1p.includes(t) || this.p1p.push(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 39, "MouthAnim ControlEntity 实体没有MainAnimInstance", ["Tag", e.toString()], ["TalkerId", i]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 39, "MouthAnim ControlEntity 实体缺少动画组件", ["Tag", e.toString()], ["TalkerId", i]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 39, "MouthAnim ControlEntity 实体无效", ["Tag", e.toString()], ["TalkerId", i])
    }
    StopMouthAnim()
    {
        for (const t of this.p1p) t.StopSlotAnimation(0, SequenceDefine_1.ABP_Mouth_Slot_Name);
        this.p1p.length = 0
    }
    CheckHideBattleCharacter()
    {
        this.Model.DoNotHandlePlayerForControlEntityMode || (this.Model.SequenceData.HidePlayer || this.Model.SequenceData.NeedSwitchMainCharacter) && this.jaa(!0);
        for (const t of ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet) ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !1, "隐藏NPC", !1)
    }
    PlayerHide()
    {
        this.Model.BindingActorMap.get(SequenceDefine_1.HERO_TAG) && (this.Model.BindingActorMap.get(SequenceDefine_1.HERO_TAG).D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 46, "过场seq内不存在男女主，开始尝试隐藏")
    }
    StartTransformBlend(e)
    {
        var i = 1e3 * (this.Model.SequenceData.StartTransformBlendTime ?? 0);
        o = this.Model.GetCurrentSequence();
        if (o)
        {
            var s = Transform_1.Transform.Create();
            r = (0, puerts_1.$ref)(s.ToUeTransformOld());
            if (!UE.KuroSequenceRuntimeFunctionLibrary.GetFrameTransformByTag(o, SequenceDefine_1.HERO_TAG, UE.KuroSequenceRuntimeFunctionLibrary.GetPlaybackStart(o), r) || i <= 0) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 75, "[StartTransformBlend] blendTime<=0或未读到第一帧，跳过混合", ["blendTime", i]), e();
            else
            {
                s.FromUeTransform((0, puerts_1.$unref)(r));
                let t = s;
                this.Model.RelativeTransform && (o = Transform_1.Transform.Create(), s.ComposeTransforms(this.Model.RelativeTransform, o); t = o);
                r = Global_1.Global.BaseCharacter?.D_GetTransform();
                r ? (this.ch0 = Vector_1.Vector.Create(r.GetLocation()); this.dh0 = Rotator_1.Rotator.Create(r.GetRotation().Rotator()); this.mh0 = Vector_1.Vector.Create(t.GetLocation()); this.gh0 = Rotator_1.Rotator.Create(t.GetRotation().Rotator()); this.Model.IsStartTransformBlending = !0; this.Model.StartTransformBlendElapsed = 0; this.Model.StartTransformBlendDuration = i; this.Model.StartTransformBlendCallback = e; this.fh0 = TickSystem_1.TickSystem.Add(t =>
                {
                    this.TickStartTransformBlend(t)
                }, "StartTransformBlend", 4, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 75, "[StartTransformBlend] 开始起始位置混合", ["blendTime", i])) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 39, "[StartTransformBlend] BaseCharacter为空，跳过混合"), e())
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "[StartTransformBlend] 找不到当前Sequence，跳过混合"), e()
    }
    TickStartTransformBlend(t)
    {
        this.Model.StartTransformBlendElapsed += t;
        var t = Math.min(this.Model.StartTransformBlendElapsed / this.Model.StartTransformBlendDuration, 1);
        e = this.ch0;
        i = this.mh0;
        o = this.dh0;
        s = this.gh0;
        r = e.X + (i.X - e.X) * t;
        n = e.Y + (i.Y - e.Y) * t;
        i = e.Z + (i.Z - e.Z) * t;
        e = o.Pitch + (s.Pitch - o.Pitch) * t;
        a = o.Yaw + (s.Yaw - o.Yaw) * t;
        s = o.Roll + (s.Roll - o.Roll) * t;
        o = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        o?.Valid && (o.SetActorLocation(new UE.VectorDouble(r, n, i), "[StartTransformBlend]", !0); o.SetActorRotation(new UE.Rotator(e, a, s), "[StartTransformBlend]")), 1 <= t && (this.Ch0(); this.Model.IsStartTransformBlending = !1; r = this.Model.StartTransformBlendCallback; this.Model.StartTransformBlendCallback = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 75, "[StartTransformBlend] 混合完成，开始播放"); this.Model.TwiceAnimFlag = !0, r?.(); this.Model.TwiceAnimFlag = !1)
    }
    Ch0()
    {
        this.fh0 && (TickSystem_1.TickSystem.Remove(this.fh0.Id); this.fh0 = void 0)
    }
}
exports.ActorAssistant = ActorAssistant;
//# sourceMappingURL=ActorAssistant.js.map
