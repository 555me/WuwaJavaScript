"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SeekTraceJoystickInput = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
PRESS_THRESHOLD = .7;
RELEASE_THRESHOLD = .2;
FIRST_PRESS_INTERVAL = 500;
REPEAT_PRESS_INTERVAL = 100;
RELEASE_INTERVAL = 100;
class SeekTraceJoystickInput
{

    constructor()
    {

        this.Fdd = 0;
        this.Ndd = 0;
        this.Vdd = 0;
        this.bwo = 0;
        this.Bwo = 0;
        this.Gwo = void 0;
        this.cz = Vector_1.Vector.Create();
        this.wut = !1;
        this.jdd = 0;
        this.cd_ = !1;
        this.Hdd = void 0
    }
    RegisterMovePress(t)
    {

        this.Hdd = t
    }
    MoveAxisInput(t, s)
    {

        1 === t || 2 === t ? this.Ndd = s : this.Fdd = s
    }
    Tick(t)
    {

        this._d_(t);
        this.cd_ && this.Dwo(this.jdd, t)
    }
    _d_(t)
    {

        var s, i;
        this.cd_ || (s = this.Ndd; i = this.Fdd; this.Mwo(i) && this.Mwo(s) && !this.wut) || (this.Swo(i) && this.Swo(s) && this.wut ? (this.wut = !1; this.Vdd = 0; this.Bwo = 0) : (this.Lwo(i, s); this.Dwo(this.Vdd, t); this.wut = !0))
    }
    Lwo(s, i)
    {

        var h = this.Mwo(s);
        e = this.Mwo(i);
        if (!h || !e)
        {

            let t = 3;
            this.cz.Set(h ? 0 : s, e ? 0 : i, 0);
            h = Vector_1.Vector.GetAngleByVector2D(this.cz); -
            143 <= h && h < -37 ? t = 2 : -37 <= h && h < 37 ? t = 4 : 37 <= h && h < 143 && (t = 1), t !== this.Vdd && (this.Vdd = t; this.Bwo = 0; this.bwo = FIRST_PRESS_INTERVAL; this.Gwo = 1; this.Hdd?.(t))
        }
    }
    Mwo(t)
    {

        return Math.abs(t) < PRESS_THRESHOLD
    }
    Swo(t)
    {

        return Math.abs(t) < RELEASE_THRESHOLD
    }
    Dwo(t, s)
    {

        0 !== t && (this.Bwo += s; 0 === this.Gwo ? this.Bwo > RELEASE_INTERVAL && (this.Bwo -= RELEASE_INTERVAL; this.bwo = REPEAT_PRESS_INTERVAL; this.Gwo = 1; this.Hdd?.(t)) : 1 === this.Gwo && this.Bwo > this.bwo && (this.Bwo -= this.bwo; this.Gwo = 0))
    }
    MoveActionInput(t, s)
    {

        this.wut || 0 !== this.jdd && this.jdd !== t || (s ? (this.jdd = t; this.cd_ = !0; this.Gwo = 1; this.Bwo = 0; this.bwo = FIRST_PRESS_INTERVAL; this.Hdd?.(t)) : (this.jdd = 0; this.cd_ = !1; this.Gwo = 0))
    }
    ResetMoveActionInput()
    {

        0 !== this.jdd && (this.jdd = 0; this.cd_ = !1; this.Gwo = 0)
    }
}
exports.SeekTraceJoystickInput = SeekTraceJoystickInput;
//# sourceMappingURL=SeekTraceJoystickInput.js.map
