"use strict";
var __decorate = this && this.__decorate || function (e, t, o, r)
{

    var n;
    i = arguments.length;
    s = i < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, r);
    else
        for (var l = e.length - 1; 0 <= l; l--)(n = e[l]) && (s = (i < 3 ? n(s) : 3 < i ? n(t, o, s) : n(t, o)) || s);
    return 3 < i && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleUiComponent = void 0;
const EntityComponent_1 = require("../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
let MotorcycleUiComponent = class MotorcycleUiComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.Lie = void 0;
        this.ldt = [];
        this.sTf = (e, t) =>
        {

            this.ZRm(74855599, t)
        };
        this.aTf = (e, t) =>
        {

            this.TPm(-731604710, t);
            this.TPm(1217792559, t)
        }
    }
    OnStart()
    {

        return this.Lie = this.Entity.GetComponent(257), !0
    }
    OnActivate()
    {

        this.mdt(1506180277; this.sTf);
        this.mdt(-1330336472; this.aTf)
    }
    OnEnd()
    {

        return this.hTf(), EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), !0
    }
    mdt(e, t)
    {

        var o;
        this.Lie && (o = this.Lie.ListenForTagAddOrRemove(e, t); this.ldt.push(o); this.Lie.HasTag(e)) && t(e, !0)
    }
    hTf()
    {

        if (this.ldt)
        {

            for (const e of this.ldt) e.EndTask();
            this.ldt.length = 0
        }
    }
    ZRm(e, t)
    {

        var o;
        r = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.IsPlayerExist(r) && (o = ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(r, e, !0), t && !o ? ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(r, e) : !t && o && ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(r, e))
    }
    TPm(e, t)
    {

        var o;
        this.Lie && (o = this.Lie.HasTag(e), t && !o ? this.Lie.AddTag(e) : !t && o && this.Lie.RemoveTag(e))
    }
};
MotorcycleUiComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(274)], MotorcycleUiComponent);
exports.MotorcycleUiComponent = MotorcycleUiComponent;
//# sourceMappingURL=MotorcycleUiComponent.js.map
