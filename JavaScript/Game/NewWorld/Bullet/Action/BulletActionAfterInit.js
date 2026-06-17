"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletActionAfterInit = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../../Core/Entity/EntitySystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../Module/CombatMessage/CombatMessage"),
    BulletConstant_1 = require("../BulletConstant"),
    BulletLog_1 = require("../BulletStaticMethod/BulletLog"),
    BulletActionBase_1 = require("./BulletActionBase");
class BulletActionAfterInit extends BulletActionBase_1.BulletActionBase {
    OnExecute() {
        var e, t, o, l, r = this.BulletInfo,
            i = r.BulletDataMain,
            n = r.Attacker,
            i = i.Execution.SendGameplayEventTagToAttackerOnStart;
        i && i.TagName !== StringUtils_1.NONE_STRING && (l = r.AttackerActorComp?.Owner)
            ?.IsValid() && ((e = new UE.GameplayEventData)
                .OptionalObject = r.Actor, UE.AbilitySystemBlueprintLibrary.SendGameplayEventToActor(l, i, e)),
            Info_1.Info.IsBuildDevelopmentOrDebug && EventSystem_1.EventSystem.EmitWithTarget(n, EventDefine_1
                .EEventName.BulletCreate, r), r.IsInit = !0, r.ActionLogicComponent.OnAfterInit(), r
            .BulletInitParams.FromRemote ? BulletConstant_1.BulletConstant.OpenCreateLog && BulletLog_1
            .BulletLog.Debug(n, "创建被同步子弹", ...BulletLog_1.BulletLog.ToPairs(r)) : (l = {
                    cVn: r.BulletEntityId,
                    W5n: ModelManager_1.ModelManager.CreatureModel.GetPlayerId()
                }, ModelManager_1.ModelManager.BulletModel.RegisterBullet(l, r.BulletEntityId), i = 1 !== r
                .BulletInitParams.SyncType, e = r.GetActorLocation(), t = r.MoveInfo.BeginSpeedRotator, (o =
                    Protocol_1.Aki.Protocol.ee_.create())
                .uVn = l, o.Mjn = MathUtils_1.MathUtils.NumberToLong(Number(r.BulletRowName)), o.r5n = r
                .BulletInitParams.SkillId, o.P5n = e, o.g8n = t, o.Sjn = ModelManager_1.ModelManager.BulletModel
                .GetBulletHandleById(r.BulletInitParams.ParentId), o.Ejn = MathUtils_1.MathUtils.NumberToLong(
                    ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(r.BulletInitParams
                        .BaseTransformId)), o.yjn = MathUtils_1.MathUtils.NumberToLong(ModelManager_1
                    .ModelManager.CreatureModel.GetCreatureDataId(r.BulletInitParams.BaseVelocityId)), l =
                EntitySystem_1.EntitySystem.GetComponent(r.TargetId, 0)
                ?.GetCreatureDataId() ?? 0, o.CVn = MathUtils_1.MathUtils.NumberToLong(l), o.Ijn = i, o.Tjn = r
                .BulletInitParams.DtType, o.Ljn = r.RandomPosOffset, o.Djn = r.RandomInitSpeedOffset, this.lra(
                    o), CombatMessage_1.CombatNet.Send(17591, n, o, r.PreContextId, r.ContextId),
                BulletConstant_1.BulletConstant.OpenCreateLog && (i ? BulletLog_1.BulletLog.Debug(n, "创建本地子弹",
                    ...BulletLog_1.BulletLog.ToPairs(r)) : BulletLog_1.BulletLog.Debug(n, "创建同步子弹", [
                    "skillId", r.BulletInitParams.SkillId
                ], ["Location", e], ["Rotation", t], ["TargetId", l], ...BulletLog_1.BulletLog.ToPairs(
                    r))))
    }
    lra(e) {
        ModelManager_1.ModelManager.GameModeModel.IsMulti || (e.P5n = void 0, e.g8n = void 0, e.Sjn = void 0, e
            .yjn = 0, e.Tjn = 0, e.Ljn = void 0, e.Djn = void 0)
    }
}
exports.BulletActionAfterInit = BulletActionAfterInit;
//# sourceMappingURL=BulletActionAfterInit.js.map
