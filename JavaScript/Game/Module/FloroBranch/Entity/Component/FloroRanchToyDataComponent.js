"use strict";
var __decorate = this && this.__decorate || function(o, e, t, n) {
    var a, r = arguments.length,
        c = r < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, t) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) c = Reflect.decorate(o, e, t, n);
    else
        for (var l = o.length - 1; 0 <= l; l--)(a = o[l]) && (c = (r < 3 ? a(c) : 3 < r ? a(e, t, c) : a(e, t)) || c);
    return 3 < r && c && Object.defineProperty(e, t, c), c
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchToyDataComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchEntityDataBaseComponent_1 = require("./FloroRanchEntityDataBaseComponent");
let FloroRanchToyDataComponent = class FloroRanchToyDataComponent extends FloroRanchEntityDataBaseComponent_1.FloroRanchEntityDataBaseComponent {
    constructor() {
        super(...arguments), this.ToyData = void 0
    }
    RefreshEntityData(o) {
        var e;
        o.h5n !== Protocol_1.Aki.Protocol.dou.Edu ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, "FloroRanchToyDataComponent刷新数据类型错误", ["EntityType", o.h5n]) : void 0 !== (e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData()) && (e = e.GetFloroRanchToyData(o.s5n), this.ToyData = e)
    }
    Info() {
        return "Name:" + this.ToyData.Name
    }
    DebugInfo() {
        return this.ToyData.Id + ":" + this.ToyData.Name
    }
};
FloroRanchToyDataComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(3)], FloroRanchToyDataComponent), exports.FloroRanchToyDataComponent = FloroRanchToyDataComponent;
//# sourceMappingURL=FloroRanchToyDataComponent.js.map