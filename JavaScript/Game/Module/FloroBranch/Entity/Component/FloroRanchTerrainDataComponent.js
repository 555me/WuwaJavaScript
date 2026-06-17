"use strict";
var __decorate = this && this.__decorate || function (e, o, n, t) {
    var r, a = arguments.length,
        c = a < 3 ? o : null === t ? t = Object.getOwnPropertyDescriptor(o, n) : t;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) c = Reflect.decorate(e, o, n, t);
    else
        for (var i = e.length - 1; 0 <= i; i--)(r = e[i]) && (c = (a < 3 ? r(c) : 3 < a ? r(o, n, c) : r(o, n)) ||
            c);
    return 3 < a && c && Object.defineProperty(o, n, c), c
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchTerrainDataComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchEntityDataBaseComponent_1 = require("./FloroRanchEntityDataBaseComponent");
let FloroRanchTerrainDataComponent = class FloroRanchTerrainDataComponent extends FloroRanchEntityDataBaseComponent_1
    .FloroRanchEntityDataBaseComponent {
        constructor() {
            super(...arguments), this.TerrainData = void 0
        }
        RefreshEntityData(e) {
            e.h5n !== Protocol_1.Aki.Protocol.dou.Proto_Terrain ? Log_1.Log.CheckError() && Log_1.Log.Error(
                "FloroRanchGamePlay", 58, "FloroRanchTerrainDataComponent刷新数据类型错误", ["EntityType", e.h5n]) : (
                e = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchTerrain(e.s5n), this.TerrainData =
                e)
        }
        Info() {
            return "Name:" + this.TerrainData.Name
        }
        DebugInfo() {
            return "" + this.TerrainData.Name
        }
    };
FloroRanchTerrainDataComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(2)],
    FloroRanchTerrainDataComponent), exports.FloroRanchTerrainDataComponent = FloroRanchTerrainDataComponent;
//# sourceMappingURL=FloroRanchTerrainDataComponent.js.map
