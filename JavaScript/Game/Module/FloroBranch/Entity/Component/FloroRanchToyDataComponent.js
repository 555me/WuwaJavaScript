"use strict";
var __decorate = this && this.__decorate || function (o, e, t, n) {
    var r, a = arguments.length,
        i = a < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, t) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(o, e, t, n);
    else
        for (var l = o.length - 1; 0 <= l; l--)(r = o[l]) && (i = (a < 3 ? r(i) : 3 < a ? r(e, t, i) : r(e, t)) ||
            i);
    return 3 < a && i && Object.defineProperty(e, t, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchToyDataComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchEntityDataBaseComponent_1 = require("./FloroRanchEntityDataBaseComponent");
let FloroRanchToyDataComponent = class FloroRanchToyDataComponent extends FloroRanchEntityDataBaseComponent_1
    .FloroRanchEntityDataBaseComponent {
        constructor() {
            super(...arguments), this.ToyData = void 0, this.Level = 0
        }
        RefreshEntityData(o) {
            var e;
            o.h5n !== Protocol_1.Aki.Protocol.dou.Edu ? Log_1.Log.CheckError() && Log_1.Log.Error(
                "FloroRanchGamePlay", 58, "FloroRanchToyDataComponent刷新数据类型错误", ["EntityType", o.h5n]) : (e =
                ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchToyData(o.s5n), this.ToyData = e, this
                .Level = Number(MathUtils_1.MathUtils.LongToBigInt(o.qCp)))
        }
        RefreshLevel(o) {
            this.Level = o
        }
        Info() {
            return "Name:" + this.ToyData.Name
        }
        DebugInfo() {
            return this.ToyData.Id + ":" + this.ToyData.Name
        }
    };
FloroRanchToyDataComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(3)],
    FloroRanchToyDataComponent), exports.FloroRanchToyDataComponent = FloroRanchToyDataComponent;
//# sourceMappingURL=FloroRanchToyDataComponent.js.map
