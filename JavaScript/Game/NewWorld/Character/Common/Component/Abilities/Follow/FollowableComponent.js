"use strict";
var __decorate = this && this.__decorate || function (e, t, o, n) {
    var l, r = arguments.length,
        i = r < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, o, n);
    else
        for (var s = e.length - 1; 0 <= s; s--)(l = e[s]) && (i = (r < 3 ? l(i) : 3 < r ? l(t, o, i) : l(t, o)) ||
            i);
    return 3 < r && i && Object.defineProperty(t, o, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FollowableComponent = void 0;
const EntityComponent_1 = require("../../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../../Core/Entity/RegisterComponent");
let FollowableComponent = class FollowableComponent extends EntityComponent_1.EntityComponent {};
FollowableComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(236)], FollowableComponent), exports
    .FollowableComponent = FollowableComponent;
//# sourceMappingURL=FollowableComponent.js.map
