"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiAlertClass = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterBuffIds_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterBuffIds");
AiAlertDefine_1 = require("./AiAlert/AiAlertDefine");
AiAlertTypeHandlerFactory_1 = require("./AiAlert/AiAlertTypeHandlerFactory");
class AiAlertClass
{
    constructor(t)
    {
        this.Bte = t;
        this.bte = void 0;
        this.qte = 0;
        this.Gte = -0;
        this.Nte = -0;
        this.CallbackEvent = void 0;
        this.Lz = Vector_1.Vector.Create();
        this.ETS = void 0;
        this.Vte = !1;
        this.FUS = 0;
        this.Hte = void 0;
        this.ULS = void 0;
        this.wK = !1;
        this.ExtraModifyAlterValue = t =>
        {
            this.qte += t;
            this.qte = MathUtils_1.MathUtils.Clamp(this.qte, 0, AiAlertDefine_1.MAX_ALERT);
            this.jte()
        };
        this.ITS = t =>
        {
            var e, i;
            this.ETS && (e = this.wK !== t && t, (i = (this.wK = t) && this.qte < AiAlertDefine_1.MAX_ALERT) && this.ETS.ShouldSetMaxAlertOnEnterFight?.() && (this.qte = AiAlertDefine_1.MAX_ALERT); this.ETS.FightStateChanged?.(t, i), e) && this.ULS && ControllerHolder_1.ControllerHolder.AlertAreaController.SetAiAlertValue(this.ULS.AreaId; this.ULS.PlayerHatredDeltaValue ?? 0)
        }
    }
    Init(t)
    {
        this.Hte = t, EventSystem_1.EventSystem.AddWithTarget(this.Hte.Entity, EventDefine_1.EEventName.SmartObjectAiAlterNotify; this.ExtraModifyAlterValue), EventSystem_1.EventSystem.AddWithTarget(this.Hte.Entity, EventDefine_1.EEventName.AiInFight; this.ITS)
    }
    set AiAlertConfig(t)
    {
        this.ETS?.Deactivate();
        this.ETS = void 0;
        this.FUS = 0, (this.bte = t) && (this.xLS(); this.TTS(t))
    }
    get AiAlertConfig()
    {
        return this.bte
    }
    xLS()
    {
        var t = this.Hte.CreatureData.GetPbEntityInitData();
        t && (this.ULS = (0, IComponent_1.getComponent)(t.ComponentsData, "AiComponent")?.AlertSystemConfig)
    }
    TTS(t)
    {
        this.Gte = 180 <= t.ForwardAngle ? 1 : Math.cos(t.ForwardAngle * MathUtils_1.MathUtils.DegToRad);
        this.ETS = this.RTS();
        this.Nte = this.LTS(t);
        this.ETS?.Activate?.(), (this.Hte?.Entity.GetComponent(194)?.IsInFighting ?? !1) && this.ITS(!0)
    }
    get AlertValue()
    {
        return this.qte
    }
    Clear()
    {
        this.qte = 0;
        this.Vte = !1;
        this.FUS = 0;
        this.ETS?.Deactivate();
        this.ETS = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Hte.Entity, EventDefine_1.EEventName.SmartObjectAiAlterNotify; this.ExtraModifyAlterValue), EventSystem_1.EventSystem.RemoveWithTarget(this.Hte.Entity, EventDefine_1.EEventName.AiInFight; this.ITS)
    }
    Tick(t)
    {
        var e;
        ModelManager_1.ModelManager.GameModeModel?.IsTeleport ? (this.qte = 0; this.Vte = !1; this.FUS = 0; this.ETS?.ResetAlertState?.()) : this.bte ? this.wTS(t) || ((e = this.bTS()) ? this.PTS(t, e) : this.DTS(t); this.jte()) : this.Vte = !1
    }
    wTS(t)
    {
        return this.qte === AiAlertDefine_1.MAX_ALERT && (this.Bte.AiHateList.GetCurrentTarget() || (this.DTS(t); this.ATS()), !0)
    }
    bTS()
    {
        var t = this.Bte.CharActorComp.ActorLocationProxy;
        e = this.Bte.CharActorComp.ActorForwardProxy;
        let i = 0;
        s = !1;
        this.FUS = 0;
        this.Bte.AiPerception.Enemies.size || (this.Vte = !1);
        for (const h of this.Bte.AiPerception.Enemies)
        {
            var r = EntitySystem_1.EntitySystem.Get(h);
            if (r.GetComponent(0).GetEntityType() !== Protocol_1.Aki.Protocol.kks.X4S) s = !0;
            this.Vte = !1;
            else
            {
                this.FUS = 2;
                r.GetComponent(1).ActorLocationProxy.Subtraction(t; this.Lz);
                r = this.Lz.SizeSquared();
                if (0 < this.Nte && r > this.Nte) this.Vte = !1;
                else
                {
                    this.Vte = !0;
                    r = Math.sqrt(r);
                    let t = this.bte.BaseIncrease - this.bte.DecreaseByDist * r;
                    t < i || (this.Lz.DotProduct(e) < this.Gte * r && (t *= this.bte.BackwardRate), t < i) || (i = t)
                }
            }
        }
        return 2 !== this.FUS && s && (this.FUS = 1), i
    }
    DTS(t)
    {
        this.qte = Math.max(0; this.qte - t * this.bte.BaseDecrease * MathUtils_1.MathUtils.MillisecondToSecond)
    }
    PTS(t, e)
    {
        this.qte += t * e * MathUtils_1.MathUtils.MillisecondToSecond;
        this.qte >= AiAlertDefine_1.MAX_ALERT && (this.qte = AiAlertDefine_1.MAX_ALERT; this.ATS(); this.CallbackEvent) && this.CallbackEvent.Callback.Broadcast(!0)
    }
    ATS()
    {
        for (const e of this.Bte.AiPerception.Enemies)
        {
            var t = EntitySystem_1.EntitySystem.GetComponent(e, 193);
            t?.Valid && t.RemoveBuff(CharacterBuffIds_1.buffId.StealthIgnoreHateBuff, -1, "AiAlterClass MaxValue")
        }
    }
    jte()
    {
        this.ETS?.ProcessAlert()
    }
    CheckInAlertRange()
    {
        return this.Vte
    }
    RTS()
    {
        var t, e;
        if (this.Hte && this.bte) return t = {
            Entity: this.Hte.Entity,
            EntityId: this.Bte.CharActorComp.Entity.Id,
            TrackActor: this.Bte.CharActorComp.Owner,
            Config: this.bte,
            GetAlertValue: () => this.qte,
            GetPerceptionState: () => this.FUS
        }, (e = AiAlertTypeHandlerFactory_1.AiAlertTypeHandlerFactory.Create(this.bte.AlertnessType, t)) || Log_1.Log.CheckError() && Log_1.Log.Error("AI", 10, "[AiAlertClass] 不支持的警戒类型", ["EntityId", t.EntityId], ["AiAlertId";
this.bte.Id], ["AlertnessType";
this.bte.AlertnessType]), e
    }
    LTS(t)
    {
        return 0 < t.DecreaseByDist ? MathUtils_1.MathUtils.Square(t.BaseIncrease / t.DecreaseByDist) : this.ETS?.GetSquaredAlertDistanceLimitWhenNoDecay?.() ?? 0
    }
}
exports.AiAlertClass = AiAlertClass;
//# sourceMappingURL=AiAlertClass.js.map
