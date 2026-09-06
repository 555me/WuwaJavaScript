"use strict";
var DecorationFollowerComponent_1;
__decorate = this && this.__decorate || function (e, o, t, r)
{
    var n;
    i = arguments.length;
    C = i < 3 ? o : null === r ? r = Object.getOwnPropertyDescriptor(o, t) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) C = Reflect.decorate(e, o, t, r);
    else
        for (var l = e.length - 1; 0 <= l; l--)(n = e[l]) && (C = (i < 3 ? n(C) : 3 < i ? n(o, t, C) : n(o, t)) || C);
    return 3 < i && C && Object.defineProperty(o, t, C), C
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DecorationFollowerComponent = void 0;
const EntityComponent_1 = require("../../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../../Core/Entity/RegisterComponent");
ChairFollowerConfig_1 = require("./ChairFollowerConfig");
DECORATION_CONFIG_FACTORY = {
    Chair: () => new ChairFollowerConfig_1.ChairFollowerConfig
};
let DecorationFollowerComponent = DecorationFollowerComponent_1 = class DecorationFollowerComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.HvS = void 0;
        this.CJt = void 0
    }
    get Type()
    {
        return this.HvS
    }
    get IsChair()
    {
        return "Chair" === this.HvS
    }
    get ChairConfig()
    {
        return this.CJt instanceof ChairFollowerConfig_1.ChairFollowerConfig ? this.CJt : void 0
    }
    get NeedExternalPerformanceControl()
    {
        return this.CJt?.NeedExternalPerformanceControl ?? !1
    }
    OnInitData(e)
    {
        e = (e.GetParam(DecorationFollowerComponent_1)?.[0])?.DecorationConfig;
        return this.HvS = e?.Type, e && (this.CJt = this.jvS(e)), !0
    }
    jvS(e)
    {
        var o = DECORATION_CONFIG_FACTORY[e.Type];
        if (o) return (o = o()).ApplyRawConfig(e), o
    }
    OnInit()
    {
        return this.CJt?.Load(() =>
        {});
        this.NeedExternalPerformanceControl && this.Entity?.GetComponent(150)?.SetPerformanceStateControlledExternally(!0), !0
    }
};
DecorationFollowerComponent = DecorationFollowerComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(391)], DecorationFollowerComponent);
exports.DecorationFollowerComponent = DecorationFollowerComponent;
//# sourceMappingURL=DecorationFollowerComponent.js.map
