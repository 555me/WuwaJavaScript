"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o)
{
    var r;
    n = arguments.length;
    s = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, o);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (s = (n < 3 ? r(s) : 3 < n ? r(e, i, s) : r(e, i)) || s);
    return 3 < n && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneCameraInputComponent = void 0;
const EntityComponent_1 = require("../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../Core/Entity/RegisterComponent");
SceneCameraBlendToTargetRotator_1 = require("./SceneCameraRotator/SceneCameraBlendToTargetRotator");
SceneCameraFollowTargetRotator_1 = require("./SceneCameraRotator/SceneCameraFollowTargetRotator");
SceneCameraInputRotator_1 = require("./SceneCameraRotator/SceneCameraInputRotator");
let SceneCameraInputComponent = class SceneCameraInputComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.cw0 = void 0;
        this.ZPr = void 0;
        this.p_v = void 0;
        this.v_v = void 0;
        this.y_v = void 0;
        this.S_v = void 0;
        this.M_v = void 0
    }
    get CameraModel()
    {
        return this.cw0
    }
    OnCreate(t)
    {
        return this.cw0 = t, !0
    }
    OnStart()
    {
        return this.ZPr = this.Entity.GetComponent(7);
        this.ZPr.Valid
    }
    OnEnd()
    {
        return this.E_v();
        this.y_v = void 0;
        this.S_v = void 0;
        this.M_v = void 0, !(this.ZPr = void 0)
    }
    OnTick(t)
    {
        var e, i, o;
        this.ZPr && (e = this.ZPr.CurSceneSubCamera; i = this.I_v(); this.T_v(e) && this.R_v(e), e) && i && (o = this.L_v()) && o.OnTick(e, i, t)
    }
    SetLookAtTarget(t, e)
    {
        var i;
        o = this.ZPr?.CurSceneSubCamera;
        r = this.I_v();
        o && r && (this.T_v(o) && this.R_v(o), (i = new SceneCameraBlendToTargetRotator_1.SceneCameraBlendToTargetRotator).InitFromLookAtTarget(o, r, t, e)) && this.w_v(i)
    }
    L_v()
    {
        if (this.v_v)
        {
            if (this.v_v.IsValid()) return this.v_v;
            this.v_v.OnDeactivate();
            this.v_v = void 0
        }
        if (this.p_v)
        {
            if (this.p_v.IsValid()) return this.p_v;
            this.p_v.OnDeactivate();
            this.p_v = void 0
        }
    }
    T_v(t)
    {
        return t !== this.y_v || t?.FixInputData !== this.S_v || t?.FollowConfig !== this.M_v
    }
    R_v(t)
    {
        this.E_v(), t && (t.CanAcceptInput && t.FixInputData ? (this.p_v = new SceneCameraInputRotator_1.SceneCameraInputRotator(t.FixInputData); this.p_v.OnActivate()) : t.FollowConfig && (this.p_v = new SceneCameraFollowTargetRotator_1.SceneCameraFollowTargetRotator(t.FollowConfig); this.p_v.OnActivate()));
        this.y_v = t;
        this.S_v = t?.FixInputData;
        this.M_v = t?.FollowConfig
    }
    w_v(t)
    {
        this.v_v && this.v_v.OnDeactivate();
        this.v_v = t;
        this.v_v.OnActivate()
    }
    E_v()
    {
        this.v_v && (this.v_v.OnDeactivate(); this.v_v = void 0);
        this.p_v && (this.p_v.OnDeactivate(); this.p_v = void 0)
    }
    I_v()
    {
        return this.CameraModel?.FightCamera?.LogicComponent
    }
    OnClear()
    {
        return !(this.cw0 = void 0)
    }
};
SceneCameraInputComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(379)], SceneCameraInputComponent);
exports.SceneCameraInputComponent = SceneCameraInputComponent;
//# sourceMappingURL=SceneCameraInputComponent.js.map
