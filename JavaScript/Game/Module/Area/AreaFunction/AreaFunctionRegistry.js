"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.getFunctionHandler = exports.registerFunctionHandler = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ICommon_1 = require("../../../../UniverseEditor/Interface/ICommon"),
    handlerMap = new Map;

function registerFunctionHandler(e) {
    handlerMap.has(e.Type) ? Log_1.Log.CheckError() && Log_1.Log.Error("Area", 100,
        "AreaFunction Handler 重复注册 — 后注册被忽略", ["type", ICommon_1.EAreaFunctionType[e.Type]]) : handlerMap.set(e
        .Type, e)
}

function getFunctionHandler(e) {
    return handlerMap.get(e)
}
exports.registerFunctionHandler = registerFunctionHandler, exports.getFunctionHandler = getFunctionHandler;
//# sourceMappingURL=AreaFunctionRegistry.js.map
