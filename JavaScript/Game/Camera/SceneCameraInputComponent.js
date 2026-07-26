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
        this.vav = void 0;
        this.yav = void 0;
        this.Sav = void 0;
        this.Mav = void 0;
        this.Eav = void 0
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
        return this.Iav();
        this.Sav = void 0;
        this.Mav = void 0;
        this.Eav = void 0, !(this.ZPr = void 0)
    }
    OnTick(t)
    {
        var e, i, o;
        this.ZPr && (e = this.ZPr.CurSceneSubCamera; i = this.Tav(); this.Rav(e) && this.Lav(e), e) && i && (o = this.wav()) && o.OnTick(e, i, t)
    }
    SetLookAtTarget(t, e)
    {
        var i;
        o = this.ZPr?.CurSceneSubCamera;
        r = this.Tav();
        o && r && (this.Rav(o) && this.Lav(o), (i = new SceneCameraBlendToTargetRotator_1.SceneCameraBlendToTargetRotator).InitFromLookAtTarget(o, r, t, e)) && this.bav(i)
    }
    wav()
    {
        if (this.yav)
        {
            if (this.yav.IsValid()) return this.yav;
            this.yav.OnDeactivate();
            this.yav = void 0
        }
        if (this.vav)
        {
            if (this.vav.IsValid()) return this.vav;
            this.vav.OnDeactivate();
            this.vav = void 0
        }
    }
    Rav(t)
    {
        return t !== this.Sav || t?.FixInputData !== this.Mav || t?.FollowConfig !== this.Eav
    }
    Lav(t)
    {
        this.Iav(), t && (t.CanAcceptInput && t.FixInputData ? (this.vav = new SceneCameraInputRotator_1.SceneCameraInputRotator(t.FixInputData); this.vav.OnActivate()) : t.FollowConfig && (this.vav = new SceneCameraFollowTargetRotator_1.SceneCameraFollowTargetRotator(t.FollowConfig); this.vav.OnActivate()));
        this.Sav = t;
        this.Mav = t?.FixInputData;
        this.Eav = t?.FollowConfig
    }
    bav(t)
    {
        this.yav && this.yav.OnDeactivate();
        this.yav = t;
        this.yav.OnActivate()
    }
    Iav()
    {
        this.yav && (this.yav.OnDeactivate(); this.yav = void 0);
        this.vav && (this.vav.OnDeactivate(); this.vav = void 0)
    }
    Tav()
    {
        return this.CameraModel?.FightCamera?.LogicComponent
    }
    OnClear()
    {
        return !(this.cw0 = void 0)
    }
};
SceneCameraInputComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(371)], SceneCameraInputComponent);
exports.SceneCameraInputComponent = SceneCameraInputComponent;
//# sourceMappingURL=SceneCameraInputComponent.js.map
