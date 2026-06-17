"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegisterAllAreaFunctionHandlers = void 0;
const AreaFunctionRegistry_1 = require("../AreaFunctionRegistry"),
    AirCurrentHandler_1 = require("./AirCurrentHandler");

function RegisterAllAreaFunctionHandlers() {
    (0, AreaFunctionRegistry_1.registerFunctionHandler)(new AirCurrentHandler_1.AirCurrentHandler)
}
exports.RegisterAllAreaFunctionHandlers = RegisterAllAreaFunctionHandlers;
//# sourceMappingURL=HandlerRegistration.js.map
