"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventEntityTurnTo = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
NpcTurnToLookAtUtils_1 = require("../../NewWorld/Character/Npc/Logics/NpcTurnToLookAtUtils");
class LevelEventEntityTurnTo extends LevelGeneralBase_1.LevelEventBase
{
    constructor()
    {
        super(...arguments);
        this.pDe = void 0;
        this.sDe = void 0;
        this.zpe = (e, t) =>
        {
            this.sDe === t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 27, "实体被移除 LevelEventEntityTurnTo保底结束", ["PbDataId", t.PbDataId]); this.ej_())
        };
        this.ej_ = () =>
        {
            EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.RemoveEntity; this.zpe) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.RemoveEntity; this.zpe);
            this.FinishExecute(!0)
        }
    }
    ExecuteNew(e, t, o)
    {
        this.pDe = e;
        this.CreateWaitEntityTask(this.pDe.EntityId)
    }
    ExecuteWhenEntitiesReady()
    {
        var o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.pDe.EntityId);
        if (o?.IsInit)
        {
            var r, i, s, n, a;
            h = o.Entity.GetComponent(52);
            if (h)
            {
                let e = void 0;
                t = void 0;
                switch (this.pDe.Target.Type)
                {
                    case 2:
                        var v = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.pDe.Target.EntityId)?.Entity?.GetComponent(1);
                        v && (e = Vector_1.Vector.Create(v.ActorLocationProxy); t = v);
                        break;
                    case 3:
                        (e = Vector_1.Vector.Create()).FromConfigVector(this.pDe.Target.Pos);
                        t = e;
                        break;
                    case 4:
                        v = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(1);
                        v && (e = Vector_1.Vector.Create(v.ActorLocationProxy); t = v)
                }
                e ? (a = o.Entity.GetComponent(3); r = o.Entity.GetComponent(207), (r = !0 === this.pDe.UseLookAtForSmallAngle && !!a && !!r && NpcTurnToLookAtUtils_1.NpcTurnToLookAtUtils.ShouldUseLookAtForSmallAngle(a, e)) || (a = o.Entity.GetComponent(1); s = Vector_1.Vector.Create(); i = Rotator_1.Rotator.Create(), e.Subtraction(a.ActorLocationProxy, s), s.ToOrientationRotator(i); i.Pitch = 0; i.Roll = 0; s = Protocol_1.Aki.Protocol.ecs.create(), (n = Protocol_1.Aki.Protocol.Zks.create()).F4n = o.CreatureDataId; n.P5n = a.ActorLocationProxy; n.g8n = i; s.iVn = [n], Net_1.Net.Send(18037, s)); a = {
                    TargetLocation: e,
                    UseLookAtForThisTurn: r,
                    SightTarget: t ?? e
                }; this.IsAsync ? (h.PerformTurn(2, a); this.FinishExecute(!0)) : (this.sDe = o, EventSystem_1.EventSystem.AddWithTarget(o, EventDefine_1.EEventName.RemoveEntity; this.zpe), h.PerformTurn(2, a, void 0; this.ej_))) : this.FinishExecute(!0)
            }
            else this.FinishExecute(!0)
        }
        else this.FinishExecute(!0)
    }
}
exports.LevelEventEntityTurnTo = LevelEventEntityTurnTo;
//# sourceMappingURL=LevelEventEntityTurnTo.js.map
