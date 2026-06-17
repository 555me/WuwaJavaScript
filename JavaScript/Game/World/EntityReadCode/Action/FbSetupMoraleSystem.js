"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbSetupMoraleSystem = void 0;
class FbSetupMoraleSystem
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.XR1 = !1;
        this.YR1 = 0;
        this.Wb1 = !1;
        this.Qb1 = !1
    }
    static Create(t)
    {

        if (t) return new FbSetupMoraleSystem(t)
    }
    get MoralePlayId()
    {

        return this.XR1 || (this.XR1 = !0; this.YR1 = this.FbDataInternal.moralePlayId());
        this.YR1
    }
    get IsOn()
    {

        return this.Wb1 || (this.Wb1 = !0; this.Qb1 = this.FbDataInternal.isOn());
        this.Qb1
    }
}
exports.FbSetupMoraleSystem = FbSetupMoraleSystem;
//# sourceMappingURL=FbSetupMoraleSystem.js.map
