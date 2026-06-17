"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActorAssistant = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    PlotAudioById_1 = require("../../../../../Core/Define/ConfigQuery/PlotAudioById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TickSystem_1 = require("../../../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ObjectUtils_1 = require("../../../../../Core/Utils/ObjectUtils"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    Global_1 = require("../../../../Global"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CharacterBuffIds_1 = require("../../../../NewWorld/Character/Common/Component/Abilities/CharacterBuffIds"),
    WorldFunctionLibrary_1 = require("../../../../World/Bridge/WorldFunctionLibrary"),
    WaitEntityTask_1 = require("../../../../World/Define/WaitEntityTask"),
    HoldingHandsController_1 = require("../../../HoldHands/HoldingHandsController"),
    PlotAudioModel_1 = require("../../PlotAudioModel"),
    PlotController_1 = require("../../PlotController"),
    PlotSequenceInertiaKeeper_1 = require("../../PlotSequenceInertiaKeeper"),
    SequenceDefine_1 = require("../SequenceDefine"),
    SeqBaseAssistant_1 = require("./SeqBaseAssistant"),
    BindingActorAnimBlendOutTime = .2;
class ActorAssistant extends SeqBaseAssistant_1.SeqBaseAssistant {
    constructor() {
        super(...arguments), this.jto = void 0, this.Wto = void 0, this.Kto = ResourceSystem_1.ResourceSystem
            .InvalidId, this.Qto = ResourceSystem_1.ResourceSystem.InvalidId, this.Xto = void 0, this.p1p =
            new Array, this.PreLoadMouthAssetName = new Array, this.CurLoadMouthIndex = 0, this
            .PreLoadMouthAssetMap = new Map, this.Yto = void 0, this.Haa = !1, this.PreLoadNpcMap = new Map,
            this.NpcEntityMap = new Map, this.oh0 = Vector_1.Vector.Create(), this.nh0 = Rotator_1.Rotator
            .Create(), this.sh0 = Vector_1.Vector.Create(), this.ah0 = Rotator_1.Rotator.Create(), this.hh0 =
            void 0
    }
    Load(t) {
        this.Jto(), this.sjc(), this.zto(e => {
            this.Zto(e), this.JUg(t)
        })
    }
    PreAllPlay(e) {
        var t;
        if ((PlotSequenceInertiaKeeper_1.PlotSequenceInertiaKeeper.Stop("ActorAssistant.PreAllPlay"), this.Model
                .DoNotHandlePlayerForControlEntityMode || !this.Model.SequenceData.SaveFinalTransform || (t =
                    ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)
                ?.Valid && t.Entity?.GetComponent(246)
                ?.IsOnVehicle && "Motorcycle" === t.Entity?.GetComponent(246)
                ?.VehicleType || Global_1.Global.BaseCharacter.KuroSetMovementMode({
                    Mode: Global_1.Global.BaseCharacter.CharacterMovement.DefaultLandMovementMode,
                    Context: "[Plot Sequence: ActorAssistant.PreAllPlay]"
                }), this.PreLoadNpcMap && 0 < this.PreLoadNpcMap.size) && this.Model.BlendInCharacters)
            for (const r of this.PreLoadNpcMap.keys()) {
                var i = this.PreLoadNpcMap.get(r);
                if (i) {
                    let e = void 0;
                    if (this.Model.BlendInCharacters) {
                        for (const n of this.Model.BlendInCharacters)
                            if (n?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass())) {
                                var o = n;
                                if (o && o.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh) {
                                    e = o;
                                    break
                                }
                            } i && e && (e.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh ? (e
                                .BeginSwitchPose(i, e, this.Model.SequenceData.AnimationBlendInTime, !0),
                                Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45,
                                    "[NPC Blend]BeginSwitchPose 开始", ["Actor", e.GetName()]), TimerSystem_1
                                .TimerSystem.Next(() => {
                                    TimerSystem_1.TimerSystem.Next(() => {
                                        e.EndSwitchPose(e, !0), Log_1.Log.CheckInfo() && Log_1
                                            .Log.Info("Plot", 45, "[NPC Blend]EndSwitchPose 结束",
                                                ["Actor", e.GetName()])
                                    })
                                }), this.NpcEntityMap.has(r) && ModelManager_1.ModelManager.SequenceModel
                                .NeedHideNpcSet.add(this.NpcEntityMap.get(r))) : Log_1.Log.CheckInfo() &&
                            Log_1.Log.Info("Plot", 45, "[NPC Blend]SkeletalMesh不相等", ["Actor", e.GetName()])
                            )
                    }
                }
            }
        let s = this.Model.BlendInCharacter;
        if (s = void 0 === s ? this.Model.SeqMainCharacter : s) {
            const a = s;
            this.Model.DoNotHandlePlayerForControlEntityMode || a.SkeletalMeshComponent0.SkeletalMesh !==
                Global_1.Global.BaseCharacter.Mesh.SkeletalMesh || (a.BeginSwitchPose(Global_1.Global
                        .BaseCharacter, a, this.Model.SequenceData.AnimationBlendInTime, !0), Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Plot", 38, "BeginSwitchPose 开始", ["Actor", Global_1.Global
                        .BaseCharacter?.GetName()
                    ]), TimerSystem_1.TimerSystem.Next(() => {
                        a.EndSwitchPose(a, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38,
                            "EndSwitchPose 结束", ["Actor", a])
                    }))
        }
        e(!0)
    }
    PreEachPlay() {
        this.Haa || (this.eio(), this.Haa = !0);
        const o = UE.NewArray(UE.Actor);
        this.Model.BindingActorMap.forEach((e, t) => {
            e.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0),
                o.Empty(), o.Add(e), t.op_Equality(SequenceDefine_1.HERO_TAG) ? ((i = UE.NewArray(UE
                        .BuiltinName))
                    .Add(SequenceDefine_1.HERO_TAG), i.Add(1 === ModelManager_1.ModelManager
                        .PlayerInfoModel?.GetPlayerGender() ? SequenceDefine_1.MALE_TAG :
                        SequenceDefine_1.FEMALE_TAG), i = UE.KuroSequenceRuntimeFunctionLibrary
                    .FindMatchAllTagsBinding(i, this.Model.GetCurrentSequence()), UE
                    .KuroSequenceRuntimeFunctionLibrary.SetBindings(this.Model.CurLevelSeqActor, i, o)
                    ) : this.Model.CurLevelSeqActor.SetBindingByTag(t, o, !1, !0);
            var i = e.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
            i && (t = i.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && t
                .Montage_MuteAllMontage()
        }), this.Model.BindingEntityMap.forEach((e, t) => {
            o.Empty();
            e = e.Entity?.GetComponent(1)
                ?.Owner;
            e && (o.Add(e), this.Model.CurLevelSeqActor.SetBindingByTag(t, o, !1, !0))
        });
        var e = 1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? SequenceDefine_1
            .FEMALE_TAG : SequenceDefine_1.MALE_TAG,
            t = this.Model.CurLevelSeqActor.GetBindingByTag(e, !0);
        for (let e = 0; e < t.Num(); e++) {
            var i = t.Get(e);
            if (i) {
                var s = this.Model.CurLevelSeqActor.SequencePlayer?.GetObjectBindings(i);
                if (s)
                    for (let e = 0; e < s?.Num(); e++) {
                        var r = s.Get(e);
                        r && this.Model.CurLevelSeqActor.RemoveBinding(r, i)
                    }
            }
        }
    }
    EachStop() {
        this.Model.BindingActorMap.forEach((e, t) => {
            e.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0)
        })
    }
    async AllStopPromise() {
        if (this.Promise = new CustomPromise_1.CustomPromise, ModelManager_1.ModelManager.PlotModel
            .InSeamlessFormation && await PlotController_1.PlotController.CheckFormation(), this
            .TeleportToFinal(), this.rio(), this.Model.BindingEntityMap.clear(), this.PreLoadMouthAssetMap
            .clear(), this.Model.IsSeamless && ControllerHolder_1.ControllerHolder.FlowController
            .CollectSeamlessFinalize(1)) return !0;
        let t = !1;
        if (this.PreLoadNpcMap && 0 < this.PreLoadNpcMap.size && this.Model.BlendOutCharacters)
            for (const n of this.PreLoadNpcMap.keys()) {
                var i = this.PreLoadNpcMap.get(n);
                if (i) {
                    let e = void 0;
                    if (this.Model.BlendOutCharacters) {
                        for (const a of this.Model.BlendOutCharacters)
                            if (a?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass())) {
                                var o = a;
                                if (o && o.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh) {
                                    e = o;
                                    break
                                }
                            } i && e && (e.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh ? (
                                t = !0, e.BeginSwitchPose(e, i, this.Model.SequenceData
                                    .AnimationBlendOutTime, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                                    "Plot", 45, "[NPC Blend]BeginSwitchPose 开始", ["Actor", i.GetName()])) :
                            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45,
                                "[NPC Blend]SkeletalMesh不相等", ["Actor", i.GetName()]))
                    }
                }
            }
        let e = this.Model.BlendOutCharacter;
        if (!(e = void 0 === e ? this.Model.SeqMainCharacter : e)) {
            if (t) {
                this.Model.BeginSwitchFrame = 2;
                const r = await this.Promise.Promise;
                return r
            }
            return !(this.Promise = void 0)
        }
        this.jaa(!1);
        var s = e;
        if (this.Model.DoNotHandlePlayerForControlEntityMode || s.SkeletalMeshComponent0.SkeletalMesh !==
            Global_1.Global.BaseCharacter.Mesh.SkeletalMesh) {
            if (t) {
                this.Model.BeginSwitchFrame = 2;
                const r = await this.Promise.Promise;
                return r
            }
            return ControllerHolder_1.ControllerHolder.PlotBlendController.TryExecuteBlend(ModelManager_1
                .ModelManager.SequenceModel?.Config?.Path), this.nio(), !(this.Promise = void 0)
        }
        t = !0, s.BeginSwitchPose(s, Global_1.Global.BaseCharacter, this.Model.SequenceData
            .AnimationBlendOutTime, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38,
            "BeginSwitchPose 开始", ["Actor", Global_1.Global.BaseCharacter?.GetName()]), t && (this.Model
            .BeginSwitchFrame = 2);
        const r = await this.Promise.Promise;
        return r
    }
    EndSwitchPose() {
        let e = this.Model.BlendOutCharacter;
        var t = e = void 0 === e ? this.Model.SeqMainCharacter : e;
        this.Model.DoNotHandlePlayerForControlEntityMode || (t?.EndSwitchPose(Global_1.Global.BaseCharacter, !
            0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "EndSwitchPose结束", ["Actor", Global_1
                .Global.BaseCharacter?.GetName()
            ]));
        for (const s of this.PreLoadNpcMap.keys()) {
            var i = this.PreLoadNpcMap.get(s);
            if (i) {
                let e = void 0;
                if (this.Model.BlendOutCharacters) {
                    for (const r of this.Model.BlendOutCharacters)
                        if (r?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass())) {
                            var o = r;
                            if (o && o.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh) {
                                e = o;
                                break
                            }
                        } i && e && (e.SkeletalMeshComponent0?.SkeletalMesh === i.Mesh?.SkeletalMesh ? (e
                            .EndSwitchPose(i, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45,
                                "[NPC Blend]EndSwitchPose 结束", ["Actor", i.GetName()])) : Log_1.Log
                        .CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]SkeletalMesh不相等", ["Actor", i
                            .GetName()
                        ]))
                }
            }
        }
        this.PreLoadNpcMap.clear(), this.nio(), this.Promise && (this.Promise.SetResult(!0), this.Promise =
            void 0)
    }
    TeleportToFinal() {
        var e, t;
        this.Model.DoNotHandlePlayerForControlEntityMode || (e = Global_1.Global.BaseCharacter
                ?.CharacterActorComponent)
            ?.Valid && this.Model.SequenceData.SaveFinalTransform && ((t = this.Model.GetLastTransform()) ? this
                .F8f(e, t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26,
                    "SequenceData内缺失FinalPos，联系演出进行后处理"))
    }
    F8f(e, t) {
        var i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        if (i?.Valid && i.Entity?.GetComponent(246)
            ?.IsOnVehicle && "Motorcycle" === i.Entity?.GetComponent(246)
            ?.VehicleType) {
            var o, s, i = Vector_1.Vector.Create();
            let e = void 0;
            for ([o, s] of this.Model.BindingActorMap)
                if (o.op_Equality(SequenceDefine_1.MOTOR_TAG)) {
                    e = s;
                    break
                } e?.IsValid() && e.IsA(UE.BP_BaseVehicle_Seq_V2_C.StaticClass()) && (r = e, t.GetRotation()
                .GetForwardVector(i), i.MultiplyEqual(r.velocity));
            var r = new UE.VectorDouble(t.GetLocation()
                .X, t.GetLocation()
                .Y, t.GetLocation()
                .Z);
            ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle({
                ClientReason: "Sequence最终位置同步",
                TargetPosition: r,
                TargetRotation: t.GetRotation()
                    .Rotator(),
                TeleportMode: 1,
                NeedWaitStreaming: !this.Model.SequenceData.SaveFinalTransform,
                TargetSpeed: i
            })
        } else !e.FixBornLocation("Sequence最终位置同步", !0, t.GetLocation(), !1) && this.Model.SequenceData
            .bIsForceFinalTrans && e.SetActorLocation(t.GetLocation()
                .ToUeVector(), "Sequence最终位置同步", !1), e.SetActorRotation(t.GetRotation()
                .Rotator()
                .ToUeRotator(), "Sequence最终位置同步");
        e.ClearInput(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "SaveFinalPos", ["transform", t]),
            ControllerHolder_1.ControllerHolder.FlowController.RequestPosition(t.GetLocation(), t.GetRotation()
                .Rotator());
        for (const _ of this.Model.NpcGroupPerform) {
            var n, a, l = ModelManager_1.ModelManager.SequenceModel.NpcRelationMap.get(_);
            l ? 1 === l.RelationType && (l = l, n = ModelManager_1.ModelManager.CharacterModel
                .GetHandleByEntity(l.Leader?.Entity), a = ModelManager_1.ModelManager.CharacterModel
                .GetHandleByEntity(l.Follower?.Entity), n && a ? HoldingHandsController_1
                .HoldingHandsController.RequestHoldHands(l.Key, n, a, l.LeaderHandType, !1, !1,
                    "Sequence结束") : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45, "牵手者获取失败", [
                    "leaderHandle", n
                ], ["followerHandle", a])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45,
                "Relation获取失败")
        }
    }
    End() {
        this.jto && this.jto.Cancel(), this.Kto !== ResourceSystem_1.ResourceSystem.InvalidId && (
                ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Kto), this.Kto = ResourceSystem_1
                .ResourceSystem.InvalidId), this.Qto !== ResourceSystem_1.ResourceSystem.InvalidId && (
                ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Qto), this.Qto = ResourceSystem_1
                .ResourceSystem.InvalidId), this.Wto && (this.Wto.Remove(), this.Wto = void 0), this.Promise &&
            this.Promise.SetResult(!1), this.lh0(), this.Model.IsStartTransformBlending = !1, this.Model
            .StartTransformBlendCallback = void 0, ControllerHolder_1.ControllerHolder.PlotBlendController
            .HasUnexecutedBlendInfo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7,
                    "ActorAssistant.End: 执行未执行的Blend信息"), ControllerHolder_1.ControllerHolder
                .PlotBlendController.TryExecuteBlend(ModelManager_1.ModelManager.SequenceModel?.Config?.Path)),
            this.p1p.length = 0, this.rio(), this.jaa(!1), this.nio();
        for (const e of ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet) ControllerHolder_1
            .ControllerHolder.CreatureController.SetEntityEnable(e, !0, "显示NPC", !1);
        ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet.clear(), ModelManager_1.ModelManager
            .SequenceModel.PlotBindingVehicle = void 0
    }
    sjc() {
        this.PreLoadNpcMap.clear(), ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet.clear(), this
            .NpcEntityMap.clear(), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = void 0;
        var t = this.Model.SequenceData.绑定角色标签,
            i = t.Num();
        if (0 !== i)
            for (let e = 0; e < i; e++) {
                var o, s, r = t.Get(e);
                if (r.toString()
                    .includes("Perform_NPC")) {
                    var n = new Array;
                    if (ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithTag(r.toString(), n), 1 !== n
                        .length) {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]tag获取的Entity数量并非唯一", [
                            "Tag", r.toString()
                        ], ["num", n.length]);
                        continue
                    }
                    var a = n[0],
                        l = a.Entity?.GetComponent(0);
                    if (!l) {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]不存在的Entity", ["Tag", r
                            .toString()
                        ], ["num", n.length]);
                        continue
                    }
                    var a = a.Entity?.EntityData?.GetActor();
                    if (!a?.IsValid()) {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]不存在的Entity actor", [
                            "Tag", r.toString()
                        ], ["num", n.length]);
                        continue
                    }
                    if (!a.IsA(UE.BP_BaseNPC_C.StaticClass())) {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]非BP_BaseNPC_C", [
                            "Tag", r.toString()
                        ], ["num", n.length]);
                        continue
                    }
                    var n = a,
                        a = (this.PreLoadNpcMap.set(l.GetPbDataId(), n), l.GetCreatureDataId()),
                        n = ModelManager_1.ModelManager.CreatureModel.GetEntityId(a),
                        a = EntitySystem_1.EntitySystem.Get(n);
                    if (!a) continue;
                    this.NpcEntityMap.set(l.GetPbDataId(), a)
                }
                SequenceDefine_1.MOTOR_TAG.op_Equality(r) && (n = new Array, ModelManager_1.ModelManager
                    .CreatureModel.GetEntitiesWithTag(r.toString(), n), 0 === n.length && (a = (l =
                            ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)
                        ?.Valid ? l.Entity?.GetComponent(246) : void 0)
                    ?.IsOnVehicle && "Motorcycle" === a.VehicleType && a.VehicleEntity && (o =
                        ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(a.VehicleEntity)) && (n
                        .push(o), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 7,
                        "[Motor Blend]使用当前摩托车Entity", ["Tag", r.toString()]), 1 !== n.length ? Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("Plot", 45, "[Motor Blend]tag获取的Entity数量并非唯一", ["Tag",
                        r.toString()
                    ], ["num", n.length]) : (o = n[0])
                    .Entity?.GetComponent(0) ? (s = o.Entity?.EntityData?.GetActor())
                    ?.IsValid() ? s.IsA(UE.TsBaseVehicle_C.StaticClass()) ? ModelManager_1.ModelManager
                    .SequenceModel.PlotBindingVehicle = o : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "Plot", 45, "[Motor Blend]非BP_BaseVehicle_C", ["Tag", r.toString()], ["num", n
                            .length
                        ]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45,
                        "[Motor Blend]不存在的Entity actor", ["Tag", r.toString()], ["num", n.length]) : Log_1
                    .Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[Motor Blend]不存在的Entity", ["Tag", r
                        .toString()
                    ], ["num", n.length]))
            }
    }
    Jto() {
        this.Model.BlendInCharacter = void 0, this.Model.BlendOutCharacter = void 0;
        var t = this.Model.SequenceData.GeneratedData?.BindingBP;
        if (t) {
            var i = this.Model.SequenceData.GeneratedData?.BlendInTag,
                o = this.Model.SequenceData.GeneratedData?.BlendInTags,
                s = this.Model.SequenceData.GeneratedData?.BlendOutTag,
                r = this.Model.SequenceData.GeneratedData?.BlendOutTags,
                n = this.Model.SequenceData.葫芦状态,
                a = t.Num();
            for (let e = 0; e < a; e++) {
                var l = t.Get(e),
                    _ = UE.KuroActorManager.D_SpawnActor(Info_1.Info.World, l, MathUtils_1.MathUtils
                        .DefaultTransformDouble, 1, void 0);
                if (ObjectUtils_1.ObjectUtils.IsValid(_)) {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "生成Seq绑定蓝图的Actor", ["Class", _
                        .GetName()
                    ]);
                    var h = _;
                    if (h instanceof UE.BP_BaseRole_Seq_V2_C || h instanceof UE.BP_BaseVehicle_Seq_V2_C) {
                        if (this.Model.BindingActorMap.set(h.BindingTag, _), _.D_K2_SetActorLocation(
                                ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), 0 < n &&
                            h instanceof UE.BP_BaseRole_Seq_V2_C && h.ChangeHuluState(n), i && i.op_Equality(h
                                .BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(i) && (this.Model
                                .BlendInCharacter = h), o)
                            for (let e = 0; e < o.Num(); e++) {
                                var d = o.Get(e);
                                if (d && d.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(d)) {
                                    this.Model.BlendInCharacters?.push(h);
                                    break
                                }
                            }
                        if (s && s.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(s) && (this
                                .Model.BlendOutCharacter = h), s)
                            for (let e = 0; e < r.Num(); e++) {
                                var g = r.Get(e);
                                if (g && g.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(g)) {
                                    this.Model.BlendOutCharacters?.push(h);
                                    break
                                }
                            }
                    }
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "Seq绑定蓝图生成Actor失败", ["Class", l
                    .GetName()
                ])
            }
        }
    }
    nio() {
        this.Model.BindingActorMap && 0 !== this.Model.BindingActorMap.size && (this.Model.BindingActorMap
            .forEach(e => {
                e.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !
                        0), e instanceof UE.BP_BaseRole_Seq_V2_C && e.CleanHuluState(), UE
                    .KuroActorManager.DestroyActor(e)
            }), this.Model.BindingActorMap.clear(), this.Model.SeqMainCharacter = void 0, this.Model
            .MainSeqCharacterMesh = void 0, this.Model.BlendInCharacter = void 0, this.Model
            .BlendOutCharacter = void 0, this.Model.BlendInCharacters = void 0, this.Model
            .BlendOutCharacters = void 0)
    }
    jaa(e) {
        var t, i = this.Model.HidePlayerEntityHandle;
        e ? (t = (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)
            ?.Entity, !i && t && (this.Model.HidePlayerEntityHandle = e, t.DisableByKey(7),
                ControllerHolder_1.ControllerHolder.PlotController.HideSummonedEntity()), ModelManager_1
            .ModelManager.SequenceModel.PlotBindingVehicle?.Entity && ControllerHolder_1.ControllerHolder
            .CreatureController.SetEntityEnable(ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle
                ?.Entity, !1, "Plot hide vehicle", !1)) : (i && ((e = i.Entity) && e.EnableByKey(7), this
                .Model.HidePlayerEntityHandle = void 0), ModelManager_1.ModelManager.SequenceModel
            .PlotBindingVehicle?.Entity && (ControllerHolder_1.ControllerHolder.CreatureController
                .SetEntityEnable(ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity, !0,
                    "Plot enable vehicle", !1), ModelManager_1.ModelManager.SequenceModel
                .PlotBindingVehicle = void 0))
    }
    zto(t) {
        const i = new Map;
        var o = this.Model.SequenceData.绑定角色标签,
            s = o.Num();
        if (0 === s) t(void 0);
        else {
            var r = new Array;
            for (let e = 0; e < s; e++) {
                var n = new Array,
                    a = o.Get(e);
                if (!SequenceDefine_1.HERO_TAG.op_Equality(a) && (!a.toString()
                        .includes("Perform_NPC") && !SequenceDefine_1.MOTOR_TAG.op_Equality(a) && (n.length = 0,
                            ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithTag(a.toString(), n), Log_1
                            .Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "Sequence绑定找到实体", ["Tag", a
                                .toString()
                            ], ["num", n.length]), 0 !== n.length))) {
                    i.set(a, n);
                    for (const _ of n) {
                        var l = _.Entity.GetComponent(0);
                        r.push(l.GetCreatureDataId())
                    }
                }
            }
            0 === r.length ? t(void 0) : this.jto = WaitEntityTask_1.WaitEntityTask.Create(
                "ActorAssistant.WaitBindingEntities", r, e => {
                    e || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "有需要绑定的实体，但实体创建失败了"), this
                        .jto = void 0, t(i)
                })
        }
    }
    Zto(t) {
        if (t) {
            var i, o = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
            if (o) {
                let e = void 0;
                for (var [s, r] of t)
                    if (e = void 0, r && 0 !== r.length)
                        for (const n of r) n?.IsInit && n?.Valid && (i = n.Entity.GetComponent(1)
                            .ActorLocationProxy, i = Vector_1.Vector.DistSquared(i, o), void 0 === e || e >
                            i) && (this.Model.BindingEntityMap.set(s, n), e = i);
                this.Model.BindingEntityMap.forEach((e, t) => {
                    e = e.Entity.GetComponent(0)
                        ?.GetCreatureDataId();
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "实体被绑定入Sequence：", ["Tag", t
                        .toString()
                    ], ["PbDataId", e])
                })
            }
        }
    }
    eio() {
        for (var [e, t] of this.Model.BindingEntityMap) {
            var i, o;
            t.Valid && (i = new SequenceDefine_1.SequenceEntityInfo, this.Model.ControlEntityMap.set(t.Id, i), (
                    o = t.Entity.GetComponent(45))
                ?.Valid && o.StopAllSkills("ActorAssistant.ControlBindingEntity"), (o = t.Entity
                    .GetComponent(1))
                ?.Valid && (this.Model.IsControlEntity || o.SetCollisionEnable(!1, "Plot Sequence Binding"),
                    o.SetSequenceBinding(!0), (0, RegisterComponent_1.isComponentInstance)(o, 3)) && o.Actor
                .CharRenderingComponent?.SetDisableFightDither(!0), (o = t.Entity.GetComponent(75))
                ?.Valid && (i.CacheMovementSync = o.GetEnableMovementSync(), o.SetEnableMovementSync(!1,
                    "ActorAssistant")), e.op_Equality(SequenceDefine_1.BOSS_TAG) && (o = t.Entity
                    .GetComponent(191))
                ?.Valid && (o.MainAnimInstance.Montage_Stop(0), o.StartForceDisableAnimOptimization(0, !1)),
                (e = t.Entity.GetComponent(50))
                ?.Valid && (e.StopMove(!0), i.MoveCompDisableHandle = e.Disable("Plot Sequence Binding")), (
                    o = t.Entity.GetComponent(127))
                ?.Valid && (i.UeMoveCompDisableHandle = o.Disable("Plot Sequence Binding")), this.Model
                .IsControlEntity && (e = t.Entity.GetComponent(49))
                ?.Valid && (e.DisableHumanIk = !0, i.CacheDisableHumanIk = !0), (o = t.Entity.GetComponent(
                    188))
                ?.Valid && o.AddBuff(CharacterBuffIds_1.buffId.StoryInvincibleCommon, {
                    InstigatorId: o.CreatureDataId,
                    Reason: "ActorAssistant.ControlBindingEntity"
                }), t.Entity.GetComponent(52)
                ?.DisableAi("Plot Sequence Binding"))
        }
    }
    rio() {
        if (this.Haa = !1, this.Model.BindingEntityMap && 0 !== this.Model.BindingEntityMap.size) {
            for (var [e, t] of this.Model.BindingEntityMap) {
                var i, o, s, r, n = this.Model.ControlEntityMap.get(t.Id);
                t?.Valid && ((s = t.Entity.GetComponent(1))
                    ?.Valid && (this.Model.IsControlEntity || s.SetCollisionEnable(!0,
                        "Plot Sequence Binding"), s.SetSequenceBinding(!1), (0, RegisterComponent_1
                        .isComponentInstance)(s, 3)) && (s.ClearInput(), s.Actor.CharRenderingComponent
                        ?.SetDisableFightDither(!1), s.Actor.Mesh.SetBoundsScale(1), i = s.Actor
                        .GetComponentByClass(UE.SkeletalMeshComponent.StaticClass())) && (i = i
                        .GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && i
                    .StopSlotAnimation(BindingActorAnimBlendOutTime, SequenceDefine_1.ABP_Seq_Slot_Name), e
                    .op_Equality(SequenceDefine_1.BOSS_TAG) && (i = t.Entity.GetComponent(191))
                    ?.Valid && (i.CancelForceDisableAnimOptimization(0), i.ConsumeRootMotion()), n
                    .CacheDisableHumanIk && (o = t.Entity.GetComponent(49))
                    ?.Valid && (o.DisableHumanIk = !1), e !== SequenceDefine_1.HERO_TAG && (o = t.Entity
                        .GetComponent(75))
                    ?.Valid && n.CacheMovementSync && (o.SetEnableMovementSync(!0, "ActorAssistant"), o
                        .CollectSampleAndSend(!0)), WorldFunctionLibrary_1.default.GetEntityTypeByEntity(t
                        .Entity.Id) === Protocol_1.Aki.Protocol.kks.Proto_Npc && (e = Protocol_1.Aki
                        .Protocol.ecs.create(), (r = Protocol_1.Aki.Protocol.Zks.create())
                        .F4n = MathUtils_1.MathUtils.NumberToLong(s.CreatureData.GetCreatureDataId()), r
                        .P5n = s.ActorLocationProxy, r.g8n = s.ActorRotationProxy, e.iVn = [r], Net_1.Net
                        .Send(27928, e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("AI", 42, "向服务器同步NPC位置", [
                        "实体ID", r.F4n
                    ], ["X", r.P5n.X], ["Y", r.P5n.Y], ["Z", r.P5n.Z]), (s = t.Entity.GetComponent(50))
                    ?.Valid && -1 !== n.MoveCompDisableHandle && (s.StopMove(!1), s.Enable(n
                        .MoveCompDisableHandle,
                        "[ActorAssistant.ReleaseBindingEntity] moveComp.Valid=true")), (e = t.Entity
                        .GetComponent(127))
                    ?.Valid && -1 !== n.UeMoveCompDisableHandle && e.Enable(n.UeMoveCompDisableHandle,
                        "[ActorAssistant.ReleaseBindingEntity] ueMoveComp.Valid=true"), (r = t.Entity
                        .GetComponent(188))
                    ?.Valid && r.RemoveBuff(CharacterBuffIds_1.buffId.StoryInvincibleCommon, -1,
                        "ActorAssistant.ReleaseBindingEntity"), t.Entity.GetComponent(52)
                    ?.EnableAi("Plot Sequence Binding"))
            }
            this.Model.BindingEntityMap.clear()
        }
    }
    JUg(i) {
        !this.Model.DoNotHandlePlayerForControlEntityMode && this.Model.SequenceData.NeedSwitchMainCharacter ? (
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情加载等待-Seq主角BP-开始"), this.Kto =
            ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(this.Model
                .GetPlayerBpClass(), UE.Class, e => {
                    this.Kto = ResourceSystem_1.ResourceSystem.InvalidId, e ? (this.Model.SeqMainCharacter =
                        UE.KuroActorManager.D_SpawnActor(Info_1.Info.World, e, new UE.TransformDouble(
                            ModelManager_1.ModelManager.SequenceModel.HidePos), 1, void 0), Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情加载等待-Seq主角BP-Spawn完成"), 0 < (e =
                            this.Model.SequenceData.葫芦状态) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                "Plot", 38, "葫芦状态", ["HuluState", e]), this.Model.SeqMainCharacter
                            .ChangeHuluState(e)), this.Model.BindingActorMap.set(SequenceDefine_1
                            .HERO_TAG, this.Model.SeqMainCharacter), e = this.Model.SeqMainCharacter
                        .MeshRef.ToAssetPathName(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot",
                            17, "剧情加载等待-主角Mesh-开始"), this.Qto = ModelManager_1.ModelManager
                        .PreloadModelNew.PlotAssetManager.GetAsset(e, UE.SkeletalMesh, e => {
                            this.Qto = ResourceSystem_1.ResourceSystem.InvalidId, e ? (this.Model
                                    .MainSeqCharacterMesh = e, Log_1.Log.CheckDebug() && Log_1.Log
                                    .Debug("Plot", 17, "剧情加载等待-主角Mesh-完成")) : Log_1.Log
                            .CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-主角Mesh-失败");
                            var t, e = this.Model.SeqMainCharacter.GetComponentByClass(UE
                                .SkeletalMeshComponent.StaticClass());
                            e ? (e.SetSkeletalMesh(this.Model.MainSeqCharacterMesh), 0 !== this
                                    .Model.GetType() && 2 !== this.Model.GetType() || (t = e
                                        .D_GetRelativeTransform(), this.Model.SeqMainCharacter
                                        .D_K2_AddActorWorldTransform(t, !1, void 0, !1), e
                                        .D_K2_SetRelativeLocationAndRotation(Vector_1.Vector
                                            .ZeroVectorDouble, Rotator_1.Rotator.ZeroRotator, !1,
                                            void 0, !1))) : ControllerHolder_1.ControllerHolder
                                .FlowController.LogError("网格体类型错误"), Log_1.Log.CheckDebug() && Log_1
                                .Log.Debug("Plot", 26, "剧情加载等待-Seq主角BP-完成"), i(!0)
                        })) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                        "剧情加载等待-Seq主角BP-失败"), i(!1))
                })) : i(!0)
    }
    sio() {
        if (this.CurLoadMouthIndex >= this.PreLoadMouthAssetName.length) Log_1.Log.CheckInfo() && Log_1.Log
            .Info("Plot", 26, "预加载口型资源完成"), this.Yto.SetResult(!0);
        else {
            const t = this.PreLoadMouthAssetName[this.CurLoadMouthIndex];
            if (this.CurLoadMouthIndex++, StringUtils_1.StringUtils.IsEmpty(t)) Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("Plot", 38, "预加载口型资源跳过，textKey 为空"), this.sio();
            else {
                var e = PlotAudioById_1.configPlotAudioById.GetConfig(t);
                if (e) {
                    const i = PlotAudioModel_1.PlotAudioModel.GetAudioMouthAnimName(e);
                    e.GenLipSync ? ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(i, UE
                        .AnimSequence, e => {
                            e ? (this.PreLoadMouthAssetMap.set(t, e), Log_1.Log.CheckDebug() && Log_1.Log
                                    .Debug("Plot", 38, "预加载口型资源", ["assetPath", i])) : Log_1.Log
                            .CheckWarn() && Log_1.Log.Warn("Plot", 38, "预加载口型资源错误：有语音没口型", ["textKey", t], [
                                    "assetPath", i
                                ]), this.sio()
                        }) : this.sio()
                } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "预加载口型资源跳过，没有语音配置", ["textKey",
                    t]), this.sio()
            }
        }
    }
    async BeginLoadMouthAssetPromise() {
        return this.Yto = new CustomPromise_1.CustomPromise, this.CurLoadMouthIndex = 0, this
            .PreLoadMouthAssetMap.clear(), void 0 === this.PreLoadMouthAssetName || 0 === this
            .PreLoadMouthAssetName.length ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "预加载口型资源为空"), !
                0) : (this.sio(), this.Yto.Promise)
    }
    TryApplyMouthAnim(e, t) {
        if (this.Model.TalkNpcList = this.Model.CurLevelSeqActor?.GetBindingByTag(SequenceDefine_1.TALK_NPC_TAG,
                !0), this.StopMouthAnim(), this.Xto = void 0, this.p1p.length = 0, 1 === this.Model.GetType())
            if (this.Xto = this.PreLoadMouthAssetMap.get(e), this.Xto)
                if (this.FindApplyMouthAnim(t), 0 === this.p1p.length) Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "Plot", 38, "MouthAnim 没有找到口型ABP", ["ID", t]);
                else
                    for (const i of this.p1p) i.PlaySlotAnimationAsDynamicMontage(this.Xto, SequenceDefine_1
                            .ABP_Mouth_Slot_Name, 0, 0, 1, 1, -1, 0, !0), Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("Plot", 38, "MouthAnim 播放口型", ["Key", e], ["Asset", this.Xto.GetName()], ["ABP",
                            i.GetName()
                        ]);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "MouthAnim 没有口型资源", ["TextKey", e])
    }
    FindApplyMouthAnim(t) {
        for (var [, e] of this.Model.BindingActorMap) e?.IsValid() && (t.includes(e.TalkID) || t.includes(e
                .TalkID_SP)) && 0 !== this.Model.CurLevelSeqActor.SequencePlayer.GetObjectBindings(e)
            .Num() && (e = e.SkeletalMeshComponent0?.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1
                .ABP_Base_Name)) && e.IsValid() && !this.p1p.includes(e) && this.p1p.push(e);
        if (void 0 !== this.Model.TalkNpcList) {
            var i = this.Model.TalkNpcList.Num();
            for (let e = 0; e < i; e++) {
                var o = this.Model.TalkNpcList.Get(e),
                    s = o,
                    s = (s?.IsValid() && (t.includes(s.TalkID) || t.includes(s.TalkID_SP)) && (s = s
                        .SkeletalMeshComponent0?.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1
                            .ABP_Base_Name)) && s.IsValid() && !this.p1p.includes(s) && this.p1p.push(s), o),
                    s = (s?.IsValid() && (t.includes(s.TalkID) || t.includes(s.TalkID_SP)) && (s = s.Skel_Main
                        ?.GetAnimInstance()) && s.IsValid() && !this.p1p.includes(s) && this.p1p.push(s), o),
                    s = (s?.IsValid() && (t.includes(s.TalkID) || t.includes(s.TalkID_SP)) && (s = s
                            .SkeletalMesh?.GetAnimInstance()) && s.IsValid() && !this.p1p.includes(s) && this
                        .p1p.push(s), o);
                s?.IsValid() && (t.includes(s.TalkID) || t.includes(s.TalkID_SP)) && (o = s.SkeletalMesh
                    ?.GetAnimInstance()) && o.IsValid() && !this.p1p.includes(o) && this.p1p.push(o)
            }
        }
    }
    StopMouthAnim() {
        for (const e of this.p1p) e.StopSlotAnimation(0, SequenceDefine_1.ABP_Mouth_Slot_Name);
        this.p1p.length = 0
    }
    CheckHideBattleCharacter() {
        this.Model.DoNotHandlePlayerForControlEntityMode || (this.Model.SequenceData.HidePlayer || this.Model
            .SequenceData.NeedSwitchMainCharacter) && this.jaa(!0);
        for (const e of ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet) ControllerHolder_1
            .ControllerHolder.CreatureController.SetEntityEnable(e, !1, "隐藏NPC", !1)
    }
    PlayerHide() {
        this.Model.BindingActorMap.get(SequenceDefine_1.HERO_TAG) && (this.Model.BindingActorMap.get(
                SequenceDefine_1.HERO_TAG)
            .D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), Log_1
            .Log.CheckInfo()) && Log_1.Log.Info("Plot", 45, "过场seq内不存在男女主，开始尝试隐藏")
    }
    StartTransformBlend(t) {
        var i = 1e3 * (this.Model.SequenceData.StartTransformBlendTime ?? 0),
            o = this.Model.GetCurrentSequence();
        if (o) {
            var s = Transform_1.Transform.Create(),
                r = (0, puerts_1.$ref)(s.ToUeTransformOld());
            if (!UE.KuroSequenceRuntimeFunctionLibrary.GetFrameTransformByTag(o, SequenceDefine_1.HERO_TAG, UE
                    .KuroSequenceRuntimeFunctionLibrary.GetPlaybackStart(o), r) || i <= 0) Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Plot", 74, "[StartTransformBlend] blendTime<=0或未读到第一帧，跳过混合", [
                "blendTime", i
            ]), t();
            else {
                s.FromUeTransform((0, puerts_1.$unref)(r));
                let e = s;
                this.Model.RelativeTransform && (o = Transform_1.Transform.Create(), s.ComposeTransforms(this
                    .Model.RelativeTransform, o), e = o);
                r = Global_1.Global.BaseCharacter?.D_GetTransform();
                r ? (this.oh0 = Vector_1.Vector.Create(r.GetLocation()), this.nh0 = Rotator_1.Rotator.Create(r
                        .GetRotation()
                        .Rotator()), this.sh0 = Vector_1.Vector.Create(e.GetLocation()), this.ah0 =
                    Rotator_1.Rotator.Create(e.GetRotation()
                        .Rotator()), this.Model.IsStartTransformBlending = !0, this.Model
                    .StartTransformBlendElapsed = 0, this.Model.StartTransformBlendDuration = i, this.Model
                    .StartTransformBlendCallback = t, this.hh0 = TickSystem_1.TickSystem.Add(e => {
                        this.TickStartTransformBlend(e)
                    }, "StartTransformBlend", 4, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 74,
                        "[StartTransformBlend] 开始起始位置混合", ["blendTime", i])) : (Log_1.Log.CheckWarn() &&
                    Log_1.Log.Warn("Plot", 38, "[StartTransformBlend] BaseCharacter为空，跳过混合"), t())
            }
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 74, "[StartTransformBlend] 找不到当前Sequence，跳过混合"),
            t()
    }
    TickStartTransformBlend(e) {
        this.Model.StartTransformBlendElapsed += e;
        var e = Math.min(this.Model.StartTransformBlendElapsed / this.Model.StartTransformBlendDuration, 1),
            t = this.oh0,
            i = this.sh0,
            o = this.nh0,
            s = this.ah0,
            r = t.X + (i.X - t.X) * e,
            n = t.Y + (i.Y - t.Y) * e,
            i = t.Z + (i.Z - t.Z) * e,
            t = o.Pitch + (s.Pitch - o.Pitch) * e,
            a = o.Yaw + (s.Yaw - o.Yaw) * e,
            s = o.Roll + (s.Roll - o.Roll) * e,
            o = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        o?.Valid && (o.SetActorLocation(new UE.VectorDouble(r, n, i), "[StartTransformBlend]", !0), o
            .SetActorRotation(new UE.Rotator(t, a, s), "[StartTransformBlend]")), 1 <= e && (this.lh0(),
            this.Model.IsStartTransformBlending = !1, r = this.Model.StartTransformBlendCallback, this.Model
            .StartTransformBlendCallback = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 74,
                "[StartTransformBlend] 混合完成，开始播放"), this.Model.TwiceAnimFlag = !0, r?.(), this.Model
            .TwiceAnimFlag = !1)
    }
    lh0() {
        this.hh0 && (TickSystem_1.TickSystem.Remove(this.hh0.Id), this.hh0 = void 0)
    }
}
exports.ActorAssistant = ActorAssistant;
//# sourceMappingURL=ActorAssistant.js.map
