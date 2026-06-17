"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterGroupEcologyModel = exports.MonsterGroupEcologyInfo = exports.MonsterEcologyInfo = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterUnifiedStateTypes_1 = require(
        "../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    MoveToLocationController_1 = require("../../NewWorld/Character/Common/Component/Move/MoveToLocationController"),
    ColorUtils_1 = require("../../Utils/ColorUtils"),
    TARGET_END_DISTANCE = 30,
    TARGET_RETURN_TIMEOUT_FAILED = 3,
    SET_ACTOR_ROTATION = 200;
class MonsterEcologyInfo {
    constructor(t, o, e, r) {
        this.PbDataId = 0, this.EntityId = 0, this.ActorComp = void 0, this.MoveComp = void 0, this.GroupAiComp =
            void 0, this.Group = void 0, this.IsCaptain = !1, this.TargetLocation = Vector_1.Vector.Create(), this
            .TargetRotator = Rotator_1.Rotator.Create(), this._H0 = 0, this.PbDataId = t, this.EntityId = o.Entity
            .Id, this.ActorComp = o, this.MoveComp = this.ActorComp.Entity.GetComponent(50), this.GroupAiComp = this
            .ActorComp.Entity.GetComponent(344), this.Group = e, this.IsCaptain = r
    }
    get GroupEcologyState() {
        return this._H0
    }
    set GroupEcologyState(t) {
        var o = this._H0;
        t !== o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Ecology] ChangeGroupEcologyState",
                ["PbDataId", this.PbDataId], ["EntityId", this.EntityId], ["Old", MonsterEcologyInfo
                    .StateToString(o)
                ], ["New", MonsterEcologyInfo.StateToString(t)]), this._H0 = t, 2 === o) && this.GroupAiComp
            ?.StopEcologyAction()
    }
    static StateToString(t) {
        switch (t) {
            case 0:
                return "None";
            case 1:
                return "Ready";
            case 2:
                return "Ecology";
            default:
                return `Unknown(${t})`
        }
    }
}
exports.MonsterEcologyInfo = MonsterEcologyInfo;
class MonsterGroupEcologyInfo {
    constructor(t) {
        this.GroupId = 0, this.GroupInfo = new Map, this.wih = -1, this.uH0 = 0, this.cH0 = !1, this.dH0 = Vector_1
            .Vector.Create(), this.mH0 = Rotator_1.Rotator.Create(), this.gH0 = Quat_1.Quat.Create(), this.GroupId =
            t
    }
    get GroupMemberCount() {
        return this.GroupInfo.size
    }
    get CaptainInfo() {
        return this.GroupInfo.get(this.wih)
    }
    Init(t, o) {
        if (t.Option.Type !== IComponent_1.EGroupAiMode.MonsterEcology) return !0;
        this.uH0 = t.Option.Leader;
        for (const e of o) this.TryAddMember(e);
        return 0 < this.GroupInfo.size
    }
    TryAddMember(t) {
        var o, e, r = MonsterGroupEcologyInfo.fH0(t);
        return !!r && (o = r.Entity.Id, !this.GroupInfo.has(o)) && (e = t === this.uH0, r = new MonsterEcologyInfo(
                t, r, this, e), this.GroupInfo.set(o, r), e && (this.wih = o), Log_1.Log.CheckDebug() && Log_1
            .Log.Debug("AI", 42, "[GroupAi.Ecology] TryAddMember 成功", ["GroupId", this.GroupId], ["PbDataId",
                t], ["EntityId", o], ["IsLeader", e], ["MemberCount", this.GroupInfo.size]), !0)
    }
    HasMemberByPbDataId(t) {
        for (const o of this.GroupInfo)
            if (o[1].PbDataId === t) return !0;
        return !1
    }
    RemoveMemberByEntityId(t) {
        var o, e = this.GroupInfo.get(t);
        return !!e && (o = e.IsCaptain || this.wih === t, this.GroupInfo.delete(t), o && (this.wih = -1), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Ecology] RemoveMemberByEntityId", ["GroupId",
                this.GroupId
            ], ["RemovedEntityId", t], ["RemovedPbDataId", e.PbDataId], ["WasCaptain", o], ["RemainCount",
                this.GroupInfo.size
            ]), !0)
    }
    CheckMembersValid() {
        var t = [];
        for (const e of this.GroupInfo) {
            var o = e[1];
            o.ActorComp?.Valid && o.MoveComp?.Valid || t.push(o.EntityId)
        }
        for (const r of t) this.RemoveMemberByEntityId(r)
    }
    HasAnyInState(t) {
        for (const o of this.GroupInfo)
            if (o[1].GroupEcologyState === t) return !0;
        return !1
    }
    IsAllInState(t) {
        if (0 === this.GroupInfo.size) return !1;
        for (const o of this.GroupInfo)
            if (o[1].GroupEcologyState !== t) return !1;
        return !0
    }
    Tick() {
        if (this.cH0 && !this.IsAllInState(2)) {
            this.cH0 = !1;
            for (const o of this.GroupInfo) {
                var t = o[1];
                2 === t.GroupEcologyState && (t.GroupEcologyState = 1)
            }
        }
        this.HasAnyInState(1) && this.CH0(), !this.cH0 && this.IsAllInState(2) && (this.cH0 = !0, this
            .OnGroupEcologyPerform())
    }
    OnGroupEcologyPerform() {
        for (const t of this.GroupInfo) t[1].GroupAiComp?.RunEcologyAction()
    }
    GetMemberTargetLocation(t) {
        var o = this.CaptainInfo?.ActorComp;
        if (o) {
            var e = t.GroupAiComp?.GetEcologyRelativeTransform();
            if (e) return this.gH0.FromUeQuat(o.ActorRotationProxy.Quaternion()), this.gH0.RotateVector(e
                    .GetLocation(), this.dH0), this.dH0.AdditionEqual(o.ActorLocationProxy), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("AI", 42, "[GroupAi.Ecology] GetMemberTargetLocation", [
                    "EntityId", t.EntityId
                ], ["PbDataId", t.PbDataId], ["trans", e.GetLocation()], ["Loc", this.dH0]), this.dH0;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                "[GroupAi.Ecology] GetMemberTargetLocation 缺少相对Transform", ["GroupId", this.GroupId], [
                    "EntityId", t.EntityId
                ], ["PbDataId", t.PbDataId], ["HasTrans", !!e])
        }
    }
    GetMemberTargetRotation(t) {
        var o = t.GroupAiComp?.GetEcologyRelativeTransform(),
            e = this.CaptainInfo?.ActorComp;
        if (o && e) return this.gH0.FromUeQuat(e.ActorRotationProxy.Quaternion()), this.gH0.Multiply(o
        .GetRotation(), this.gH0), this.gH0.Rotator(this.mH0), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "AI", 42, "[GroupAi.Ecology] GetMemberTargetRotation", ["EntityId", t.EntityId], ["PbDataId", t
                .PbDataId
            ], ["trans", o.GetRotation()], ["Rot", this.mH0]), this.mH0;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
            "[GroupAi.Ecology] GetMemberTargetRotation 缺少队长或相对Transform", ["GroupId", this.GroupId], [
                "EntityId", t.EntityId
            ], ["PbDataId", t.PbDataId], ["HasTrans", !!o], ["HasCaptainActorComp", !!e])
    }
    CH0() {
        for (const o of this.GroupInfo) {
            var t = o[1];
            1 !== t.GroupEcologyState || t.MoveComp?.MoveController.IsMoving() || this.pH0(t)
        }
    }
    pH0(o) {
        var t, e = o.MoveComp;
        e && e.Active && (t = this.GetMemberTargetLocation(o)) && (o.TargetLocation.DeepCopy(t), t = Math.max(
                TARGET_END_DISTANCE, o.ActorComp.Radius), t = {
                Position: o.TargetLocation,
                CallbackList: [t => {
                    this.vH0(t, o)
                }],
                Distance: TARGET_END_DISTANCE + t,
                MoveState: CharacterUnifiedStateTypes_1.ECharMoveState.Walk,
                ReturnTimeoutFailed: TARGET_RETURN_TIMEOUT_FAILED
            }, e.MoveController.NavigateMoveToLocation(t, !1, !0, "MonsterGroupEcologyInfo.MoveMemberToTarget"),
            Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42, "[GroupAi.Ecology] 成员开始移动到目标位置", ["GroupId",
            this.GroupId
        ], ["EntityId", o.EntityId], ["PbDataId", o.PbDataId], ["TargetLocation", o.TargetLocation])
    }
    vH0(t, o) {
        var e, r;
        o.ActorComp && this.GroupInfo.has(o.EntityId) && ((e = this.GetMemberTargetRotation(o)) ? o.TargetRotator
            .DeepCopy(e) : o.TargetRotator.DeepCopy(o.ActorComp.ActorRotationProxy), 1 !== t ? (Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("AI", 42, "[GroupAi.Ecology] MoveMemberToTarget 移动失败，强行设置坐标进入生态",
                    ["EntityId", o.EntityId], ["PbDataId", o.PbDataId], ["Result", t]), r = (e = o.ActorComp
                    .Entity.GetComponent(191))
                ?.GetMeshTransform(), o.ActorComp?.SetActorLocationAndRotation(o.TargetLocation.ToUeVector(), o
                    .TargetRotator.ToUeRotator(), "MoveToInitLocationCallback", !1), r && e?.SetModelBuffer(r,
                    SET_ACTOR_ROTATION)) : (r = (e = o.ActorComp.Entity.GetComponent(191))
                ?.GetMeshTransform(), o.ActorComp?.SetActorRotation(o.TargetRotator.ToUeRotator(),
                    "MoveToInitLocationCallback"), r && e?.SetModelBuffer(r, SET_ACTOR_ROTATION)),
            MoveToLocationController_1.MoveToLocationController.DebugDraw && UE.KismetSystemLibrary
            .D_DrawDebugSphere(GlobalData_1.GlobalData.World, o.TargetLocation.ToUeVector(), 30, 10,
                ColorUtils_1.ColorUtils.LinearCyan, 5), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                "[GroupAi.Ecology] MoveMemberToTarget 移动到目标点，进入生态", ["EntityId", o.EntityId], ["PbDataId", o
                    .PbDataId
                ], ["Result", t], ["Loc", o.TargetLocation], ["Rot", o.TargetRotator]), o.GroupEcologyState = 2)
    }
    ShouldRemove() {
        return 0 === this.GroupInfo.size
    }
    Clear() {
        for (const o of this.GroupInfo) {
            var t = o[1];
            2 === t.GroupEcologyState && (t.GroupEcologyState = 0)
        }
        this.GroupInfo.clear(), this.cH0 = !1
    }
    static fH0(t) {
        var o = new Array,
            t = (ModelManager_1.ModelManager.CreatureModel?.GetEntitiesWithPbDataId(t, o), o[0]?.Entity);
        if (t) {
            o = t.GetComponent(3), t = t.GetComponent(50);
            if (o?.Active && t?.Active) return o
        }
    }
}
exports.MonsterGroupEcologyInfo = MonsterGroupEcologyInfo;
class MonsterGroupEcologyModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.EcologyGroups = new Map
    }
    OnInit() {
        return !0
    }
    OnClear() {
        for (const t of this.EcologyGroups) t[1].Clear();
        return this.EcologyGroups.clear(), !0
    }
    GetEcologyGroup(t) {
        return this.EcologyGroups.get(t)
    }
    RemoveEcologyGroup(t) {
        var o = this.EcologyGroups.get(t);
        o && (o.Clear(), this.EcologyGroups.delete(t))
    }
    RemoveMemberOnEntityDestroyed(t, o) {
        t = this.EcologyGroups.get(t);
        return !!t && t.RemoveMemberByEntityId(o)
    }
    TryAddMemberToEcologyGroup(t, o) {
        t = this.EcologyGroups.get(t);
        return !!t && t.TryAddMember(o)
    }
    GenerateAddEcologyGroup(t, o, e) {
        var r = new MonsterGroupEcologyInfo(t);
        return r.Init(o, e) ? (this.EcologyGroups.set(t, r), !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "AI", 42, "[GroupAi.Ecology] 当前已注册成员尚未能解析到任何 ActorComp，本次不建组", ["GroupEntityId", t], [
                "RegisteredCount", e.length
            ]), !1)
    }
}
exports.MonsterGroupEcologyModel = MonsterGroupEcologyModel;
//# sourceMappingURL=MonsterGroupEcologyModel.js.map
