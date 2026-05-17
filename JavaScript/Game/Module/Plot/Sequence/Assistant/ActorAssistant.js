"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActorAssistant = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    PlotAudioById_1 = require("../../../../../Core/Define/ConfigQuery/PlotAudioById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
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
    SequenceDefine_1 = require("../SequenceDefine"),
    SeqBaseAssistant_1 = require("./SeqBaseAssistant"),
    BindingActorAnimBlendOutTime = .2;
class ActorAssistant extends SeqBaseAssistant_1.SeqBaseAssistant {
    constructor() {
        super(...arguments), this.jto = void 0, this.Wto = void 0, this.Kto = ResourceSystem_1.ResourceSystem.InvalidId, this.Qto = ResourceSystem_1.ResourceSystem.InvalidId, this.Xto = void 0, this.mlp = new Array, this.PreLoadMouthAssetName = new Array, this.CurLoadMouthIndex = 0, this.PreLoadMouthAssetMap = new Map, this.Yto = void 0, this.Haa = !1, this.PreLoadNpcMap = new Map, this.NpcEntityMap = new Map
    }
    Load(t) {
        this.Jto(), this.sjc(), this.zto(e => {
            this.Zto(e), this.JUg(t)
        })
    }
    PreAllPlay(t) {
        var e;
        if ((!this.Model.SequenceData.SaveFinalTransform || (e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Valid && e.Entity?.GetComponent(245)?.IsOnVehicle && "Motorcycle" === e.Entity?.GetComponent(245)?.VehicleType || Global_1.Global.BaseCharacter.KuroSetMovementMode({
                Mode: Global_1.Global.BaseCharacter.CharacterMovement.DefaultLandMovementMode,
                Context: "[Plot Sequence: ActorAssistant.PreAllPlay]"
            }), this.PreLoadNpcMap && 0 < this.PreLoadNpcMap.size) && this.Model.BlendInCharacters)
            for (const s of this.PreLoadNpcMap.keys()) {
                var o = this.PreLoadNpcMap.get(s);
                if (o) {
                    let e = void 0;
                    if (this.Model.BlendInCharacters) {
                        for (const r of this.Model.BlendInCharacters)
                            if (r?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass())) {
                                var i = r;
                                if (i && i.SkeletalMeshComponent0?.SkeletalMesh === o.Mesh?.SkeletalMesh) {
                                    e = i;
                                    break
                                }
                            } o && e && (e.SkeletalMeshComponent0?.SkeletalMesh === o.Mesh?.SkeletalMesh ? (e.BeginSwitchPose(o, e, this.Model.SequenceData.AnimationBlendInTime, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]BeginSwitchPose 开始", ["Actor", e.GetName()]), TimerSystem_1.TimerSystem.Next(() => {
                            e.EndSwitchPose(e, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]EndSwitchPose 结束", ["Actor", e.GetName()])
                        }), this.NpcEntityMap.has(s) && ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet.add(this.NpcEntityMap.get(s))) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]SkeletalMesh不相等", ["Actor", e.GetName()]))
                    }
                }
            }
        if (this.Model.PoseSwitched) t(!0);
        else {
            let e = this.Model.BlendInCharacter;
            if (e = void 0 === e ? this.Model.SeqMainCharacter : e) {
                const n = e;
                n.SkeletalMeshComponent0.SkeletalMesh === Global_1.Global.BaseCharacter.Mesh.SkeletalMesh ? (n.BeginSwitchPose(Global_1.Global.BaseCharacter, n, this.Model.SequenceData.AnimationBlendInTime, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "BeginSwitchPose 开始", ["Actor", Global_1.Global.BaseCharacter?.GetName()]), this.Model.PoseSwitched = !0, TimerSystem_1.TimerSystem.Next(() => {
                    n.EndSwitchPose(n, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "EndSwitchPose 结束", ["Actor", n]), t(!0)
                })) : t(!0)
            } else t(!0)
        }
    }
    PreEachPlay() {
        this.Haa || (this.eio(), this.Haa = !0);
        const i = UE.NewArray(UE.Actor);
        this.Model.BindingActorMap.forEach((e, t) => {
            e.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), i.Empty(), i.Add(e), t.op_Equality(SequenceDefine_1.HERO_TAG) ? ((o = UE.NewArray(UE.BuiltinName)).Add(SequenceDefine_1.HERO_TAG), o.Add(1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? SequenceDefine_1.MALE_TAG : SequenceDefine_1.FEMALE_TAG), o = UE.KuroSequenceRuntimeFunctionLibrary.FindMatchAllTagsBinding(o, this.Model.GetCurrentSequence()), UE.KuroSequenceRuntimeFunctionLibrary.SetBindings(this.Model.CurLevelSeqActor, o, i)) : this.Model.CurLevelSeqActor.SetBindingByTag(t, i, !1, !0);
            var o = e.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
            o && (t = o.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && t.Montage_MuteAllMontage()
        }), this.Model.BindingEntityMap.forEach((e, t) => {
            i.Empty();
            e = e.Entity?.GetComponent(1)?.Owner;
            e && (i.Add(e), this.Model.CurLevelSeqActor.SetBindingByTag(t, i, !1, !0))
        });
        var e = 1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? SequenceDefine_1.FEMALE_TAG : SequenceDefine_1.MALE_TAG,
            t = this.Model.CurLevelSeqActor.GetBindingByTag(e, !0);
        for (let e = 0; e < t.Num(); e++) {
            var o = t.Get(e);
            if (o) {
                var s = this.Model.CurLevelSeqActor.SequencePlayer?.GetObjectBindings(o);
                if (s)
                    for (let e = 0; e < s?.Num(); e++) {
                        var r = s.Get(e);
                        r && this.Model.CurLevelSeqActor.RemoveBinding(r, o)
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
        if (this.Promise = new CustomPromise_1.CustomPromise, ModelManager_1.ModelManager.PlotModel.InSeamlessFormation && await PlotController_1.PlotController.CheckFormation(), this.TeleportToFinal(), this.rio(), this.Model.BindingEntityMap.clear(), this.PreLoadMouthAssetMap.clear(), this.Model.IsSeamless) return !0;
        let t = !1;
        for (const n of ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet) ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(n, !0, "显示NPC", !1);
        if (this.PreLoadNpcMap && 0 < this.PreLoadNpcMap.size && this.Model.BlendOutCharacters)
            for (const l of this.PreLoadNpcMap.keys()) {
                var o = this.PreLoadNpcMap.get(l);
                if (o) {
                    let e = void 0;
                    if (this.Model.BlendOutCharacters) {
                        for (const a of this.Model.BlendOutCharacters)
                            if (a?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass())) {
                                var i = a;
                                if (i && i.SkeletalMeshComponent0?.SkeletalMesh === o.Mesh?.SkeletalMesh) {
                                    e = i;
                                    break
                                }
                            } o && e && (e.SkeletalMeshComponent0?.SkeletalMesh === o.Mesh?.SkeletalMesh ? (t = !0, e.BeginSwitchPose(e, o, this.Model.SequenceData.AnimationBlendOutTime, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]BeginSwitchPose 开始", ["Actor", o.GetName()])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]SkeletalMesh不相等", ["Actor", o.GetName()]))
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
        if (s.SkeletalMeshComponent0.SkeletalMesh !== Global_1.Global.BaseCharacter.Mesh.SkeletalMesh) {
            if (t) {
                this.Model.BeginSwitchFrame = 2;
                const r = await this.Promise.Promise;
                return r
            }
            return ControllerHolder_1.ControllerHolder.PlotBlendController.TryExecuteBlend(ModelManager_1.ModelManager.SequenceModel?.Config?.Path), this.nio(), !(this.Promise = void 0)
        }
        t = !0, s.BeginSwitchPose(s, Global_1.Global.BaseCharacter, this.Model.SequenceData.AnimationBlendOutTime, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "BeginSwitchPose 开始", ["Actor", Global_1.Global.BaseCharacter?.GetName()]), t && (this.Model.BeginSwitchFrame = 2);
        const r = await this.Promise.Promise;
        return r
    }
    EndSwitchPose() {
        let e = this.Model.BlendOutCharacter;
        (e = void 0 === e ? this.Model.SeqMainCharacter : e)?.EndSwitchPose(Global_1.Global.BaseCharacter, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "EndSwitchPose结束", ["Actor", Global_1.Global.BaseCharacter?.GetName()]);
        for (const i of this.PreLoadNpcMap.keys()) {
            var t = this.PreLoadNpcMap.get(i);
            if (t) {
                let e = void 0;
                if (this.Model.BlendOutCharacters) {
                    for (const s of this.Model.BlendOutCharacters)
                        if (s?.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass())) {
                            var o = s;
                            if (o && o.SkeletalMeshComponent0?.SkeletalMesh === t.Mesh?.SkeletalMesh) {
                                e = o;
                                break
                            }
                        } t && e && (e.SkeletalMeshComponent0?.SkeletalMesh === t.Mesh?.SkeletalMesh ? (e.EndSwitchPose(t, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]EndSwitchPose 结束", ["Actor", t.GetName()])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "[NPC Blend]SkeletalMesh不相等", ["Actor", t.GetName()]))
                }
            }
        }
        this.PreLoadNpcMap.clear(), this.nio(), this.Promise && (this.Promise.SetResult(!0), this.Promise = void 0)
    }
    TeleportToFinal() {
        var e, t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        t?.Valid && this.Model.SequenceData.SaveFinalTransform && ((e = this.Model.GetLastTransform()) ? this.F8f(t, e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "SequenceData内缺失FinalPos，联系演出进行后处理"))
    }
    F8f(e, t) {
        var o = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
        if (o?.Valid && o.Entity?.GetComponent(245)?.IsOnVehicle && "Motorcycle" === o.Entity?.GetComponent(245)?.VehicleType) {
            var i, s, o = Vector_1.Vector.Create();
            let e = void 0;
            for ([i, s] of this.Model.BindingActorMap)
                if (i.op_Equality(SequenceDefine_1.MOTOR_TAG)) {
                    e = s;
                    break
                } e?.IsValid() && e.IsA(UE.BP_BaseVehicle_Seq_V2_C.StaticClass()) && (r = e, t.GetRotation().GetForwardVector(o), o.MultiplyEqual(r.velocity));
            var r = new UE.VectorDouble(t.GetLocation().X, t.GetLocation().Y, t.GetLocation().Z);
            ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle({
                ClientReason: "Sequence最终位置同步",
                TargetPosition: r,
                TargetRotation: t.GetRotation().Rotator(),
                TeleportMode: 1,
                NeedWaitStreaming: !this.Model.SequenceData.SaveFinalTransform,
                TargetSpeed: o
            })
        } else !e.FixBornLocation("Sequence最终位置同步", !0, t.GetLocation(), !1) && this.Model.SequenceData.bIsForceFinalTrans && e.SetActorLocation(t.GetLocation().ToUeVector(), "Sequence最终位置同步", !1), e.SetActorRotation(t.GetRotation().Rotator().ToUeRotator(), "Sequence最终位置同步");
        e.ClearInput(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "SaveFinalPos", ["transform", t]), ControllerHolder_1.ControllerHolder.FlowController.RequestPosition(t.GetLocation(), t.GetRotation().Rotator());
        for (const _ of this.Model.NpcGroupPerform) {
            var n, l, a = ModelManager_1.ModelManager.SequenceModel.NpcRelationMap.get(_);
            a ? 1 === a.RelationType && (a = a, n = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(a.Leader?.Entity), l = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(a.Follower?.Entity), n && l ? HoldingHandsController_1.HoldingHandsController.RequestHoldHands(a.Key, n, l, a.LeaderHandType, !1, !1, "Sequence结束") : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45, "牵手者获取失败", ["leaderHandle", n], ["followerHandle", l])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Relation获取失败")
        }
    }
    End() {
        this.jto && this.jto.Cancel(), this.Kto !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Kto), this.Kto = ResourceSystem_1.ResourceSystem.InvalidId), this.Qto !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Qto), this.Qto = ResourceSystem_1.ResourceSystem.InvalidId), this.Wto && (this.Wto.Remove(), this.Wto = void 0), this.Promise && this.Promise.SetResult(!1), ControllerHolder_1.ControllerHolder.PlotBlendController.HasUnexecutedBlendInfo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "ActorAssistant.End: 执行未执行的Blend信息"), ControllerHolder_1.ControllerHolder.PlotBlendController.TryExecuteBlend(ModelManager_1.ModelManager.SequenceModel?.Config?.Path)), this.mlp.length = 0, this.rio(), this.jaa(!1), this.nio(), ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet.clear(), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = void 0, this.Model.IsSeamless || (this.Model.PoseSwitched = !1)
    }
    sjc() {
        this.PreLoadNpcMap.clear(), ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet.clear(), this.NpcEntityMap.clear(), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = void 0;
        var t = this.Model.SequenceData.绑定角色标签,
            o = t.Num();
        if (0 !== o)
            for (let e = 0; e < o; e++) {
                var i, s, r = t.Get(e);
                if (r.toString().includes("Perform_NPC")) {
                    var n = new Array;
                    if (ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithTag(r.toString(), n), 1 !== n.length) {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]tag获取的Entity数量并非唯一", ["Tag", r.toString()], ["num", n.length]);
                        continue
                    }
                    var l = n[0],
                        a = l.Entity?.GetComponent(0);
                    if (!a) {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]不存在的Entity", ["Tag", r.toString()], ["num", n.length]);
                        continue
                    }
                    var l = l.Entity?.EntityData?.GetActor();
                    if (!l?.IsValid()) {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]不存在的Entity actor", ["Tag", r.toString()], ["num", n.length]);
                        continue
                    }
                    if (!l.IsA(UE.BP_BaseNPC_C.StaticClass())) {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[NPC Blend]非BP_BaseNPC_C", ["Tag", r.toString()], ["num", n.length]);
                        continue
                    }
                    var n = l,
                        l = (this.PreLoadNpcMap.set(a.GetPbDataId(), n), a.GetCreatureDataId()),
                        n = ModelManager_1.ModelManager.CreatureModel.GetEntityId(l),
                        l = EntitySystem_1.EntitySystem.Get(n);
                    if (!l) continue;
                    this.NpcEntityMap.set(a.GetPbDataId(), l)
                }
                SequenceDefine_1.MOTOR_TAG.op_Equality(r) && (n = new Array, ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithTag(r.toString(), n), 0 === n.length && (l = (a = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Valid ? a.Entity?.GetComponent(245) : void 0)?.IsOnVehicle && "Motorcycle" === l.VehicleType && l.VehicleEntity && (i = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(l.VehicleEntity)) && (n.push(i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 7, "[Motor Blend]使用当前摩托车Entity", ["Tag", r.toString()]), 1 !== n.length ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[Motor Blend]tag获取的Entity数量并非唯一", ["Tag", r.toString()], ["num", n.length]) : (i = n[0]).Entity?.GetComponent(0) ? (s = i.Entity?.EntityData?.GetActor())?.IsValid() ? s.IsA(UE.TsBaseVehicle_C.StaticClass()) ? ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = i : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[Motor Blend]非BP_BaseVehicle_C", ["Tag", r.toString()], ["num", n.length]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[Motor Blend]不存在的Entity actor", ["Tag", r.toString()], ["num", n.length]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 45, "[Motor Blend]不存在的Entity", ["Tag", r.toString()], ["num", n.length]))
            }
    }
    Jto() {
        this.Model.BlendInCharacter = void 0, this.Model.BlendOutCharacter = void 0;
        var t = this.Model.SequenceData.GeneratedData?.BindingBP;
        if (t) {
            var o = this.Model.SequenceData.GeneratedData?.BlendInTag,
                i = this.Model.SequenceData.GeneratedData?.BlendInTags,
                s = this.Model.SequenceData.GeneratedData?.BlendOutTag,
                r = this.Model.SequenceData.GeneratedData?.BlendOutTags,
                n = this.Model.SequenceData.葫芦状态,
                l = t.Num();
            for (let e = 0; e < l; e++) {
                var a = t.Get(e),
                    _ = UE.KuroActorManager.D_SpawnActor(Info_1.Info.World, a, MathUtils_1.MathUtils.DefaultTransformDouble, 1, void 0);
                if (ObjectUtils_1.ObjectUtils.IsValid(_)) {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "生成Seq绑定蓝图的Actor", ["Class", _.GetName()]);
                    var h = _;
                    if (h instanceof UE.BP_BaseRole_Seq_V2_C || h instanceof UE.BP_BaseVehicle_Seq_V2_C) {
                        if (this.Model.BindingActorMap.set(h.BindingTag, _), _.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), 0 < n && h instanceof UE.BP_BaseRole_Seq_V2_C && h.ChangeHuluState(n), o && o.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(o) && (this.Model.BlendInCharacter = h), i)
                            for (let e = 0; e < i.Num(); e++) {
                                var d = i.Get(e);
                                if (d && d.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(d)) {
                                    this.Model.BlendInCharacters?.push(h);
                                    break
                                }
                            }
                        if (s && s.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(s) && (this.Model.BlendOutCharacter = h), s)
                            for (let e = 0; e < r.Num(); e++) {
                                var g = r.Get(e);
                                if (g && g.op_Equality(h.BindingTag) && !FNameUtil_1.FNameUtil.IsNothing(g)) {
                                    this.Model.BlendOutCharacters?.push(h);
                                    break
                                }
                            }
                    }
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "Seq绑定蓝图生成Actor失败", ["Class", a.GetName()])
            }
        }
    }
    nio() {
        this.Model.BindingActorMap && 0 !== this.Model.BindingActorMap.size && (this.Model.BindingActorMap.forEach(e => {
            e.D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), e instanceof UE.BP_BaseRole_Seq_V2_C && e.CleanHuluState(), UE.KuroActorManager.DestroyActor(e)
        }), this.Model.BindingActorMap.clear(), this.Model.SeqMainCharacter = void 0, this.Model.MainSeqCharacterMesh = void 0, this.Model.BlendInCharacter = void 0, this.Model.BlendOutCharacter = void 0, this.Model.BlendInCharacters = void 0, this.Model.BlendOutCharacters = void 0)
    }
    jaa(e) {
        var t, o = this.Model.HidePlayerEntityHandle;
        e ? (t = (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Entity, !o && t && (this.Model.HidePlayerEntityHandle = e, t.DisableByKey(7), ControllerHolder_1.ControllerHolder.PlotController.HideSummonedEntity()), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity, !1, "Plot hide vehicle", !1)) : (o && ((e = o.Entity) && e.EnableByKey(7), this.Model.HidePlayerEntityHandle = void 0), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity && (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle?.Entity, !0, "Plot enable vehicle", !1), ModelManager_1.ModelManager.SequenceModel.PlotBindingVehicle = void 0))
    }
    zto(t) {
        const o = new Map;
        var i = this.Model.SequenceData.绑定角色标签,
            s = i.Num();
        if (0 === s) t(void 0);
        else {
            var r = new Array;
            for (let e = 0; e < s; e++) {
                var n = new Array,
                    l = i.Get(e);
                if (!SequenceDefine_1.HERO_TAG.op_Equality(l) && (!l.toString().includes("Perform_NPC") && !SequenceDefine_1.MOTOR_TAG.op_Equality(l) && (n.length = 0, ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithTag(l.toString(), n), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "Sequence绑定找到实体", ["Tag", l.toString()], ["num", n.length]), 0 !== n.length))) {
                    o.set(l, n);
                    for (const _ of n) {
                        var a = _.Entity.GetComponent(0);
                        r.push(a.GetCreatureDataId())
                    }
                }
            }
            0 === r.length ? t(void 0) : this.jto = WaitEntityTask_1.WaitEntityTask.Create("ActorAssistant.WaitBindingEntities", r, e => {
                e || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "有需要绑定的实体，但实体创建失败了"), this.jto = void 0, t(o)
            })
        }
    }
    Zto(t) {
        if (t) {
            var o, i = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
            if (i) {
                let e = void 0;
                for (var [s, r] of t)
                    if (e = void 0, r && 0 !== r.length)
                        for (const n of r) n?.IsInit && n?.Valid && (o = n.Entity.GetComponent(1).ActorLocationProxy, o = Vector_1.Vector.DistSquared(o, i), void 0 === e || e > o) && (this.Model.BindingEntityMap.set(s, n), e = o);
                this.Model.BindingEntityMap.forEach((e, t) => {
                    e = e.Entity.GetComponent(0)?.GetCreatureDataId();
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "实体被绑定入Sequence：", ["Tag", t.toString()], ["PbDataId", e])
                })
            }
        }
    }
    eio() {
        for (var [e, t] of this.Model.BindingEntityMap) {
            var o, i;
            t.Valid && (o = new SequenceDefine_1.SequenceEntityInfo, this.Model.ControlEntityMap.set(t.Id, o), (i = t.Entity.GetComponent(45))?.Valid && i.StopAllSkills("ActorAssistant.ControlBindingEntity"), (i = t.Entity.GetComponent(1))?.Valid && (i.SetCollisionEnable(!1, "Plot Sequence Binding"), i.SetSequenceBinding(!0), (0, RegisterComponent_1.isComponentInstance)(i, 3)) && i.Actor.CharRenderingComponent?.SetDisableFightDither(!0), (i = t.Entity.GetComponent(75))?.Valid && (o.CacheMovementSync = i.GetEnableMovementSync(), i.SetEnableMovementSync(!1, "ActorAssistant")), e.op_Equality(SequenceDefine_1.BOSS_TAG) && (i = t.Entity.GetComponent(190))?.Valid && (i.MainAnimInstance.Montage_Stop(0), i.StartForceDisableAnimOptimization(0, !1)), (e = t.Entity.GetComponent(50))?.Valid && (e.StopMove(!0), o.MoveCompDisableHandle = e.Disable("Plot Sequence Binding")), (i = t.Entity.GetComponent(126))?.Valid && (o.UeMoveCompDisableHandle = i.Disable("Plot Sequence Binding")), (e = t.Entity.GetComponent(187))?.Valid && e.AddBuff(CharacterBuffIds_1.buffId.StoryInvincibleCommon, {
                InstigatorId: e.CreatureDataId,
                Reason: "ActorAssistant.ControlBindingEntity"
            }), t.Entity.GetComponent(52)?.DisableAi("Plot Sequence Binding"))
        }
    }
    rio() {
        if (this.Haa = !1, this.Model.BindingEntityMap && 0 !== this.Model.BindingEntityMap.size) {
            for (var [e, t] of this.Model.BindingEntityMap) {
                var o, i, s, r = this.Model.ControlEntityMap.get(t.Id);
                t?.Valid && ((i = t.Entity.GetComponent(1))?.Valid && (i.SetCollisionEnable(!0, "Plot Sequence Binding"), i.SetSequenceBinding(!1), (0, RegisterComponent_1.isComponentInstance)(i, 3)) && (i.ClearInput(), i.Actor.CharRenderingComponent?.SetDisableFightDither(!1), i.Actor.Mesh.SetBoundsScale(1), o = i.Actor.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass())) && (o = o.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && o.StopSlotAnimation(BindingActorAnimBlendOutTime, SequenceDefine_1.ABP_Seq_Slot_Name), e.op_Equality(SequenceDefine_1.BOSS_TAG) && (o = t.Entity.GetComponent(190))?.Valid && (o.CancelForceDisableAnimOptimization(0), o.ConsumeRootMotion()), e !== SequenceDefine_1.HERO_TAG && (e = t.Entity.GetComponent(75))?.Valid && r.CacheMovementSync && (e.SetEnableMovementSync(!0, "ActorAssistant"), e.CollectSampleAndSend(!0)), WorldFunctionLibrary_1.default.GetEntityTypeByEntity(t.Entity.Id) === Protocol_1.Aki.Protocol.kks.Proto_Npc && (e = Protocol_1.Aki.Protocol.ecs.create(), (s = Protocol_1.Aki.Protocol.Zks.create()).F4n = MathUtils_1.MathUtils.NumberToLong(i.CreatureData.GetCreatureDataId()), s.P5n = i.ActorLocationProxy, s.g8n = i.ActorRotationProxy, e.iVn = [s], Net_1.Net.Send(27928, e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("AI", 42, "向服务器同步NPC位置", ["实体ID", s.F4n], ["X", s.P5n.X], ["Y", s.P5n.Y], ["Z", s.P5n.Z]), (i = t.Entity.GetComponent(50))?.Valid && (i.StopMove(!1), i.Enable(r.MoveCompDisableHandle, "[ActorAssistant.ReleaseBindingEntity] moveComp.Valid=true")), (e = t.Entity.GetComponent(126))?.Valid && e.Enable(r.UeMoveCompDisableHandle, "[ActorAssistant.ReleaseBindingEntity] ueMoveComp.Valid=true"), (s = t.Entity.GetComponent(187))?.Valid && s.RemoveBuff(CharacterBuffIds_1.buffId.StoryInvincibleCommon, -1, "ActorAssistant.ReleaseBindingEntity"), t.Entity.GetComponent(52)?.EnableAi("Plot Sequence Binding"))
            }
            this.Model.BindingEntityMap.clear()
        }
    }
    JUg(o) {
        this.Model.SequenceData.NeedSwitchMainCharacter ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情加载等待-Seq主角BP-开始"), this.Kto = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(this.Model.GetPlayerBpClass(), UE.Class, e => {
            this.Kto = ResourceSystem_1.ResourceSystem.InvalidId, e ? (this.Model.SeqMainCharacter = UE.KuroActorManager.D_SpawnActor(Info_1.Info.World, e, new UE.TransformDouble(ModelManager_1.ModelManager.SequenceModel.HidePos), 1, void 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情加载等待-Seq主角BP-Spawn完成"), 0 < (e = this.Model.SequenceData.葫芦状态) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "葫芦状态", ["HuluState", e]), this.Model.SeqMainCharacter.ChangeHuluState(e)), this.Model.BindingActorMap.set(SequenceDefine_1.HERO_TAG, this.Model.SeqMainCharacter), e = this.Model.SeqMainCharacter.MeshRef.ToAssetPathName(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-主角Mesh-开始"), this.Qto = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(e, UE.SkeletalMesh, e => {
                this.Qto = ResourceSystem_1.ResourceSystem.InvalidId, e ? (this.Model.MainSeqCharacterMesh = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-主角Mesh-完成")) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "剧情加载等待-主角Mesh-失败");
                var t, e = this.Model.SeqMainCharacter.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
                e ? (e.SetSkeletalMesh(this.Model.MainSeqCharacterMesh), 0 !== this.Model.GetType() && 2 !== this.Model.GetType() || (t = e.D_GetRelativeTransform(), this.Model.SeqMainCharacter.D_K2_AddActorWorldTransform(t, !1, void 0, !1), e.D_K2_SetRelativeLocationAndRotation(Vector_1.Vector.ZeroVectorDouble, Rotator_1.Rotator.ZeroRotator, !1, void 0, !1))) : ControllerHolder_1.ControllerHolder.FlowController.LogError("网格体类型错误"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情加载等待-Seq主角BP-完成"), o(!0)
            })) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情加载等待-Seq主角BP-失败"), o(!1))
        })) : o(!0)
    }
    sio() {
        if (this.CurLoadMouthIndex >= this.PreLoadMouthAssetName.length) Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "预加载口型资源完成"), this.Yto.SetResult(!0);
        else {
            const t = this.PreLoadMouthAssetName[this.CurLoadMouthIndex];
            if (this.CurLoadMouthIndex++, StringUtils_1.StringUtils.IsEmpty(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "预加载口型资源跳过，textKey 为空"), this.sio();
            else {
                var e = PlotAudioById_1.configPlotAudioById.GetConfig(t);
                if (e) {
                    const o = PlotAudioModel_1.PlotAudioModel.GetAudioMouthAnimName(e);
                    e.GenLipSync ? ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.GetAsset(o, UE.AnimSequence, e => {
                        e ? (this.PreLoadMouthAssetMap.set(t, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "预加载口型资源", ["assetPath", o])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "预加载口型资源错误：有语音没口型", ["textKey", t], ["assetPath", o]), this.sio()
                    }) : this.sio()
                } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "预加载口型资源跳过，没有语音配置", ["textKey", t]), this.sio()
            }
        }
    }
    async BeginLoadMouthAssetPromise() {
        return this.Yto = new CustomPromise_1.CustomPromise, this.CurLoadMouthIndex = 0, this.PreLoadMouthAssetMap.clear(), void 0 === this.PreLoadMouthAssetName || 0 === this.PreLoadMouthAssetName.length ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "预加载口型资源为空"), !0) : (this.sio(), this.Yto.Promise)
    }
    TryApplyMouthAnim(e, t) {
        if (this.Model.TalkNpcList = this.Model.CurLevelSeqActor?.GetBindingByTag(SequenceDefine_1.TALK_NPC_TAG, !0), this.StopMouthAnim(), this.Xto = void 0, this.mlp.length = 0, 1 === this.Model.GetType())
            if (this.Xto = this.PreLoadMouthAssetMap.get(e), this.Xto)
                if (this.FindApplyMouthAnim(t), 0 === this.mlp.length) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "MouthAnim 没有找到口型ABP", ["ID", t]);
                else
                    for (const o of this.mlp) o.PlaySlotAnimationAsDynamicMontage(this.Xto, SequenceDefine_1.ABP_Mouth_Slot_Name, 0, 0, 1, 1, -1, 0, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "MouthAnim 播放口型", ["Key", e], ["Asset", this.Xto.GetName()], ["ABP", o.GetName()]);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "MouthAnim 没有口型资源", ["TextKey", e])
    }
    FindApplyMouthAnim(t) {
        for (var [, e] of this.Model.BindingActorMap) e?.IsValid() && (t.includes(e.TalkID) || t.includes(e.TalkID_SP)) && 0 !== this.Model.CurLevelSeqActor.SequencePlayer.GetObjectBindings(e).Num() && (e = e.SkeletalMeshComponent0?.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && e.IsValid() && !this.mlp.includes(e) && this.mlp.push(e);
        if (void 0 !== this.Model.TalkNpcList) {
            var o = this.Model.TalkNpcList.Num();
            for (let e = 0; e < o; e++) {
                var i = this.Model.TalkNpcList.Get(e),
                    s = i,
                    s = (s?.IsValid() && (t.includes(s.TalkID) || t.includes(s.TalkID_SP)) && (s = s.SkeletalMeshComponent0?.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name)) && s.IsValid() && !this.mlp.includes(s) && this.mlp.push(s), i),
                    s = (s?.IsValid() && (t.includes(s.TalkID) || t.includes(s.TalkID_SP)) && (s = s.Skel_Main?.GetAnimInstance()) && s.IsValid() && !this.mlp.includes(s) && this.mlp.push(s), i),
                    s = (s?.IsValid() && (t.includes(s.TalkID) || t.includes(s.TalkID_SP)) && (s = s.SkeletalMesh?.GetAnimInstance()) && s.IsValid() && !this.mlp.includes(s) && this.mlp.push(s), i);
                s?.IsValid() && (t.includes(s.TalkID) || t.includes(s.TalkID_SP)) && (i = s.SkeletalMesh?.GetAnimInstance()) && i.IsValid() && !this.mlp.includes(i) && this.mlp.push(i)
            }
        }
    }
    StopMouthAnim() {
        for (const e of this.mlp) e.StopSlotAnimation(0, SequenceDefine_1.ABP_Mouth_Slot_Name);
        this.mlp.length = 0
    }
    CheckHideBattleCharacter() {
        (this.Model.SequenceData.HidePlayer || this.Model.SequenceData.NeedSwitchMainCharacter) && this.jaa(!0);
        for (const e of ModelManager_1.ModelManager.SequenceModel.NeedHideNpcSet) ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "隐藏NPC", !1)
    }
    PlayerHide() {
        this.Model.BindingActorMap.get(SequenceDefine_1.HERO_TAG) && (this.Model.BindingActorMap.get(SequenceDefine_1.HERO_TAG).D_K2_SetActorLocation(ModelManager_1.ModelManager.SequenceModel.HidePos, !1, void 0, !0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 45, "过场seq内不存在男女主，开始尝试隐藏")
    }
}
exports.ActorAssistant = ActorAssistant;
//# sourceMappingURL=ActorAssistant.js.map