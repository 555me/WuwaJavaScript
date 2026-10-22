"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DataLayerSwitchContext = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
class DataLayerSwitchContext
{
    constructor()
    {
        this.oEr = !1;
        this.OVy = !1;
        this.FVy = 0;
        this.NVy = !1;
        this.VVy = void 0;
        this.sIl = void 0;
        this.aIl = void 0
    }
    get DataLayerSwitching()
    {
        return this.oEr
    }
    get DataLayerStreaming()
    {
        return this.OVy
    }
    get CurrentSwitchInstId()
    {
        return this.FVy
    }
    get DataLayerSwitchAborted()
    {
        return this.NVy
    }
    get DataLayerSwitchAbortPromise()
    {
        return this.VVy
    }
    ResetDataLayerSwitchAbort()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:重置打断标志并新建打断信号");
        this.NVy = !1;
        this.VVy = new CustomPromise_1.CustomPromise
    }
    AbortDataLayerSwitch()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:打断DataLayer切换", ["InstId";
this.FVy], ["已打断";
this.NVy]);
        this.NVy = !0;
        this.VVy?.SetResult(!0)
    }
    InitDataLayerStreamingData()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:初始化流送数据", ["InstId";
this.FVy]);
        this.OVy = !0;
        this.sIl = new CustomPromise_1.CustomPromise;
        this.aIl = new CustomPromise_1.CustomPromise
    }
    get DataLayerChangeVoxelPromise()
    {
        return this.sIl
    }
    get DataLayerChangeStreamingPromise()
    {
        return this.aIl
    }
    ClearDataLayerStreamingData()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:清理流送数据", ["InstId";
this.FVy]);
        this.OVy = !1;
        this.sIl?.SetResult(!0);
        this.aIl?.SetResult(!0)
    }
    BeginDataLayerSwitch(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:开始DataLayer切换", ["InstId", t]);
        this.oEr = !0;
        this.FVy = t
    }
    FinishDataLayerSwitch()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:结束DataLayer切换", ["InstId";
this.FVy]);
        this.oEr = !1;
        this.FVy = 0
    }
}
exports.DataLayerSwitchContext = DataLayerSwitchContext;
//# sourceMappingURL=DataLayerSwitchContext.js.map
