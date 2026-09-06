"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraComponentBase = void 0;
class PhotoCameraComponentBase
{
    constructor()
    {
        this.Host = void 0;
        this.l1y = !1;
        this._1y = !1;
        this.u1y = !1
    }
    get IsInited()
    {
        return this.l1y
    }
    get IsActive()
    {
        return this._1y
    }
    get IsDestroyed()
    {
        return this.u1y
    }
    Init(t)
    {
        this.u1y || this.l1y || (this.Host = t; this.l1y = !0; this.OnInit())
    }
    Activate()
    {
        !this.l1y || this._1y || this.u1y || (this._1y = !0; this.OnActivate())
    }
    Deactivate()
    {
        this._1y && (this._1y = !1; this.OnDeactivate())
    }
    Tick(t)
    {
        this._1y && this.OnTick(t)
    }
    ModeChangeStart(t, s)
    {
        this._1y && this.OnModeChangeStart(t, s)
    }
    ModeChangeFinish(t, s)
    {
        this._1y && this.OnModeChangeFinish(t, s)
    }
    CharacterChanged(t)
    {
        this._1y && this.OnCharacterChanged(t)
    }
    Destroy()
    {
        this.u1y || (this._1y && this.Deactivate(); this.u1y = !0; this.OnDestroy(); this.Host = void 0)
    }
    OnInit()
    {}
    OnActivate()
    {}
    OnDeactivate()
    {}
    OnTick(t)
    {}
    OnModeChangeStart(t, s)
    {}
    OnModeChangeFinish(t, s)
    {}
    OnCharacterChanged(t)
    {}
    OnDestroy()
    {}
}(exports.PhotoCameraComponentBase = PhotoCameraComponentBase).Id = -1;
//# sourceMappingURL=PhotoCameraComponentBase.js.map
