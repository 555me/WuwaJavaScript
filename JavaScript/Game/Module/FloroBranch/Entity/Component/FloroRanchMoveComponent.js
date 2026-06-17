"use strict";
var __decorate = this && this.__decorate || function (o, e, n, t) {
    var r, c = arguments.length,
        a = c < 3 ? e : null === t ? t = Object.getOwnPropertyDescriptor(e, n) : t;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(o, e, n, t);
    else
        for (var l = o.length - 1; 0 <= l; l--)(r = o[l]) && (a = (c < 3 ? r(a) : 3 < c ? r(e, n, a) : r(e, n)) ||
            a);
    return 3 < c && a && Object.defineProperty(e, n, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchMoveComponent = void 0;
const FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchEntityComponentBase_1 = require("./FloroRanchEntityComponentBase");
let FloroRanchMoveComponent = class FloroRanchMoveComponent extends FloroRanchEntityComponentBase_1
    .FloroRanchEntityComponentBase {};
FloroRanchMoveComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(5)],
    FloroRanchMoveComponent), exports.FloroRanchMoveComponent = FloroRanchMoveComponent;
//# sourceMappingURL=FloroRanchMoveComponent.js.map
