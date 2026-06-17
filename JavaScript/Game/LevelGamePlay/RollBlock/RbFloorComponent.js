"use strict";
var __decorate = this && this.__decorate || function (e, o, t, n) {
    var r, s = arguments.length,
        i = s < 3 ? o : null === n ? n = Object.getOwnPropertyDescriptor(o, t) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, o, t, n);
    else
        for (var a = e.length - 1; 0 <= a; a--)(r = e[a]) && (i = (s < 3 ? r(i) : 3 < s ? r(o, t, i) : r(o, t)) ||
            i);
    return 3 < s && i && Object.defineProperty(o, t, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RbFloorComponent = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    SceneItemJigsawBaseComponent_1 = require("../../NewWorld/SceneItem/Jigsaw/SceneItemJigsawBaseComponent"),
    RbBaseComponent_1 = require("./RbBaseComponent");
let RbFloorComponent = class RbFloorComponent extends RbBaseComponent_1.RbBaseComponent {
    constructor() {
        super(...arguments), this.EIe = void 0
    }
    OnStart() {
        if (this.EIe = this.Entity.GetComponent(0), !this.EIe) return Log_1.Log.CheckError() && Log_1.Log.Error(
            "RollBlock", 31, "[RbItemComp] CreatureDataComp is null"), !1;
        var e = this.EIe?.RbFloorInfo?.gff;
        if (e)
            for (const o of e) this.OccupiedCellIndex.push(new SceneItemJigsawBaseComponent_1.JigsawIndex(o.iPs,
                o.rPs));
        return !0
    }
};
RbFloorComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(341)], RbFloorComponent), exports
    .RbFloorComponent = RbFloorComponent;
//# sourceMappingURL=RbFloorComponent.js.map
