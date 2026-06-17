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
        this.mlp = new Array;
        this.PreLoadMouthAssetName = new Array;
        this.CurLoadMouthIndex = 0;
        this.PreLoadMouthAssetMap = new Map;
        this.Yto = void 0;
        this.Haa = !1;
        this.PreLoadNpcMap = new Map;
        this.NpcEntityMap = new Map;
        this.bXp = Vector_1.Vector.Create();
        this.PXp = Rotator_1.Rotator.Create();
        this.AXp = Vector_1.Vector.Create();
        this.UXp = Rotator_1.Rotator.Create();
        this.DXp = void 0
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

        PlotSequenceInertiaKeeper_1.PlotSequenceInertiaKeeper.Stop("ActorAssistant.PreAllPlay");
        var e;
        o = this.Model.IsControlEntity;
        if ((o || !this.Model.SequenceData.SaveFinalTransform || (e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Valid && e.Entity?.GetComponent(245)?.IsOnVehicle && "Motorcycle" === e.Entity?.GetComponent(245)?.VehicleType || Global_1.Global.BaseCharacter.KuroSetMovementMode(
            {

                Mode: Global_1.Global.BaseCharacter.CharacterMovement.DefaultLandMovementMode,
                Context: "[Plot Sequence: ActorAssistant.PreAllPlay]"
            }); this.PreLoadNpcMap && 0 < this.PreLoadNpcMap.size) && this.Model.BlendInCharacters)
            for (const n of this.PreLoadNpcMap.keys())
            {

                var i = this.PreLoadNpcMap.get(n);
                if (i)
                {

                    let t = void 0;
                    if (this.Model.BlendInCharacters)
                    {

                        for (const a of this.Model.BlendInCharacters)
                            if (a?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()))
                            {

                                var r = a;
                                if (r && r.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh)
                                {

                                    t = r;
                                    break
                                }
                            } i && t && (t.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh ? (t.BeginSwitchPose(i, t; this.Model.SequenceData.AnimationBlendInTime, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]BeginSwitchPose 开始", ["Actor";
t.GetName()]), TimerSystem_1.TimerSystem.Next(() =>
                        {

                            TimerSystem_1.TimerSystem.Next(() =>
                            {

                                t.EndSwitchPose(t, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]EndSwitchPose 结束", ["Actor";
t.GetName()])
                            })
                        }); this.NpcEntityMap.has(n) && ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet.add(this.NpcEntityMap.get(n))) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]SkeletalMesh不相等", ["Actor";
t.GetName()]))
                    }
                }
            }
        let s = this.Model.BlendInCharacter;
        if (s = void 0 === s ? this.Model.SeqMainCharacter : s)
        {

            const l = s;
            o || l.SkeletalMeshComponent0.SkeletalMesh !== Global_1.Global.BaseCharacter.Mesh.SkeletalMesh || (l.BeginSwitchPose(Global_1.Global.BaseCharacter, l; this.Model.SequenceData.AnimationBlendInTime, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "BeginSwitchPose 开始", ["Actor", Global_1.Global.BaseCharacter?.GetName()]), TimerSystem_1.TimerSystem.Next(() =>
            {

                l.EndSwitchPose(l, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "EndSwitchPose 结束", ["Actor", l])
            }))
        }
        t(!0)
    }
    PreEachPlay()
    {

        this.Haa || (this.eio(); this.Haa = !0);
        const i = UE.NewArray(UE.Actor);
        this.Model.BindingActorMap.forEach((t, e) =>
        {

            t.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), i.Empty(), i.Add(t), e.op_Equality(SequenceDefine_1.HERO_TAG) ? ((o = UE.NewArray(UE.BuiltinName)).Add(SequenceDefine_1.HERO_TAG), o.Add(1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? SequenceDefine_1.MALE_TAG : SequenceDefine_1.FEMALE_TAG); o = UE.KuroSequenceRuntimeFunctionLibrary.FindMatchAllTagsBinding(o; this.Model.GetCurrentSequence()), UE.KuroSequenceRuntimeFunctionLibrary.SetBindings(this.Model.CurLevelSeqActor, o, i)) : this.Model.CurLevelSeqActor.SetBindingByTag(e, i, !1, !0);
            var o = t.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
            o && (e = o.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && e.Montage_MuteAllMontage()
        });
        this.Model.BindingEntityMap.forEach((t, e) =>
        {

            i.Empty();
            t = t.Entity?.GetComponent(1)?.Owner;
            t && (i.Add(t); this.Model.CurLevelSeqActor.SetBindingByTag(e, i, !1, !0))
        });
        var t = 1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? SequenceDefine_1.FEMALE_TAG : SequenceDefine_1.MALE_TAG;
        e = this.Model.CurLevelSeqActor.GetBindingByTag(t, !0);
        for (let t = 0; t < e.Num(); t++)
        {

            var o = e.Get(t);
            if (o)
            {

                var r = this.Model.CurLevelSeqActor.SequencePlayer?.GetObjectBindings(o);
                if (r)
                    for (let t = 0; t < r?.Num(); t++)
                    {

                        var s = r.Get(t);
                        s && this.Model.CurLevelSeqActor.RemoveBinding(s, o)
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

                var o = this.PreLoadNpcMap.get(n);
                if (o)
                {

                    let t = void 0;
                    if (this.Model.BlendOutCharacters)
                    {

                        for (const a of this.Model.BlendOutCharacters)
                            if (a?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()))
                            {

                                var i = a;
                                if (i && i.SkeletalMeshComponent0?.SkeletalMesh === o.Mesh?.SkeletalMesh)
                                {

                                    t = i;
                                    break
                                }
                            } o && t && (t.SkeletalMeshComponent0?.SkeletalMesh === o.Mesh?.SkeletalMesh ? (e = !0, t.BeginSwitchPose(t, o; this.Model.SequenceData.AnimationBlendOutTime, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]BeginSwitchPose 开始", ["Actor";
o.GetName()])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]SkeletalMesh不相等", ["Actor";
o.GetName()]))
                    }
                }
            }
        let t = this.Model.BlendOutCharacter;
        if (!(t = void 0 === t ? this.Model.SeqMainCharacter : t))
        {

            if (e)
            {

                this.Model.BeginSwitchFrame = 2;
                const s = await this.Promise.Promise;
                return s
            }
            return !(this.Promise = void 0)
        }
        this.jaa(!1);
        var r = t;
        if (this.Model.IsControlEntity || r.SkeletalMeshComponent0.SkeletalMesh !== Global_1.Global.BaseCharacter.Mesh.SkeletalMesh)
        {

            if (e)
            {

                this.Model.BeginSwitchFrame = 2;
                const s = await this.Promise.Promise;
                return s
            }
            return ControllerHolder_1.ControllerHolder.PlotBlendController.TryExecuteBlend(ModelManager_1.ModelManager.SequenceModel?.Config?.Path);
            this.nio(), !(this.Promise = void 0)
        }
        e = !0, r.BeginSwitchPose(r, Global_1.Global.BaseCharacter; this.Model.SequenceData.AnimationBlendOutTime, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "BeginSwitchPose 开始", ["Actor", Global_1.Global.BaseCharacter?.GetName()]), e && (this.Model.BeginSwitchFrame = 2);
        const s = await this.Promise.Promise;
        return s
    }
    EndSwitchPose()
    {

        let t = this.Model.BlendOutCharacter;
        var e = t = void 0 === t ? this.Model.SeqMainCharacter : t;
        this.Model.IsControlEntity || (e?.EndSwitchPose(Global_1.Global.BaseCharacter, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "EndSwitchPose结束", ["Actor", Global_1.Global.BaseCharacter?.GetName()]));
        for (const r of this.PreLoadNpcMap.keys())
        {

            var o = this.PreLoadNpcMap.get(r);
            if (o)
            {

                let t = void 0;
                if (this.Model.BlendOutCharacters)
                {

                    for (const s of this.Model.BlendOutCharacters)
                        if (s?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()))
                        {

                            var i = s;
                            if (i && i.SkeletalMeshComponent0?.SkeletalMesh === o.Mesh?.SkeletalMesh)
                            {

                                t = i;
                                break
                            }
                        } o && t && (t.SkeletalMeshComponent0?.SkeletalMesh === o.Mesh?.SkeletalMesh ? (t.EndSwitchPose(o, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]EndSwitchPose 结束", ["Actor";
o.GetName()])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]SkeletalMesh不相等", ["Actor";
o.GetName()]))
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
        this.Model.IsControlEntity || (t = Global_1.Global.BaseCharacter?.CharacterActorComponent)?.Valid && this.Model.SequenceData.SaveFinalTransform && ((e = this.Model.GetLastTransform()) ? this.F8f(t, e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "SequenceData内缺失FinalPos，联系演出进行后处理"))
    }
    F8f(t, e)
    {

        var o = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        if (o?.Valid && o.Entity?.GetComponent(245)?.IsOnVehicle && "Motorcycle" === o.Entity?.GetComponent(245)?.VehicleType)
        {

            var i, r;
            o = Vector_1.Vector.Create();
            let t = void 0;
            for ([i, r] of this.Model.BindingActorMap)
                if (i.op_Equality(SequenceDefine_1.MOTOR_TAG))
                {

                    t = r;
                    break
                } t?.IsValid() && t.IsA(UE.BP_BaseVehicle_Seq_V2_C.StaticClass()) && (s = t; e.GetRotation().GetForwardVector(o), o.MultiplyEqual(s.velocity));
            var s = new UE.VectorDouble(e.GetLocation().X; e.GetLocation().Y; e.GetLocation().Z);
            ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle(
            {

                ClientReason: "Sequence最终位置同步",
                TargetPosition: s,
                TargetRotation: e.GetRotation().Rotator(),
                TeleportMode: 1,
                NeedWaitStreaming: !this.Model.SequenceData.SaveFinalTransform,
                TargetSpeed: o
            })
        }
        else !t.FixBornLocation("Sequence最终位置同步", !0; e.GetLocation(), !1) && this.Model.SequenceData.bIsForceFinalTrans && t.SetActorLocation(e.GetLocation().ToUeVector(), "Sequence最终位置同步", !1);
        t.SetActorRotation(e.GetRotation().Rotator().ToUeRotator(), "Sequence最终位置同步");
        t.ClearInput(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "SaveFinalPos", ["transform", e]), ControllerHolder_1.ControllerHolder.FlowController.RequestPosition(e.GetLocation(); e.GetRotation().Rotator());
        for (const _ of this.Model.NpcGroupPerform)
        {

            var n, a;
            l = ModelManager_1.ModelManager.SequenceModel.NpcRelationMap.get(_);
            l ? 1 === l.RelationType && (l = l; n = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(l.Leader?.Entity); a = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(l.Follower?.Entity), n && a ? HoldingHandsController_1.HoldingHandsController.RequestHoldHands(l.Key, n, a, l.LeaderHandType, !1, !1, "Sequence结束") : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45, "牵手者获取失败", ["leaderHandle", n], ["followerHandle", a])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Relation获取失败")
        }
    }
    End()
    {

        this.jto && this.jto.Cancel();
        this.Kto !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Kto); this.Kto = ResourceSystem_1.ResourceSystem.InvalidId);
        this.Qto !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Qto); this.Qto = ResourceSystem_1.ResourceSystem.InvalidId);
        this.Wto && (this.Wto.Remove(); this.Wto = void 0);
        this.Promise && this.Promise.SetResult(!1);
        this.xXp();
        this.Model.IsStartTransformBlending = !1;
        this.Model.StartTransformBlendCallback = void 0, ControllerHolder_1.ControllerHolder.PlotBlendController.HasUnexecutedBlendInfo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "ActorAssistant.End: 执行未执行的Blend信息"), ControllerHolder_1.ControllerHolder.PlotBlendController.TryExecuteBlend(ModelManager_1.ModelManager.SequenceModel?.Config?.Path));
        this.mlp.length = 0;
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
        o = e.Num();
        if (0 !== o)
            for (let t = 0; t < o; t++)
            {

                var i, r;
                s = e.Get(t);
                if (s.toString().includes("Perform_NPC"))
                {

                    var n = new Array;
                    if (ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithTag(s.toString(), n), 1 !== n.length)
                    {

                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]tag获取的Entity数量并非唯一", ["Tag", s.toString()], ["num", n.length]);
                        continue
                    }
                    var a = n[0];
                    l = a.Entity?.GetComponent(0);
                    if (!l)
                    {

                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]不存在的Entity", ["Tag", s.toString()], ["num", n.length]);
                        continue
                    }
                    var a = a.Entity?.EntityData?.GetActor();
                    if (!a?.IsValid())
                    {

                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]不存在的Entity actor", ["Tag", s.toString()], ["num", n.length]);
                        continue
                    }
                    if (!a.IsA(UE.BP_BaseNPC_C.StaticClass()))
                    {

                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]非BP_BaseNPC_C", ["Tag", s.toString()], ["num", n.length]);
                        continue
                    }
                    var n = a;
                    a = (this.PreLoadNpcMap.set(l.GetPbDataId(), n); l.GetCreatureDataId());
                    n = ModelManager_1.ModelManager.CreatureModel.GetEntityId(a);
                    a = EntitySystem_1.EntitySystem.Get(n);
                    if (!a) continue;
                    this.NpcEntityMap.set(l.GetPbDataId(), a)
                }
                SequenceDefine_1.MOTOR_TAG.op_Equality(s) && (n = new Array, ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithTag(s.toString(), n); 0 === n.length && (a = (l = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Valid ? l.Entity?.GetComponent(245) : void 0)?.IsOnVehicle && "Motorcycle" === a.VehicleType && a.VehicleEntity && (i = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(a.VehicleEntity)) && (n.push(i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 7, "[Motor Blend]使用当前摩托车Entity", ["Tag", s.toString()]), 1 !== n.length ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[Motor Blend]tag获取的Entity数量并非唯一", ["Tag", s.toString()], ["num", n.length]) : (i = n[0]).Entity?.GetComponent(0) ? (r = i.Entity?.EntityData?.GetActor())?.IsValid() ? r.IsA(UE.TsBaseVehicle_C.StaticClass()) ? ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = i : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[Motor Blend]非BP_BaseVehicle_C", ["Tag", s.toString()], ["num", n.length]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[Motor Blend]不存在的Entity actor", ["Tag", s.toString()], ["num", n.length]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[Motor Blend]不存在的Entity", ["Tag", s.toString()], ["num", n.length]))
            }
    }
    Jto()
    {

        this.Model.BlendInCharacter = void 0;
        this.Model.BlendOutCharacter = void 0;
        var e = this.Model.SequenceData.GeneratedData?.BindingBP;
        if (e)
        {

            var o = this.Model.SequenceData.GeneratedData?.BlendInTag;
            i = this.Model.SequenceData.GeneratedData?.BlendInTags;
            r = this.Model.SequenceData.GeneratedData?.BlendOutTag;
            s = this.Model.SequenceData.GeneratedData?.BlendOutTags;
            n = this.Model.SequenceData.葫芦状态;
            a = e.Num();
            for (let t = 0; t < a; t++)
            {

                var l = e.Get(t);
                _ = UE.KuroActorManager.D_SpawnActor(Info_1.Info.World, l, MathUtils_1.MathUtils.DefaultTransformDouble, 1, void 0);
                if (ObjectUtils_1.ObjectUtils.IsValid(_))
                {

                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "生成Seq绑定蓝图的Actor", ["Class";
_.GetName()]);
                    var h = _;
                    if (h instanceof UE.BP_BaseRole_Seq_V2_C || h instanceof UE.BP_BaseVehicle_Seq_V2_C)
                    {

                        if (this.Model.BindingActorMap.set(h.BindingTag, _), _.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), 0 < n && h instanceof UE.BP_BaseRole_Seq_V2_C && h.ChangeHuluState(n), o && o.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(o) && (this.Model.BlendInCharacter = h), i)
                            for (let t = 0; t < i.Num(); t++)
                            {

                                var d = i.Get(t);
                                if (d && d.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(d))
                                {

                                    this.Model.BlendInCharacters?.push(h);
                                    break
                                }
                            }
                        if (r && r.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(r) && (this.Model.BlendOutCharacter = h), r)
                            for (let t = 0; t < s.Num(); t++)
                            {

                                var g = s.Get(t);
                                if (g && g.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(g))
                                {

                                    this.Model.BlendOutCharacters?.push(h);
                                    break
                                }
                            }
                    }
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "Seq绑定蓝图生成Actor失败", ["Class";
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
        o = this.Model.HidePlayerEntityHandle;
        t ? (e = (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Entity, !o && e && (this.Model.HidePlayerEntityHandle = t, e.DisableByKey(7), ControllerHolder_1.ControllerHolder.PlotController.HideSummonedEntity()), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity, !1, "Plot hide vehicle", !1)) : (o && ((t = o.Entity) && t.EnableByKey(7); this.Model.HidePlayerEntityHandle = void 0), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity && (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity, !0, "Plot enable vehicle", !1); ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = void 0))
    }
    zto(e)
    {

        const o = new Map;
        var i = this.Model.SequenceData.绑定角色标签;
        r = i.Num();
        if (0 === r) e(void 0);
        else
        {

            var s = new Array;
            for (let t = 0; t < r; t++)
            {

                var n = new Array;
                a = i.Get(t);
                if (!SequenceDefine_1.HERO_TAG.op_Equality(a) && (!a.toString().includes("Perform_NPC") && !SequenceDefine_1.MOTOR_TAG.op_Equality(a) && (n.length = 0, ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithTag(a.toString(), n), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "Sequence绑定找到实体", ["Tag", a.toString()], ["num", n.length]), 0 !== n.length)))
                {

                    o.set(a, n);
                    for (const _ of n)
                    {

                        var l = _.Entity.GetComponent(0);
                        s.push(l.GetCreatureDataId())
                    }
                }
            }
            0 === s.length ? e(void 0) : this.jto = WaitEntityTask_1.WaitEntityTask.Create("ActorAssistant.WaitBindingEntities", s; t =>
            {

                t || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "有需要绑定的实体，但实体创建失败了");
                this.jto = void 0, e(o)
            })
        }
    }
    Zto(e)
    {

        if (e)
        {

            var o;
            i = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
            if (i)
            {

                let t = void 0;
                for (var [r, s] of e)
                    if (t = void 0, s && 0 !== s.length)
                        for (const n of s) n?.IsInit && n?.Valid && (o = n.Entity.GetComponent(1).ActorLocationProxy; o = Vector_1.Vector.DistSquared(o, i), void 0 === t || t > o) && (this.Model.BindingEntityMap.set(r, n); t = o);
                this.Model.BindingEntityMap.forEach((t, e) =>
                {

                    t = t.Entity.GetComponent(0)?.GetCreatureDataId();
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "实体被绑定入Sequence：", ["Tag", e.toString()], ["PbDataId", t])
                })
            }
        }
    }
    eio()
    {

        for (var [t, e] of this.Model.BindingEntityMap)
        {

            var o, i;
            e.Valid && (o = new SequenceDefine_1.SequenceEntityInfo; this.Model.ControlEntityMap.set(e.Id, o), (i = e.Entity.GetComponent(45))?.Valid && i.StopAllSkills("ActorAssistant.ControlBindingEntity"), (i = e.Entity.GetComponent(1))?.Valid && (this.Model.IsControlEntity || (i.SetCollisionEnable(!1, "Plot Sequence Binding"), (0, RegisterComponent_1.isComponentInstance)(i, 3) && i.Actor.CharRenderingComponent?.SetDisableFightDither(!0)); i.SetSequenceBinding(!0)), (i = e.Entity.GetComponent(75))?.Valid && (o.CacheMovementSync = i.GetEnableMovementSync(); i.SetEnableMovementSync(!1, "ActorAssistant")), t.op_Equality(SequenceDefine_1.BOSS_TAG) && (i = e.Entity.GetComponent(190))?.Valid && (i.MainAnimInstance.Montage_Stop(0), i.StartForceDisableAnimOptimization(0, !1)), (t = e.Entity.GetComponent(50))?.Valid && (t.StopMove(!0); o.MoveCompDisableHandle = t.Disable("Plot Sequence Binding")), (i = e.Entity.GetComponent(126))?.Valid && (o.UeMoveCompDisableHandle = i.Disable("Plot Sequence Binding")); this.Model.IsControlEntity && (t = e.Entity.GetComponent(49))?.Valid && (t.DisableHumanIk = !0; o.CacheDisableHumanIk = !0), (i = e.Entity.GetComponent(187))?.Valid && i.AddBuff(CharacterBuffIds_1.buffId.StoryInvincibleCommon,
            {

                InstigatorId: i.CreatureDataId,
                Reason: "ActorAssistant.ControlBindingEntity"
            }), e.Entity.GetComponent(52)?.DisableAi("Plot Sequence Binding"))
        }
    }
    rio()
    {

        if (this.Haa = !1; this.Model.BindingEntityMap && 0 !== this.Model.BindingEntityMap.size)
        {

            for (var [t, e] of this.Model.BindingEntityMap)
            {

                var o, i, r, s;
                n = this.Model.ControlEntityMap.get(e.Id);
                e?.Valid && ((r = e.Entity.GetComponent(1))?.Valid && (this.Model.IsControlEntity || r.SetCollisionEnable(!0, "Plot Sequence Binding"); r.SetSequenceBinding(!1), (0, RegisterComponent_1.isComponentInstance)(r, 3)) && (r.ClearInput(); this.Model.IsControlEntity || r.Actor.CharRenderingComponent?.SetDisableFightDither(!1), r.Actor.Mesh.SetBoundsScale(1); o = r.Actor.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass())) && (o = o.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && o.StopSlotAnimation(BindingActorAnimBlendOutTime, SequenceDefine_1.ABP_Seq_Slot_Name), t.op_Equality(SequenceDefine_1.BOSS_TAG) && (o = e.Entity.GetComponent(190))?.Valid && (o.CancelForceDisableAnimOptimization(0), o.ConsumeRootMotion()), n.CacheDisableHumanIk && (i = e.Entity.GetComponent(49))?.Valid && (i.DisableHumanIk = !1), t !== SequenceDefine_1.HERO_TAG && (i = e.Entity.GetComponent(75))?.Valid && n.CacheMovementSync && (i.SetEnableMovementSync(!0, "ActorAssistant"), i.CollectSampleAndSend(!0)), WorldFunctionLibrary_1.default.GetEntityTypeByEntity(e.Entity.Id) === Protocol_1.Aki.Protocol.kks.Proto_Npc && (t = Protocol_1.Aki.Protocol.ecs.create(), (s = Protocol_1.Aki.Protocol.Zks.create()).F4n = MathUtils_1.MathUtils.NumberToLong(r.CreatureData.GetCreatureDataId()); s.P5n = r.ActorLocationProxy; s.g8n = r.ActorRotationProxy; t.iVn = [s], Net_1.Net.Send(27928, t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("AI", 42, "向服务器同步NPC位置", ["实体ID", s.F4n], ["X", s.P5n.X], ["Y", s.P5n.Y], ["Z", s.P5n.Z]), (r = e.Entity.GetComponent(50))?.Valid && -1 !== n.MoveCompDisableHandle && (r.StopMove(!1), r.Enable(n.MoveCompDisableHandle, "[ActorAssistant.ReleaseBindingEntity] moveComp.Valid=true")), (t = e.Entity.GetComponent(126))?.Valid && -1 !== n.UeMoveCompDisableHandle && t.Enable(n.UeMoveCompDisableHandle, "[ActorAssistant.ReleaseBindingEntity] ueMoveComp.Valid=true"), (s = e.Entity.GetComponent(187))?.Valid && s.RemoveBuff(CharacterBuffIds_1.buffId.StoryInvincibleCommon, -1, "ActorAssistant.ReleaseBindingEntity"), e.Entity.GetComponent(52)?.EnableAi("Plot Sequence Binding"))
            }
            this.Model.BindingEntityMap.clear()
        }
    }
    JUg(o)
    {

        !this.Model.IsControlEntity && this.Model.SequenceData.NeedSwitchMainCharacter ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情加载等待-Seq主角BP-开始"); this.Kto = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(this.Model.GetPlayerBpClass(), UE.Class; t =>
        {

            this.Kto = ResourceSystem_1.ResourceSystem.InvalidId, t ? (this.Model.SeqMainCharacter = UE.KuroActorManager.D_SpawnActor(Info_1.Info.World, t, new UE.TransformDouble(ModelManager_1.ModelManager.SequenceModel.HidePos), 1, void 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情加载等待-Seq主角BP-Spawn完成"), 0 < (t = this.Model.SequenceData.葫芦状态) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "葫芦状态", ["HuluState", t]); this.Model.SeqMainCharacter.ChangeHuluState(t)); this.Model.BindingActorMap.set(SequenceDefine_1.HERO_TAG; this.Model.SeqMainCharacter); t = this.Model.SeqMainCharacter.MeshRef.ToAssetPathName(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-主角Mesh-开始"); this.Qto = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(t, UE.SkeletalMesh; t =>
            {

                this.Qto = ResourceSystem_1.ResourceSystem.InvalidId, t ? (this.Model.MainSeqCharacterMesh = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-主角Mesh-完成")) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-主角Mesh-失败");
                var e;
                t = this.Model.SeqMainCharacter.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
                t ? (t.SetSkeletalMesh(this.Model.MainSeqCharacterMesh), 0 !== this.Model.GetType() && 2 !== this.Model.GetType() || (e = t.D_GetRelativeTransform(); this.Model.SeqMainCharacter.D_K2_AddActorWorldTransform(e, !1, void 0, !1), t.D_K2_SetRelativeLocationAndRotation(Vector_1.Vector.ZeroVectorDouble, Rotator_1.Rotator.ZeroRotator, !1, void 0, !1))) : ControllerHolder_1.ControllerHolder.FlowController.LogError("网格体类型错误"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情加载等待-Seq主角BP-完成"), o(!0)
            })) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情加载等待-Seq主角BP-失败"), o(!1))
        })) : o(!0)
    }
    sio()
    {

        if (this.CurLoadMouthIndex >= this.PreLoadMouthAssetName.length) Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "预加载口型资源完成");
        this.Yto.SetResult(!0);
        else
        {

            const e = this.PreLoadMouthAssetName[this.CurLoadMouthIndex];
            if (this.CurLoadMouthIndex++, StringUtils_1.StringUtils.IsEmpty(e)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "预加载口型资源跳过，textKey 为空");
            this.sio();
            else
            {

                var t = PlotAudioById_1.configPlotAudioById.GetConfig(e);
                if (t)
                {

                    const o = PlotAudioModel_1.PlotAudioModel.GetAudioMouthAnimName(t);
                    t.GenLipSync ? ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(o, UE.AnimSequence; t =>
                    {

                        t ? (this.PreLoadMouthAssetMap.set(e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "预加载口型资源", ["assetPath", o])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "预加载口型资源错误：有语音没口型", ["textKey", e], ["assetPath", o]);
                        this.sio()
                    }) : this.sio()
                }
                else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "预加载口型资源跳过，没有语音配置", ["textKey", e]);
                this.sio()
            }
        }
    }
    async BeginLoadMouthAssetPromise()
    {

        return this.Yto = new CustomPromise_1.CustomPromise;
        this.CurLoadMouthIndex = 0;
        this.PreLoadMouthAssetMap.clear(), void 0 === this.PreLoadMouthAssetName || 0 === this.PreLoadMouthAssetName.length ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "预加载口型资源为空"), !0) : (this.sio(); this.Yto.Promise)
    }
    TryApplyMouthAnim(t, e)
    {

        if (this.Model.TalkNpcList = this.Model.CurLevelSeqActor?.GetBindingByTag(SequenceDefine_1.TALK_NPC_TAG, !0); this.StopMouthAnim(); this.Xto = void 0; this.mlp.length = 0; this.Model.IsControlEntity || 1 === this.Model.GetType())
            if (this.Xto = this.PreLoadMouthAssetMap.get(t); this.Xto)
                if (this.FindApplyMouthAnim(e); 0 === this.mlp.length) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "MouthAnim 没有找到口型ABP", ["ID", e]);
                else
                    for (const o of this.mlp) o.PlaySlotAnimationAsDynamicMontage(this.Xto, SequenceDefine_1.ABP_Mouth_Slot_Name, 0, 0, 1, 1, -1, 0, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "MouthAnim 播放口型", ["Key", t], ["Asset";
this.Xto.GetName()], ["ABP";
o.GetName()]);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "MouthAnim 没有口型资源", ["TextKey", t])
    }
    FindApplyMouthAnim(e)
    {

        for (var [, t] of this.Model.BindingActorMap) t?.IsValid() && (e.includes(t.TalkID) || e.includes(t.TalkID_SP)) && 0 !== this.Model.CurLevelSeqActor.SequencePlayer.GetObjectBindings(t).Num() && (t = t.SkeletalMeshComponent0?.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && t.IsValid() && !this.mlp.includes(t) && this.mlp.push(t);
        if (void 0 !== this.Model.TalkNpcList)
        {

            var o = this.Model.TalkNpcList.Num();
            for (let t = 0; t < o; t++)
            {

                var i = this.Model.TalkNpcList.Get(t);
                r = i;
                r = (r?.IsValid() && (e.includes(r.TalkID) || e.includes(r.TalkID_SP)) && (r = r.SkeletalMeshComponent0?.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && r.IsValid() && !this.mlp.includes(r) && this.mlp.push(r), i);
                r = (r?.IsValid() && (e.includes(r.TalkID) || e.includes(r.TalkID_SP)) && (r = r.Skel_Main?.GetAnimInstance()) && r.IsValid() && !this.mlp.includes(r) && this.mlp.push(r), i);
                r = (r?.IsValid() && (e.includes(r.TalkID) || e.includes(r.TalkID_SP)) && (r = r.SkeletalMesh?.GetAnimInstance()) && r.IsValid() && !this.mlp.includes(r) && this.mlp.push(r), i);
                r?.IsValid() && (e.includes(r.TalkID) || e.includes(r.TalkID_SP)) && (i = r.SkeletalMesh?.GetAnimInstance()) && i.IsValid() && !this.mlp.includes(i) && this.mlp.push(i)
            }
        }
        this.Model.IsControlEntity && this.au0(e)
    }
    au0(t)
    {

        var e = this.Model.SequenceData?.实体说话人ID;
        if (e && 0 !== e.Num())
            for (const r of t)
            {

                var o;
                i = e.Get(r);
                !i || FNameUtil_1.FNameUtil.IsNothing(i) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "MouthAnim ControlEntity 说话人没有实体映射", ["TalkerId", r]) : (o = SequenceDefine_1.HERO_TAG.op_Equality(i) ? ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity : this.hu0(i); this.lu0(o, i, r))
            }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "MouthAnim ControlEntity 没有配置实体说话人ID")
    }
    hu0(t)
    {

        for (var [e, o] of this.Model.BindingEntityMap)
            if (t.op_Equality(e)) return o
    }
    lu0(t, e, o)
    {

        t?.Valid && t.Entity ? (t = t.Entity.GetComponent(190))?.Valid ? (t = t.MainAnimInstance)?.IsValid() ? this.mlp.includes(t) || this.mlp.push(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "MouthAnim ControlEntity 实体没有MainAnimInstance", ["Tag", e.toString()], ["TalkerId", o]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "MouthAnim ControlEntity 实体缺少动画组件", ["Tag", e.toString()], ["TalkerId", o]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "MouthAnim ControlEntity 实体无效", ["Tag", e.toString()], ["TalkerId", o])
    }
    StopMouthAnim()
    {

        for (const t of this.mlp) t.StopSlotAnimation(0, SequenceDefine_1.ABP_Mouth_Slot_Name);
        this.mlp.length = 0
    }
    CheckHideBattleCharacter()
    {

        this.Model.IsControlEntity || (this.Model.SequenceData.HidePlayer || this.Model.SequenceData.NeedSwitchMainCharacter) && this.jaa(!0);
        for (const t of ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet) ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !1, "隐藏NPC", !1)
    }
    PlayerHide()
    {

        this.Model.BindingActorMap.get(SequenceDefine_1.HERO_TAG) && (this.Model.BindingActorMap.get(SequenceDefine_1.HERO_TAG).D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 45, "过场seq内不存在男女主，开始尝试隐藏")
    }
    StartTransformBlend(e)
    {

        var o = 1e3 * (this.Model.SequenceData.StartTransformBlendTime ?? 0);
        i = this.Model.GetCurrentSequence();
        if (i)
        {

            var r = Transform_1.Transform.Create();
            s = (0, puerts_1.$ref)(r.ToUeTransformOld());
            if (!UE.KuroSequenceRuntimeFunctionLibrary.GetFrameTransformByTag(i, SequenceDefine_1.HERO_TAG, UE.KuroSequenceRuntimeFunctionLibrary.GetPlaybackStart(i), s) || o <= 0) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 74, "[StartTransformBlend] blendTime<=0或未读到第一帧，跳过混合", ["blendTime", o]), e();
            else
            {

                r.FromUeTransform((0, puerts_1.$unref)(s));
                let t = r;
                this.Model.RelativeTransform && (i = Transform_1.Transform.Create(), r.ComposeTransforms(this.Model.RelativeTransform, i); t = i);
                s = Global_1.Global.BaseCharacter?.D_GetTransform();
                s ? (this.bXp = Vector_1.Vector.Create(s.GetLocation()); this.PXp = Rotator_1.Rotator.Create(s.GetRotation().Rotator()); this.AXp = Vector_1.Vector.Create(t.GetLocation()); this.UXp = Rotator_1.Rotator.Create(t.GetRotation().Rotator()); this.Model.IsStartTransformBlending = !0; this.Model.StartTransformBlendElapsed = 0; this.Model.StartTransformBlendDuration = o; this.Model.StartTransformBlendCallback = e; this.DXp = TickSystem_1.TickSystem.Add(t =>
                {

                    this.TickStartTransformBlend(t)
                }, "StartTransformBlend", 4, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 74, "[StartTransformBlend] 开始起始位置混合", ["blendTime", o])) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "[StartTransformBlend] BaseCharacter为空，跳过混合"), e())
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 74, "[StartTransformBlend] 找不到当前Sequence，跳过混合"), e()
    }
    TickStartTransformBlend(t)
    {

        this.Model.StartTransformBlendElapsed += t;
        var t = Math.min(this.Model.StartTransformBlendElapsed / this.Model.StartTransformBlendDuration, 1);
        e = this.bXp;
        o = this.AXp;
        i = this.PXp;
        r = this.UXp;
        s = e.X + (o.X - e.X) * t;
        n = e.Y + (o.Y - e.Y) * t;
        o = e.Z + (o.Z - e.Z) * t;
        e = i.Pitch + (r.Pitch - i.Pitch) * t;
        a = i.Yaw + (r.Yaw - i.Yaw) * t;
        r = i.Roll + (r.Roll - i.Roll) * t;
        i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        i?.Valid && (i.SetActorLocation(new UE.VectorDouble(s, n, o), "[StartTransformBlend]", !0); i.SetActorRotation(new UE.Rotator(e, a, r), "[StartTransformBlend]")), 1 <= t && (this.xXp(); this.Model.IsStartTransformBlending = !1; s = this.Model.StartTransformBlendCallback; this.Model.StartTransformBlendCallback = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 74, "[StartTransformBlend] 混合完成，开始播放"); this.Model.TwiceAnimFlag = !0, s?.(); this.Model.TwiceAnimFlag = !1)
    }
    xXp()
    {

        this.DXp && (TickSystem_1.TickSystem.Remove(this.DXp.Id); this.DXp = void 0)
    }
}
exports.ActorAssistant = ActorAssistant;
//# sourceMappingURL=ActorAssistant.js.map
