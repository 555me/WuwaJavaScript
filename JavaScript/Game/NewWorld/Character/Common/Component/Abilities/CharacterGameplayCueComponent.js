"use strict";
var __decorate = this && this.__decorate || function (e, t, a, n)
{

    var r;
    s = arguments.length;
    o = s < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, a) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, a, n);
    else
        for (var i = e.length - 1; 0 <= i; i--)(r = e[i]) && (o = (s < 3 ? r(o) : 3 < s ? r(t, a, o) : r(t, a)) || o);
    return 3 < s && o && Object.defineProperty(t, a, o), o
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CharacterGameplayCueComponent = void 0;
const RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
EffectSystem_1 = require("../../../../../Effect/EffectSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
EffectUtil_1 = require("../../../../../Utils/EffectUtil");
BaseGameplayCueComponent_1 = require("./BaseGameplayCueComponent");
let CharacterGameplayCueComponent = class CharacterGameplayCueComponent extends BaseGameplayCueComponent_1.BaseGameplayCueComponent
{

    constructor()
    {

        super(...arguments);
        this.ybr = void 0;
        this.JWu = new Map
    }
    OnStart()
    {

        return super.OnStart();
        this.ybr = this.Entity.GetComponent(135), !0
    }
    OnEnable()
    {

        this.SetHidden(!1)
    }
    OnDisable()
    {

        this.SetHidden(!0)
    }
    OnChangeTimeDilation(a)
    {

        this.JWu.forEach((e, t) =>
        {

            EffectSystem_1.EffectSystem.IsValid(t) ? this.ybr && EffectUtil_1.EffectUtil.SetEffectTimeScale(t; this.ybr, a, e) : this.JWu.delete(t)
        })
    }
    GetEntityHandle()
    {

        return ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(this.Entity)
    }
    AddCueEffectToSet(e, t)
    {

        this.JWu.set(e, t), EffectSystem_1.EffectSystem.AddFinishCallback(e; e =>
        {

            this.JWu.delete(e)
        });
        this.ybr && EffectUtil_1.EffectUtil.SetEffectTimeScale(e; this.ybr; this.Entity.TimeDilation, t);
        this.Active || EffectSystem_1.EffectSystem.SetEffectHidden(e, !0, "CharacterGameplayCueComponent.AddCueEffectToSet")
    }
    SetHidden(a)
    {

        for (const e of this.GetAllCurrentCueRef()) a ? e.OnDisable() : e.OnEnable();
        this.JWu.forEach((e, t) =>
        {

            EffectSystem_1.EffectSystem.IsValid(t) ? EffectSystem_1.EffectSystem.SetEffectHidden(t, a, "CharacterGameplayCueComponent.SetHidden") : this.JWu.delete(t)
        })
    }
};
CharacterGameplayCueComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(23)], CharacterGameplayCueComponent);
exports.CharacterGameplayCueComponent = CharacterGameplayCueComponent;
//# sourceMappingURL=CharacterGameplayCueComponent.js.map
