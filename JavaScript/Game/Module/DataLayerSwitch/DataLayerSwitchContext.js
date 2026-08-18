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
        this.z1y = !1;
        this.J1y = 0;
        this.Z1y = !1;
        this.e_y = void 0;
        this.sIl = void 0;
        this.aIl = void 0
    }
    get DataLayerSwitching()
    {
        return this.oEr
    }
    get DataLayerStreaming()
    {
        return this.z1y
    }
    get CurrentSwitchInstId()
    {
        return this.J1y
    }
    get DataLayerSwitchAborted()
    {
        return this.Z1y
    }
    get DataLayerSwitchAbortPromise()
    {
        return this.e_y
    }
    ResetDataLayerSwitchAbort()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:重置打断标志并新建打断信号");
        this.Z1y = !1;
        this.e_y = new CustomPromise_1.CustomPromise
    }
    AbortDataLayerSwitch()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:打断DataLayer切换", ["InstId";
this.J1y], ["已打断";
this.Z1y]);
        this.Z1y = !0;
        this.e_y?.SetResult(!0)
    }
    InitDataLayerStreamingData()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:初始化流送数据", ["InstId";
this.J1y]);
        this.z1y = !0;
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
this.J1y]);
        this.z1y = !1;
        this.sIl?.SetResult(!0);
        this.aIl?.SetResult(!0)
    }
    BeginDataLayerSwitch(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:开始DataLayer切换", ["InstId", t]);
        this.oEr = !0;
        this.J1y = t
    }
    FinishDataLayerSwitch()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:结束DataLayer切换", ["InstId";
this.J1y]);
        this.oEr = !1;
        this.J1y = 0
    }
}
exports.DataLayerSwitchContext = DataLayerSwitchContext;
//# sourceMappingURL=DataLayerSwitchContext.js.map
