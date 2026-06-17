"use strict";
var BaseGroupAiComponent_1, __decorate = this && this.__decorate || function (t, o, i, e) {
    var r, s = arguments.length,
        n = s < 3 ? o : null === e ? e = Object.getOwnPropertyDescriptor(o, i) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, o, i, e);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (n = (s < 3 ? r(n) : 3 < s ? r(o, i, n) : r(o, i)) ||
            n);
    return 3 < s && n && Object.defineProperty(o, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BaseGroupAiComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    MonsterGroupEcologyController_1 = require("../../Monster/Controller/MonsterGroupEcologyController"),
    MonsterGroupPatrolController_1 = require("../../Monster/Controller/MonsterGroupPatrolController");
let BaseGroupAiComponent = BaseGroupAiComponent_1 = class BaseGroupAiComponent extends EntityComponent_1
.EntityComponent {
    constructor() {
        super(...arguments), this.SH0 = !1, this.A8p = 0, this.Dcf = void 0, this.Lie = void 0, this.wDe = 0,
            this.Ry0 = void 0, this.kln = !1, this.Ly0 = (t, o) => {
                this.kln || this.Ry0 && this.Ry0.includes(t) && o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "AI", 42, "[GroupAi.Tag] 自身Tag添加，广播同步事件", ["TagId", t], ["OwnerPbDataId", this.A8p],
                    ["EntityId", this.Entity.Id]), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnGroupAiSyncTagAdded, this.A8p, t))
            }, this.wy0 = (t, o) => {
                t === this.A8p && this.Lie && !this.Lie.HasTag(o) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "AI", 42, "[GroupAi.Tag] 收到同组同步事件，给自己加Tag", ["TagId", o], ["OwnerPbDataId", t], [
                        "EntityId", this.Entity.Id
                    ]), this.kln = !0, this.Lie.AddTag(o), this.kln = !1)
            }, this.V$o = void 0, this.MH0 = 0, this.EH0 = 0, this.IH0 = !1
    }
    OnStart() {
        var t;
        return this.Lie = this.Entity.GetComponent(221), this.Lie && (this.Dcf = this.TH0(), this.Dcf) && (t =
            this.Entity.GetComponent(0), this.wDe = t.GetPbDataId(), this.SH0 = !0, this.RH0(), this.LH0(),
            this.wH0(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGroupAiSyncTagAdded, this
                .wy0)), !0
    }
    OnEnd() {
        return this.SH0 && (this.bH0(), this.PH0(), this.AH0(), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnGroupAiSyncTagAdded, this.wy0), this.A8p = 0, this.SH0 = !1, this.Lie =
            void 0, this.Ry0 = void 0, this.Dcf = void 0), !0
    }
    TH0() {
        var t = this.Entity.GetComponent(0);
        if (t) {
            var o = t.GetOwnerIncId();
            if (!(o <= 0) && t.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.F6n) {
                o = ModelManager_1.ModelManager.CreatureModel.GetEntityOwner(ModelManager_1.ModelManager
                    .GameModeModel.MapConfig.MapId, t.GetPbDataId());
                if (o && "Entity" === o.Type) {
                    t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(o.EntityId);
                    if (t) {
                        var i = (0, IComponent_1.getComponent)(t.ComponentsData, "GroupAiComponent");
                        if (i) return this.A8p = t.Id, {
                            GroupEntityId: o.EntityId,
                            GroupComp: i
                        }
                    }
                }
            }
        }
    }
    RH0() {
        var t, o;
        this.Dcf?.GroupComp?.Option.Type === IComponent_1.EGroupAiMode.Patrol && (t = this.Entity.GetComponent(
            0)) && (o = t.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Monster,
            MonsterGroupPatrolController_1.MonsterGroupPatrolController.RegisterMonsterPbDataId(this.Dcf
                .GroupEntityId, this.Entity, t.GetPbDataId(), this.Dcf.GroupComp, o))
    }
    bH0() {
        MonsterGroupPatrolController_1.MonsterGroupPatrolController.RemoveEntityFromMonsterGroup(this.Entity.Id,
            this.wDe)
    }
    LH0() {
        if (this.Dcf?.GroupComp?.SyncTags && !(this.Dcf?.GroupComp.SyncTags.length <= 0)) {
            this.Ry0 = [];
            for (const o of this.Dcf.GroupComp.SyncTags) {
                var t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(o);
                void 0 !== t && this.Ry0.push(t)
            }
            this.AddSyncTagList(this.Ry0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                "[GroupAi.Tag] 初始化群组同步Tag配置", ["OwnerPbDataId", this.A8p], ["SyncTagIds", this.Ry0], [
                    "EntityId", this.Entity.Id
                ])
        }
    }
    PH0() {
        this.AddSyncTagList(this.Ry0, !1)
    }
    AddSyncTagList(t, o = !0) {
        if (t && 0 !== t.length)
            if (o)
                for (const i of t) this.Lie?.AddTagAddOrRemoveListener(i, this.Ly0);
            else
                for (const e of t) this.Lie?.RemoveTagAddOrRemoveListener(e, this.Ly0)
    }
    wH0() {
        if (this.Dcf?.GroupComp?.Option.Type === IComponent_1.EGroupAiMode.MonsterEcology) {
            var t, o = this.Entity.GetComponent(0);
            if (o) {
                if (this.Dcf?.GroupComp.Option.Type === IComponent_1.EGroupAiMode.MonsterEcology)
                    for (const i of this.Dcf.GroupComp.Option.Members) i.EntityId === this.wDe && (i
                        .RelativeTransform && (t = i.RelativeTransform, this.V$o = Transform_1.Transform
                            .Create(), this.V$o.GetLocation()
                            .Set(t.X ?? 0, t.Y ?? 0, t.Z ?? 0), BaseGroupAiComponent_1.Gue.Set(t.Pitch ?? 0,
                                t.A ?? 0, t.Roll ?? 0), BaseGroupAiComponent_1.Gue.Quaternion(this.V$o
                                .GetRotation()), this.V$o.SetScale3D(Vector_1.Vector.OneVectorProxy)), i
                        .ActionTagAttach) && (this.MH0 = i.ActionTagAttach.AttachEntityId ?? 0, this.EH0 =
                        GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i.ActionTagAttach.ActionTag));
                MonsterGroupEcologyController_1.MonsterGroupEcologyController.RegisterMonsterPbDataId(this.Dcf
                    .GroupEntityId, this.Entity, o.GetPbDataId(), this.Dcf.GroupComp)
            }
        }
    }
    AH0() {
        this.StopEcologyAction(), this.IH0 = !1, this.MH0 = 0, this.EH0 = 0, this.V$o = void 0,
            MonsterGroupEcologyController_1.MonsterGroupEcologyController.RemoveEntityFromMonsterGroup(this
                .Entity.Id, this.wDe)
    }
    UH0(t = !0) {
        0 !== this.EH0 && (t ? this.Lie?.AddTag(this.EH0) : this.Lie?.RemoveTag(this.EH0))
    }
    RunEcologyAction() {
        this.IH0 || (this.IH0 = !0, this.UH0(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
            "[GroupAi.Ecology] 开始生态表演", ["EntityId", this.Entity.Id], ["PbDataId", this.wDe], [
                "OwnerPbDataId", this.A8p
            ], ["ActionTag", this.EH0], ["AttachTarget", this.MH0]))
    }
    StopEcologyAction() {
        this.IH0 = !1, this.UH0(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
            "[GroupAi.Ecology] 停止生态表演", ["EntityId", this.Entity.Id], ["PbDataId", this.wDe], [
                "OwnerPbDataId", this.A8p
            ], ["ActionTag", this.EH0], ["AttachTarget", this.MH0])
    }
    GetEcologyRelativeTransform() {
        return this.V$o
    }
    GetEcologyAttachTarget() {
        if (0 !== this.MH0) return ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.MH0)
    }
};
BaseGroupAiComponent.Gue = new Rotator_1.Rotator, BaseGroupAiComponent = BaseGroupAiComponent_1 = __decorate([(0,
        RegisterComponent_1.RegisterComponent)(344)], BaseGroupAiComponent), exports.BaseGroupAiComponent =
    BaseGroupAiComponent;
//# sourceMappingURL=BaseGroupAiComponent.js.map
