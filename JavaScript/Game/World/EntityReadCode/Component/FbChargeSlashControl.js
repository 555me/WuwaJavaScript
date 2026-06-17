"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbChargeSlashControl = void 0;
class FbChargeSlashControl
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.$u1 = !1;
        this.Wu1 = 0;
        this.Qu1 = !1;
        this.Ku1 = void 0
    }
    static Create(t)
    {

        if (t) return new FbChargeSlashControl(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get UpHeight()
    {

        return this.$u1 || (this.$u1 = !0; this.Wu1 = this.FbDataInternal.upHeight());
        this.Wu1
    }
    get UpCurvePath()
    {

        return this.Qu1 || (this.Qu1 = !0; this.Ku1 = this.FbDataInternal.upCurvePath());
        this.Ku1
    }
}
exports.FbChargeSlashControl = FbChargeSlashControl;
//# sourceMappingURL=FbChargeSlashControl.js.map
