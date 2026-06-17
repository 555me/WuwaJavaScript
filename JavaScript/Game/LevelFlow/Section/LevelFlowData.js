"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowData = void 0;
const Log_1 = require("../../../Core/Common/Log");
class LevelFlowData
{

    constructor()
    {

        this.LTf = new Map;
        this.f7 = 0
    }
    Init()
    {}
    Register(e)
    {

        this.LTf.set(this.f7, e);
        this.f7++
    }
    GetSection(e)
    {

        var t = this.LTf.get(e);
        if (t) return t();
        Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, `LevelFlowSection index=${

e
} not registered.`)
    }
    GetCapacity()
    {

        return this.f7
    }
}
exports.LevelFlowData = LevelFlowData;
//# sourceMappingURL=LevelFlowData.js.map
