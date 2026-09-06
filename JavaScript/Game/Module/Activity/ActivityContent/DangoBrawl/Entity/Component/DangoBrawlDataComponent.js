"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlDataComponent = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
ActivityGameplayComponentBase_1 = require("../../../../../ActivityGamePlay/ActivityGameplayEntity/Component/ActivityGameplayComponentBase");
class DangoBrawlDataComponent extends ActivityGameplayComponentBase_1.ActivityGameplayComponentBase
{
    constructor()
    {
        super(...arguments);
        this.QLv = void 0;
        this.gNv = void 0
    }
    get Data()
    {
        return this.QLv
    }
    get Uid()
    {
        return this.gNv
    }
    SetUid(t)
    {
        this.gNv = t
    }
    OnCreate(t)
    {
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "DangoBrawlDataComponent 缺少入参") : this.QLv = t
    }
    OnEnd()
    {
        this.QLv = void 0;
        this.gNv = void 0
    }
}
exports.DangoBrawlDataComponent = DangoBrawlDataComponent;
//# sourceMappingURL=DangoBrawlDataComponent.js.map
