"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchEntityCreateSystem = void 0;
const FloroRanchEntityBase_1 = require("./FloroRanchEntityBase"),
    FloroRanchEntityDefine_1 = require("./FloroRanchEntityDefine");
class FloroRanchEntityCreateSystem {
    static CreateFloroRanchEntity(t) {
        var e = (0, FloroRanchEntityDefine_1.getFloroRanchEntityComponentDefine)(t.h5n),
            o = new FloroRanchEntityBase_1.FloroRanchEntityBase(t);
        for (const n of e.Components) o.AddComponent(n);
        return o.Init(), o.RefreshEntityData(t), o
    }
}
exports.FloroRanchEntityCreateSystem = FloroRanchEntityCreateSystem;
//# sourceMappingURL=FloroRanchEntityCreateSystem.js.map
