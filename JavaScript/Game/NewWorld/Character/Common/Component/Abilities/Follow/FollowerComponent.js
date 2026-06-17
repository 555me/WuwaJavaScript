"use strict";
var __decorate = this && this.__decorate || function (e, t, o, n) {
    var r, l = arguments.length,
        i = l < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, o, n);
    else
        for (var s = e.length - 1; 0 <= s; s--)(r = e[s]) && (i = (l < 3 ? r(i) : 3 < l ? r(t, o, i) : r(t, o)) ||
            i);
    return 3 < l && i && Object.defineProperty(t, o, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FollowerComponent = void 0;
const EntityComponent_1 = require("../../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../../Core/Entity/RegisterComponent");
let FollowerComponent = class FollowerComponent extends EntityComponent_1.EntityComponent {};
FollowerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(233)], FollowerComponent), exports
    .FollowerComponent = FollowerComponent;
//# sourceMappingURL=FollowerComponent.js.map
