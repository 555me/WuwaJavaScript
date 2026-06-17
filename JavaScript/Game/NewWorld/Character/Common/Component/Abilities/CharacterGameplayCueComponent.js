"use strict";
var __decorate = this && this.__decorate || function (e, t, a, n) {
    var r, s = arguments.length,
        i = s < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, a) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, a, n);
    else
        for (var o = e.length - 1; 0 <= o; o--)(r = e[o]) && (i = (s < 3 ? r(i) : 3 < s ? r(t, a, i) : r(t, a)) ||
            i);
    return 3 < s && i && Object.defineProperty(t, a, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterGameplayCueComponent = void 0;
const RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    EffectSystem_1 = require("../../../../../Effect/EffectSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    EffectUtil_1 = require("../../../../../Utils/EffectUtil"),
    BaseGameplayCueComponent_1 = require("./BaseGameplayCueComponent");
let CharacterGameplayCueComponent = class CharacterGameplayCueComponent extends BaseGameplayCueComponent_1
    .BaseGameplayCueComponent {
        constructor() {
            super(...arguments), this.ybr = void 0, this.JWu = new Map
        }
        OnStart() {
            return super.OnStart(), this.ybr = this.Entity.GetComponent(136), !0
        }
        OnEnable() {
            this.SetHidden(!1)
        }
        OnDisable() {
            this.SetHidden(!0)
        }
        OnChangeTimeDilation(a) {
            this.JWu.forEach((e, t) => {
                EffectSystem_1.EffectSystem.IsValid(t) ? this.ybr && EffectUtil_1.EffectUtil
                    .SetEffectTimeScale(t, this.ybr, a, e.TimeScaleType) : this.JWu.delete(t)
            })
        }
        GetEntityHandle() {
            return ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(this.Entity)
        }
        AddCueEffectToSet(e, t, a) {
            this.JWu.set(e, {
                    TimeScaleType: t,
                    HideRule: a
                }), EffectSystem_1.EffectSystem.AddFinishCallback(e, e => {
                    this.JWu.delete(e)
                }), this.ybr && EffectUtil_1.EffectUtil.SetEffectTimeScale(e, this.ybr, this.Entity.TimeDilation,
                t), this.Active || 1 === a || EffectSystem_1.EffectSystem.SetEffectHidden(e, !0,
                    "CharacterGameplayCueComponent.AddCueEffectToSet")
        }
        SetHidden(a) {
            for (const e of this.GetAllCurrentCueRef()) a ? e.OnDisable() : e.OnEnable();
            this.JWu.forEach((e, t) => {
                EffectSystem_1.EffectSystem.IsValid(t) ? 1 !== e.HideRule && EffectSystem_1.EffectSystem
                    .SetEffectHidden(t, a, "CharacterGameplayCueComponent.SetHidden") : this.JWu.delete(t)
            })
        }
    };
CharacterGameplayCueComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(23)],
    CharacterGameplayCueComponent), exports.CharacterGameplayCueComponent = CharacterGameplayCueComponent;
//# sourceMappingURL=CharacterGameplayCueComponent.js.map
