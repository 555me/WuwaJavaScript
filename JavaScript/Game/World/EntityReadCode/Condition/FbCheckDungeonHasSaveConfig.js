"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FbCheckDungeonHasSaveConfig = void 0;
class FbCheckDungeonHasSaveConfig
{

    constructor(t)
    {

        this.FbDataInternal = t;
        this.u_h = !1;
        this.f8o = void 0;
        this.MMh = !1;
        this.EMh = 0;
        this.Tc1 = !1;
        this.bc1 = !1
    }
    static Create(t)
    {

        if (t) return new FbCheckDungeonHasSaveConfig(t)
    }
    get Type()
    {

        return this.u_h || (this.u_h = !0; this.f8o = this.FbDataInternal.type());
        this.f8o
    }
    get DungeonId()
    {

        return this.MMh || (this.MMh = !0; this.EMh = this.FbDataInternal.dungeonId());
        this.EMh
    }
    get IsHasSaveConfig()
    {

        return this.Tc1 || (this.Tc1 = !0; this.bc1 = this.FbDataInternal.isHasSaveConfig());
        this.bc1
    }
}
exports.FbCheckDungeonHasSaveConfig = FbCheckDungeonHasSaveConfig;
//# sourceMappingURL=FbCheckDungeonHasSaveConfig.js.map
