"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkillUtils = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../../../Core/Define/QueryTypeDefine"),
    EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem"),
    FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    GlobalData_1 = require("../../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    GravityUtils_1 = require("../../../../../Utils/GravityUtils"),
    BlackboardController_1 = require("../../../../../World/Controller/BlackboardController"),
    CharacterUtils_1 = require("../../../CharacterUtils");
class SkillUtils {
    static GetSkillRotateDirect(t, i, e, r) {
        if (r.Reset(), t?.Valid && i) {
            var l = t.Entity.GetComponent(1);
            if (l?.Valid) {
                var o = t.Entity.GetComponent(44);
                if (o?.Valid) {
                    var a, s, _ = l.ActorLocationProxy;
                    switch (i.Type) {
                        case 0:
                            o.SkillTarget?.Valid && (n = o.SkillTarget.Entity.CheckGetComponent(1), n = o
                                .GetCurrentSkillRotateTargetDirect(n, _), r.DeepCopy(n));
                            break;
                        case 1:
                            var n = i.Target;
                            SkillUtils.Lz.DeepCopy(n), SkillUtils.Lz.SubtractionEqual(_), r.DeepCopy(SkillUtils.Lz);
                            break;
                        case 2:
                            n = i.Target;
                            r.DeepCopy(n);
                            break;
                        case 3:
                        case 6: {
                            let e = void 0;
                            if (!(e = 3 === i.Type ? BlackboardController_1.BlackboardController
                                    .GetEntityIdByEntity(t.Entity.Id, i.Target) : BlackboardController_1
                                    .BlackboardController.GetIntValueByEntity(t.Entity.Id, i.Target))) break;
                            n = EntitySystem_1.EntitySystem.Get(e)
                                ?.CheckGetComponent(1);
                            if (!n?.Valid) break;
                            SkillUtils.Lz.DeepCopy(n.ActorLocationProxy), SkillUtils.Lz.SubtractionEqual(_), r
                                .DeepCopy(SkillUtils.Lz);
                            break
                        }
                        case 4:
                            n = BlackboardController_1.BlackboardController.GetVectorValueByEntity(t.Entity.Id, i
                                .Target);
                            n && (SkillUtils.Lz.DeepCopy(n), SkillUtils.Lz.SubtractionEqual(_), r.DeepCopy(
                                SkillUtils.Lz));
                            break;
                        case 5:
                            n = BlackboardController_1.BlackboardController.GetVectorValueByEntity(t.Entity.Id, i
                                .Target);
                            n && r.DeepCopy(n);
                            break;
                        case 7:
                            r.DeepCopy(l.ActorForwardProxy)
                    }
                    e && (e.IsUseAnsRotateOffset && 0 !== e.AnsRotateOffset && (MathUtils_1.MathUtils
                            .CommonTempRotator.Set(0, e.AnsRotateOffset, 0), GravityUtils_1.GravityUtils
                            .ConvertToPlanarVectorForActor(l, r), GravityUtils_1.GravityUtils
                            .RotateDirectInGravityForActor(l, MathUtils_1.MathUtils.CommonTempRotator, r)), a =
                        l.ActorForwardProxy, s = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityAbsForActor(
                            l, r, a), e.IsPaused ? 0 < e.ResumeRotateThreshold && (s < e.ResumeRotateThreshold ?
                            r.DeepCopy(a) : e.IsPaused = !1) : 0 < e.PauseRotateThreshold && s < e
                        .PauseRotateThreshold && (e.IsPaused = !0, r.DeepCopy(a)))
                }
            }
        }
    }
    static GetStaticLineTrace() {
        return this.uoe || (this.uoe = UE.NewObject(UE.TraceLineElement.StaticClass()), this.uoe.bIsSingle = !0,
                this.uoe.bIgnoreSelf = !0, this.uoe.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery
                    .WorldStatic), this.uoe.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery
                    .WorldStaticIgnoreBullet)), this.uoe.WorldContextObject = GlobalData_1.GlobalData.World, this
            .uoe.ClearCacheData(), this.uoe
    }
    static GetTargetSocketTransform(e, t, i, r, l = 0) {
        var o = e.GetComponent(3),
            a = o?.Actor;
        if (a?.IsValid() && t) {
            a = a.Mesh, t = FNameUtil_1.FNameUtil.GetDynamicFName(t);
            if (a?.DoesSocketExist(t)) return a.D_GetSocketTransform(t, i)
        }
        return 2 === l ? e.GetComponent(1)
            ?.ActorTransform : 1 === l ? o?.ActorTransform : void 0
    }
    static Pbd(e) {
        EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity, this.zpe) || EventSystem_1
            .EventSystem.AddWithTarget(e, EventDefine_1.EEventName.RemoveEntity, this.zpe)
    }
    static Abd(e) {
        EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity, this.zpe) && EventSystem_1
            .EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity, this.zpe)
    }
    static BeginAbsoluteTimeStop(e, t, i, r = 0) {
        var l, o, a;
        ModelManager_1.ModelManager.GameModeModel?.IsMulti || (l = ModelManager_1.ModelManager.CharacterModel
                ?.GetHandle(e))
            ?.Valid && (o = l.Entity, CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(
            l)) && (!!(a = o.GetComponent(0))
                ?.IsRole() || !!a?.IsAutoRole() ? ControllerHolder_1.ControllerHolder.TimeController.AddLock(e, i,
                    r) ? (CombatLog_1.CombatLog.Info("Skill", o, "开启大招时停"), this.Pbd(l), (a = Protocol_1.Aki
                        .Protocol.Qe_.create())
                    .A6n = 100 * r, a.n5n = t * TimeUtil_1.TimeUtil.InverseMillisecond, CombatMessage_1.CombatNet
                    .Send(16854, o, a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAbsoluteTimeStop,
                        !0, t), EventSystem_1.EventSystem.EmitWithTarget(o, EventDefine_1.EEventName
                        .OnAbsoluteTimeStop, !0, t)) : CombatLog_1.CombatLog.Error("Skill", o,
                    "重复调用动画和子弹冻结功能，将不做处理") : CombatLog_1.CombatLog.Error("Skill", o, "只有角色才能使用动画和子弹冻结功能"))
    }
    static EndAbsoluteTimeStop(e) {
        var t;
        ControllerHolder_1.ControllerHolder.TimeController.RemoveLock(e) && (e = ModelManager_1.ModelManager
                .CharacterModel?.GetHandle(e))
            ?.Valid && (t = e.Entity, CombatLog_1.CombatLog.Info("Skill", t, "结束大招时停"), this.Abd(e), (e = Protocol_1
                    .Aki.Protocol.Qe_.create())
                .A6n = 100, e.n5n = 0, CombatMessage_1.CombatNet.Send(16854, t, e), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnAbsoluteTimeStop, !1, 0), EventSystem_1.EventSystem.EmitWithTarget(t,
                    EventDefine_1.EEventName.OnAbsoluteTimeStop, !1, 0))
    }
    static BeginTimeStopRequest(e, t, i = 0) {
        var r, l = ModelManager_1.ModelManager.CharacterModel?.GetHandle(e);
        l?.Valid && (r = l.Entity, ModelManager_1.ModelManager.GameModeModel?.IsMulti || CharacterUtils_1
            .CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(l) && (ControllerHolder_1
                .ControllerHolder.TimeController.AddTimeStopRequestLock(e, i) ? (CombatLog_1.CombatLog.Info(
                        "Skill", r, "开启副本时停"), this.Pbd(l), (e = Protocol_1.Aki.Protocol.Fe_.create())
                    .A6n = 100 * i, e.n5n = t * TimeUtil_1.TimeUtil.InverseMillisecond, CombatMessage_1
                    .CombatNet.Send(27239, r, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnTimeStopRequest, !0, t), EventSystem_1.EventSystem.EmitWithTarget(r, EventDefine_1
                        .EEventName.OnTimeStopRequest, !0, t)) : CombatLog_1.CombatLog.Error("Skill", r,
                    "重复进入副本时停，将不做处理")))
    }
    static EndTimeStopRequest(e) {
        var t;
        ControllerHolder_1.ControllerHolder.TimeController.RemoveTimeStopRequestLock(e) && (e = ModelManager_1
                .ModelManager.CharacterModel?.GetHandle(e))
            ?.Valid && (t = e.Entity, CombatLog_1.CombatLog.Info("Skill", t, "结束副本时停"), this.Abd(e), (e = Protocol_1
                    .Aki.Protocol.Fe_.create())
                .A6n = 100, e.n5n = 0, CombatMessage_1.CombatNet.Send(27239, t, e), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnTimeStopRequest, !1, 0), EventSystem_1.EventSystem.EmitWithTarget(t,
                    EventDefine_1.EEventName.OnTimeStopRequest, !1, 0))
    }
    static IsTsActor(e) {
        e = e?.Entity?.GetComponent(0)
            ?.GetEntityType();
        return e === Protocol_1.Aki.Protocol.kks.Proto_Player || e === Protocol_1.Aki.Protocol.kks.Proto_Npc ||
            e === Protocol_1.Aki.Protocol.kks.Proto_Monster || e === Protocol_1.Aki.Protocol.kks.Proto_Vision
    }
    static Log(e, t, i, r, ...l) {
        if (Info_1.Info.IsPlayInEditor) {
            var o = i.GetComponent(24);
            if (o?.Valid) switch (t) {
                case 0:
                    o.AddSkillLogString(r, ...l);
                    break;
                case 1:
                    o.AddSkillBehaviorLogString(r, ...l);
                    break;
                default:
                    return void CombatLog_1.CombatLog.Error("Skill", i, "未知技能日志类型", ["skillLogType", t])
            }
        }
        switch (e) {
            case 0:
                CombatLog_1.CombatLog.Info("Skill", i, r, ...l);
                break;
            case 1:
                break;
            case 2:
                CombatLog_1.CombatLog.Warn("Skill", i, r, ...l);
                break;
            case 3:
                CombatLog_1.CombatLog.Error("Skill", i, r, ...l)
        }
    }
}(exports.SkillUtils = SkillUtils)
.Lz = Vector_1.Vector.Create(), SkillUtils.uoe = void 0, SkillUtils.zpe = (e, t) => {
    SkillUtils.EndAbsoluteTimeStop(t.Id), SkillUtils.EndTimeStopRequest(t.Id)
};
//# sourceMappingURL=SkillUtils.js.map
