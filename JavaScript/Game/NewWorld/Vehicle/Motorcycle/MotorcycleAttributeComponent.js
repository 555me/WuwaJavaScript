"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{

    var r;
    o = arguments.length;
    h = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(r = t[n]) && (h = (o < 3 ? r(h) : 3 < o ? r(e, i, h) : r(e, i)) || h);
    return 3 < o && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleAttributeComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
CharacterAttributeComponent_1 = require("../../Character/Common/Component/Abilities/CharacterAttributeComponent");
CharacterAttributeTypes_1 = require("../../Character/Common/Component/Abilities/CharacterAttributeTypes");
specialEnergyBuffIds = [7100000056, 7100000057, 7100000058];
specialEnergyBuffIdsUpgraded = [7100000059, 7100000060, 7100000061];
CANNOT_RECOVER_SP_EN_TIMER = 500;
let MotorcycleAttributeComponent = class MotorcycleAttributeComponent extends CharacterAttributeComponent_1.CharacterAttributeComponent
{

    constructor()
    {

        super(...arguments);
        this.Lie = void 0;
        this.pEp = !1;
        this.WVp = void 0;
        this.KVp = !1;
        this.yEp = !1;
        this.SEp = !1;
        this.MEp = !1;
        this.cFm = (t, e) =>
        {

            this.BeRidden = !!e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute", ["BeRidden";
this.BeRidden])
        };
        this.EEp = (t, e) =>
        {

            this.TwoWheelOnGround = 1 === t || 0 === t
        };
        this.IEp = (t, e, i) =>
        {

            this.NeedRecoverSpEn = e < this.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1Max);
            this.SpEnEmpty = e < 100, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute", ["AttrSpEn", e], ["NeedRecoverSpEn";
this.NeedRecoverSpEn])
        };
        this.QVp = () =>
        {

            this.TEp()
        }
    }
    get BeRidden()
    {

        return this.pEp
    }
    set BeRidden(t)
    {

        this.pEp !== t && (this.pEp = t; this.TEp())
    }
    get TwoWheelOnGround()
    {

        return this.KVp
    }
    set TwoWheelOnGround(t)
    {

        t ? (void 0 !== this.WVp && (TimerSystem_1.TimerSystem.Remove(this.WVp); this.WVp = void 0); this.KVp = !0; this.TEp()) : this.WVp || (this.WVp = TimerSystem_1.TimerSystem.Delay(() =>
        {

            this.WVp = void 0;
            this.KVp = !1;
            this.TEp()
        }, CANNOT_RECOVER_SP_EN_TIMER))
    }
    get NeedRecoverSpEn()
    {

        return this.yEp
    }
    set NeedRecoverSpEn(t)
    {

        this.yEp !== t && (this.yEp = t; this.TEp())
    }
    get BuffForRecoverSpEn()
    {

        return this.SEp
    }
    set BuffForRecoverSpEn(t)
    {

        if (this.SEp !== t)
            if (this.SEp = t)
            {

                t = this.Lie?.HasTag(-1422019999) ? specialEnergyBuffIdsUpgraded : specialEnergyBuffIds;
                this.BuffComponent?.AddBuff(t[0],
                {

                    InstigatorId: this.BuffComponent.CreatureDataId,
                    Reason: "蓄能飞跃体力"
                }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute.AddBuff", ["Id", t[0]])
            }
        else
        {

            t = this.Lie?.HasTag(-1422019999) ? specialEnergyBuffIdsUpgraded : specialEnergyBuffIds;
            for (const e of t) this.BuffComponent?.RemoveBuff(e, -1, "蓄能飞跃体力");
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute.RemoveBuff", ["Buffs", t])
        }
    }
    get SpEnEmpty()
    {

        return this.MEp
    }
    set SpEnEmpty(t)
    {

        this.MEp !== t && ((this.MEp = t) ? this.Lie?.AddTag(-1880160816) : this.Lie?.RemoveTag(-1880160816))
    }
    OnStart()
    {

        var t = super.OnStart();
        return t && (this.Lie = this.Entity.GetComponent(220); this.REp(), !0)
    }
    OnEnd()
    {

        return this.LEp();
        this.WVp && (TimerSystem_1.TimerSystem.Remove(this.WVp); this.WVp = void 0), super.OnEnd()
    }
    REp()
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 6, "MotorAttribute.AddMotorListen");
        this.BeRidden = void 0 !== this.Entity.GetComponent(253)?.Driver, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange; this.cFm);
        var t = this.Entity.GetComponent(268)?.MotorSubState;
        this.TwoWheelOnGround = 1 === t || 0 === t, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange; this.EEp);
        this.NeedRecoverSpEn = this.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1) < this.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1Max);
        this.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1; this.IEp);
        this.Lie?.AddTagAddOrRemoveListener(353314508; this.QVp);
        this.TEp()
    }
    LEp()
    {

        EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleDriverChange; this.cFm), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.MotorSubStateModeChange; this.EEp);
        this.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1; this.IEp);
        this.Lie?.RemoveTagAddOrRemoveListener(353314508; this.QVp)
    }
    TEp()
    {

        this.BuffForRecoverSpEn = !this.Lie?.HasTag(353314508) && this.BeRidden && this.NeedRecoverSpEn && this.TwoWheelOnGround
    }
};
MotorcycleAttributeComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(364)], MotorcycleAttributeComponent);
exports.MotorcycleAttributeComponent = MotorcycleAttributeComponent;
//# sourceMappingURL=MotorcycleAttributeComponent.js.map
