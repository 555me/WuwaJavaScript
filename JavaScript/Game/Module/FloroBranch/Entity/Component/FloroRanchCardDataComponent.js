"use strict";
var __decorate = this && this.__decorate || function (o, e, t, a) {
    var n, r = arguments.length,
        i = r < 3 ? e : null === a ? a = Object.getOwnPropertyDescriptor(e, t) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(o, e, t, a);
    else
        for (var l = o.length - 1; 0 <= l; l--)(n = o[l]) && (i = (r < 3 ? n(i) : 3 < r ? n(e, t, i) : n(e, t)) ||
            i);
    return 3 < r && i && Object.defineProperty(e, t, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchCardDataComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchEvolveData_1 = require("../../Data/FloroRanchEvolveData"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchEntityDataBaseComponent_1 = require("./FloroRanchEntityDataBaseComponent");
let FloroRanchCardDataComponent = class FloroRanchCardDataComponent extends FloroRanchEntityDataBaseComponent_1
    .FloroRanchEntityDataBaseComponent {
        constructor() {
            super(...arguments), this.CardData = void 0, this.EvolveData = void 0
        }
        RefreshEntityData(o) {
            var e;
            o.h5n !== Protocol_1.Aki.Protocol.dou.hxs ? Log_1.Log.CheckError() && Log_1.Log.Error(
                "FloroRanchGamePlay", 58, "FloroRanchCardDataComponent刷新数据类型错误", ["EntityType", o.h5n]) : (e =
                ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchCardData(o.s5n), this.CardData = e,
                this.RefreshEvolveData(o.rRu))
        }
        RefreshEvolveData(o) {
            this.EvolveData ? this.EvolveData.Refresh(o) : o && (this.EvolveData = new FloroRanchEvolveData_1
                .FloroRanchEvolveData(o))
        }
        EvolveDataValid() {
            return void 0 !== this.EvolveData && this.EvolveData.IsValid
        }
        Info() {
            return this.CardData.Id + ":" + this.CardData.Name
        }
        DebugInfo() {
            return this.CardData.Id + ":" + this.CardData.Name
        }
    };
FloroRanchCardDataComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(1)],
    FloroRanchCardDataComponent), exports.FloroRanchCardDataComponent = FloroRanchCardDataComponent;
//# sourceMappingURL=FloroRanchCardDataComponent.js.map
