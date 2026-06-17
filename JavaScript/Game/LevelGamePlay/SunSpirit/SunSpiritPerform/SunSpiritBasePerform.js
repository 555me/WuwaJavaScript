"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritBasePerform = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class SunSpiritBasePerform {
    constructor(r) {
        this.SunSpiritData = r
    }
    Init() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: 初始化Perform", ["PerformName", this
            .constructor.name
        ]);
        var r = this.OnInit();
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: 初始化Perform结束", ["PerformName", this
            .constructor.name
        ], ["Result", r]), r
    }
    OnInit() {
        return !0
    }
    Destroy() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: 销毁Perform", ["PerformName", this.constructor
            .name
        ]), this.OnDestroy(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: 销毁Perform结束", [
            "PerformName", this.constructor.name
        ])
    }
    OnDestroy() {}
}
exports.SunSpiritBasePerform = SunSpiritBasePerform;
//# sourceMappingURL=SunSpiritBasePerform.js.map
