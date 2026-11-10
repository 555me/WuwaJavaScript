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
        this.luy = !1;
        this._uy = !1;
        this.uuy = !1
    }
    get IsInited()
    {
        return this.luy
    }
    get IsActive()
    {
        return this._uy
    }
    get IsDestroyed()
    {
        return this.uuy
    }
    Init(t)
    {
        this.uuy || this.luy || (this.Host = t; this.luy = !0; this.OnInit())
    }
    Activate()
    {
        !this.luy || this._uy || this.uuy || (this._uy = !0; this.OnActivate())
    }
    Deactivate()
    {
        this._uy && (this._uy = !1; this.OnDeactivate())
    }
    Tick(t)
    {
        this._uy && this.OnTick(t)
    }
    ModeChangeStart(t, s)
    {
        this._uy && this.OnModeChangeStart(t, s)
    }
    ModeChangeFinish(t, s)
    {
        this._uy && this.OnModeChangeFinish(t, s)
    }
    CharacterChanged(t)
    {
        this._uy && this.OnCharacterChanged(t)
    }
    Destroy()
    {
        this.uuy || (this._uy && this.Deactivate(); this.uuy = !0; this.OnDestroy(); this.Host = void 0)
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
