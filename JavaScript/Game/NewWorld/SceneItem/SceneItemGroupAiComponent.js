"use strict";
var __decorate = this && this.__decorate || function (e, t, o, n) {
    var r, i = arguments.length,
        p = i < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) p = Reflect.decorate(e, t, o, n);
    else
        for (var c = e.length - 1; 0 <= c; c--)(r = e[c]) && (p = (i < 3 ? r(p) : 3 < i ? r(t, o, p) : r(t, o)) ||
            p);
    return 3 < i && p && Object.defineProperty(t, o, p), p
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemGroupAiComponent = void 0;
const EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
let SceneItemGroupAiComponent = class SceneItemGroupAiComponent extends EntityComponent_1.EntityComponent {};
SceneItemGroupAiComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(292)], SceneItemGroupAiComponent),
    exports.SceneItemGroupAiComponent = SceneItemGroupAiComponent;
//# sourceMappingURL=SceneItemGroupAiComponent.js.map
