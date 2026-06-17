"use strict";
var __decorate = this && this.__decorate || function (o, e, n, t) {
    var r, c = arguments.length,
        f = c < 3 ? e : null === t ? t = Object.getOwnPropertyDescriptor(e, n) : t;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) f = Reflect.decorate(o, e, n, t);
    else
        for (var a = o.length - 1; 0 <= a; a--)(r = o[a]) && (f = (c < 3 ? r(f) : 3 < c ? r(e, n, f) : r(e, n)) ||
            f);
    return 3 < c && f && Object.defineProperty(e, n, f), f
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchBuffComponent = void 0;
const FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchEntityComponentBase_1 = require("./FloroRanchEntityComponentBase");
let FloroRanchBuffComponent = class FloroRanchBuffComponent extends FloroRanchEntityComponentBase_1
    .FloroRanchEntityComponentBase {
        async ShowAddBuff(o) {}
    };
FloroRanchBuffComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(13)],
    FloroRanchBuffComponent), exports.FloroRanchBuffComponent = FloroRanchBuffComponent;
//# sourceMappingURL=FloroRanchBuffComponent.js.map
