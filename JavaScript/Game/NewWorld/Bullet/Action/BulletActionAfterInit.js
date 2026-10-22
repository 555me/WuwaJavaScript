"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BulletActionAfterInit = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
CombatMessage_1 = require("../../../Module/CombatMessage/CombatMessage");
BulletConstant_1 = require("../BulletConstant");
BulletLog_1 = require("../BulletStaticMethod/BulletLog");
BulletActionBase_1 = require("./BulletActionBase");
class BulletActionAfterInit extends BulletActionBase_1.BulletActionBase
{
    OnExecute()
    {
        var e, t, o, l;
        i = this.BulletInfo;
        r = i.BulletDataMain;
        n = i.Attacker;
        r = r.Execution.SendGameplayEventTagToAttackerOnStart;
        r && r.TagName !== StringUtils_1.NONE_STRING && (l = i.AttackerActorComp?.Owner)?.IsValid() && ((e = new UE.GameplayEventData).OptionalObject = i.Actor, UE.AbilitySystemBlueprintLibrary.SendGameplayEventToActor(l, r, e)), Info_1.Info.IsBuildDevelopmentOrDebug && EventSystem_1.EventSystem.EmitWithTarget(n, EventDefine_1.EEventName.BulletCreate, i);
        i.IsInit = !0, i.BulletInitParams.FromRemote ? (i.ContextIdSubmitted = !0, BulletConstant_1.BulletConstant.OpenCreateLog && BulletLog_1.BulletLog.Debug(n, "创建被同步子弹", ...BulletLog_1.BulletLog.ToPairs(i))) : (l = {
            cVn: i.BulletEntityId,
            W5n: ModelManager_1.ModelManager.CreatureModel.GetPlayerId()
        }, ModelManager_1.ModelManager.BulletModel.RegisterBullet(l, i.BulletEntityId); r = 1 !== i.BulletInitParams.SyncType; e = i.GetActorLocation(); t = i.MoveInfo.BeginSpeedRotator, (o = Protocol_1.Aki.Protocol.ee_.create()).uVn = l; o.Mjn = MathUtils_1.MathUtils.NumberToLong(Number(i.BulletRowName)); o.r5n = i.BulletInitParams.SkillId; o.P5n = e; o.g8n = t; o.Sjn = ModelManager_1.ModelManager.BulletModel.GetBulletHandleById(i.BulletInitParams.ParentId), void 0 !== (l = BulletActionAfterInit.QFy(i.BulletInitParams.BaseTransformId)) && (o.Ejn = MathUtils_1.MathUtils.NumberToLong(l)), void 0 !== (l = BulletActionAfterInit.QFy(i.BulletInitParams.BaseVelocityId)) && (o.yjn = MathUtils_1.MathUtils.NumberToLong(l)), void 0 !== (l = BulletActionAfterInit.QFy(i.TargetId)) && (o.CVn = MathUtils_1.MathUtils.NumberToLong(l)); o.Ijn = r; o.Ljn = i.RandomPosOffset; o.Djn = i.RandomInitSpeedOffset; this.lra(o); i.ContextIdSubmitted = !0, CombatMessage_1.CombatNet.Send(26882, n, o, i.PreContextId, i.ContextId), BulletConstant_1.BulletConstant.OpenCreateLog && (r ? BulletLog_1.BulletLog.Debug(n, "创建本地子弹", ...BulletLog_1.BulletLog.ToPairs(i)) : BulletLog_1.BulletLog.Debug(n, "创建同步子弹", ["skillId", i.BulletInitParams.SkillId], ["Location", e], ["Rotation", t], ["TargetId", l], ...BulletLog_1.BulletLog.ToPairs(i)))), i.ActionLogicComponent.OnAfterInit()
    }
    static QFy(e)
    {
        return EntitySystem_1.EntitySystem.GetComponent(e, 0)?.GetCreatureDataId()
    }
    lra(e)
    {
        ModelManager_1.ModelManager.GameModeModel.IsMulti || (e.P5n = void 0; e.g8n = void 0; e.Sjn = void 0; e.yjn = 0; e.Ljn = void 0; e.Djn = void 0)
    }
}
exports.BulletActionAfterInit = BulletActionAfterInit;
//# sourceMappingURL=BulletActionAfterInit.js.map
