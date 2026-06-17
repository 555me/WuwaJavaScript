"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s) {
    var h, o = arguments.length,
        n = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(h = t[r]) && (n = (o < 3 ? h(n) : 3 < o ? h(e, i, n) : h(e, i)) ||
            n);
    return 3 < o && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterSelfCenterComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    EffectUtil_1 = require("../../../../Utils/EffectUtil"),
    DEFAULT_BE_HIT_SELF_CENTER_DURATION = 200;
let CharacterSelfCenterComponent = class CharacterSelfCenterComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.EIe = void 0, this.Hte = void 0, this.vHr = void 0, this.uZr = void 0, this
            .H8c = void 0, this.hed = void 0, this.led = void 0, this._ed = void 0, this.Cs1 = 1, this.$8c = !1,
            this.TDe = void 0, this.gdu = 0, this.Cdu = 0, this.tZ = !1, this.W8c = t => {
                var t = EntitySystem_1.EntitySystem.GetComponent(t, 322);
                t?.$8c && (t = t.vHr?.GetForeverTimeScale(t.gdu) ?? 1, this.SetSelfCenterTimeDilation(t))
            }, this.lSl = () => {
                this.cTa()
            }, this.InitEntityBornDilation = (e, i) => {
                switch (this.Hte.CreatureData.GetEntityType()) {
                    case Protocol_1.Aki.Protocol.kks.Proto_Monster: {
                        let t = 0;
                        5 === e && (t = MathUtils_1.MathUtils.IsNearlyEqual(i, 1) ? 0 : CommonParamById_1
                                .configCommonParamById.GetFloatConfig("MonsterSlowTimeDilation") ?? 0), this.uZr
                            ?.SetBuffBaseForeverTimeScale(t);
                        break
                    }
                }
            }
    }
    get SelfCenterTimeDilation() {
        return this.Cs1
    }
    OnStart() {
        return this.tZ = !0, this.EIe = this.Entity.GetComponent(0), this.Hte = this.Entity.GetComponent(3),
            this.vHr = this.Entity.GetComponent(193), this.H8c = this.Entity.GetComponent(63), this.uZr = this
            .Entity.GetComponent(18), this.hed = this.Entity.GetComponent(136), this.led = new Set, this._ed =
            new Set, ModelManager_1.ModelManager.CharacterModel?.EnabledSelfCentered && 5 === ModelManager_1
            .ModelManager.CharacterModel.SelfCenteredMode && this.InitEntityBornDilation(ModelManager_1
                .ModelManager.CharacterModel.SelfCenteredMode, ModelManager_1.ModelManager.CharacterModel
                .SelfCenteredTimeDilation), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1
                .EEventName.OnCharacterSetMaster, this.W8c), EventSystem_1.EventSystem.AddWithTarget(this
                .Entity, EventDefine_1.EEventName.OnRoleGoDownFinish, this.lSl), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnSwitchSelfCenteredMode, this.InitEntityBornDilation), !0
    }
    OnEnd() {
        return this.cTa(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
            .OnCharacterSetMaster, this.W8c), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
            EventDefine_1.EEventName.OnRoleGoDownFinish, this.lSl), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.OnSwitchSelfCenteredMode, this.InitEntityBornDilation), !0
    }
    SetSelfCenterTimeDilation(t, e = !0) {
        if (this.Cs1 = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 6, "SetSelfCenterTimeDilation",
                ["Char", this.Hte?.Actor.GetName()], ["TimeDilation", t]), 0 < this.gdu && this.vHr
            ?.RemoveForeverTimeScale(this.gdu), this.gdu = this.vHr?.SetForeverTimeScale(15, t, 0, !0) ?? 0, e
            ) {
            var i = this.H8c?.AttributeSharerIds;
            if (i)
                for (const s of i) EntitySystem_1.EntitySystem.GetComponent(s, 322)
                    ?.SetSelfCenterTimeDilation(t, e);
            i = this.EIe.CustomServerEntityIds;
            if (0 < i.length)
                for (const h of i) EntitySystem_1.EntitySystem.GetComponent(ModelManager_1.ModelManager
                        .CreatureModel.GetEntityId(h), 322)
                    ?.SetSelfCenterTimeDilation(t, e)
        }
        this.$8c = 1 !== t && e
    }
    SetSelfBeHitTimeDilation(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57, "SetSelfBeHitTimeDilation", ["Char", this.Hte
                ?.Actor.GetName()
            ], ["TimeDilation", t]), 0 < this.Cdu && this.vHr?.RemoveForeverTimeScale(this.Cdu), this.Cdu = this
            .vHr?.SetForeverTimeScale(16, t) ?? 0
    }
    RemoveSelfBeHitTimeDilation() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 57, "RemoveSelfBeHitTimeDilation", ["Char", this
            .Hte?.Actor.GetName()
        ]), this.vHr?.RemoveForeverTimeScale(this.Cdu), this.Cdu = 0
    }
    SetBeHitTimeDilation(t, e = DEFAULT_BE_HIT_SELF_CENTER_DURATION) {
        MathUtils_1.MathUtils.IsNearlyEqual(this.Cs1, 1) && (this.SetSelfBeHitTimeDilation(t), this.TDe
        ?.Valid() && (TimerSystem_1.TimerSystem.Remove(this.TDe), this.TDe = void 0), this.TDe =
            TimerSystem_1.TimerSystem.Delay(() => {
                    this.RemoveSelfBeHitTimeDilation()
                }, e, void 0, void 0, !0, ModelManager_1.ModelManager.CharacterModel
                .InverseSelfCenteredTimeDilation))
    }
    AddEffect(t) {
        this.o1h() && this.Active && EffectSystem_1.EffectSystem.IsValid(t) && (this.led.add(t), this.hed
            ?.Valid) && EffectUtil_1.EffectUtil.SetEffectTimeScale(t, this.hed, this.hed.TimeDilation)
    }
    RemoveEffect(t) {
        this.o1h() && this._ed.add(t)
    }
    cTa() {
        !this.o1h() || this.led.size <= 0 || (this.led.forEach(t => {
            EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.SetTimeScale(t, 1,
                !0)
        }), this.led.clear(), this._ed.clear())
    }
    OnChangeTimeDilation(t) {
        !this.o1h() || this.led.size <= 0 || (this.led.forEach(t => {
            EffectSystem_1.EffectSystem.IsValid(t) ? this.hed?.Valid ? EffectUtil_1.EffectUtil
                .SetEffectTimeScale(t, this.hed, this.hed.TimeDilation) : EffectSystem_1
                .EffectSystem.SetTimeScale(t, 1, !0) : this._ed.add(t)
        }), this._ed.forEach(t => {
            this.led.delete(t)
        }), this._ed.clear())
    }
    o1h() {
        return this.tZ
    }
};
CharacterSelfCenterComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(322)],
    CharacterSelfCenterComponent), exports.CharacterSelfCenterComponent = CharacterSelfCenterComponent;
//# sourceMappingURL=CharacterSelfCenterComponent.js.map
