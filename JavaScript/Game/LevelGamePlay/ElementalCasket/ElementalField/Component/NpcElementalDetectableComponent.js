"use strict";
var __decorate = this && this.__decorate || function (e, t, n, o)
{
    var l;
    c = arguments.length;
    a = c < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, n) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, n, o);
    else
        for (var r = e.length - 1; 0 <= r; r--)(l = e[r]) && (a = (c < 3 ? l(a) : 3 < c ? l(t, n, a) : l(t, n)) || a);
    return 3 < c && a && Object.defineProperty(t, n, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcElementalDetectableComponent = void 0;
const RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
BaseElementalDetectableComponent_1 = require("./BaseElementalDetectableComponent");
let NpcElementalDetectableComponent = class NpcElementalDetectableComponent extends BaseElementalDetectableComponent_1.BaseElementalDetectableComponent
{};
NpcElementalDetectableComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(386)], NpcElementalDetectableComponent);
exports.NpcElementalDetectableComponent = NpcElementalDetectableComponent;
//# sourceMappingURL=NpcElementalDetectableComponent.js.map
