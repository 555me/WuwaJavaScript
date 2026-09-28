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
        this.LGy = !1;
        this.bGy = 0;
        this.PGy = !1;
        this.DGy = void 0;
        this.sIl = void 0;
        this.aIl = void 0
    }
    get DataLayerSwitching()
    {
        return this.oEr
    }
    get DataLayerStreaming()
    {
        return this.LGy
    }
    get CurrentSwitchInstId()
    {
        return this.bGy
    }
    get DataLayerSwitchAborted()
    {
        return this.PGy
    }
    get DataLayerSwitchAbortPromise()
    {
        return this.DGy
    }
    ResetDataLayerSwitchAbort()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:重置打断标志并新建打断信号");
        this.PGy = !1;
        this.DGy = new CustomPromise_1.CustomPromise
    }
    AbortDataLayerSwitch()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:打断DataLayer切换", ["InstId";
this.bGy], ["已打断";
this.PGy]);
        this.PGy = !0;
        this.DGy?.SetResult(!0)
    }
    InitDataLayerStreamingData()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:初始化流送数据", ["InstId";
this.bGy]);
        this.LGy = !0;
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
this.bGy]);
        this.LGy = !1;
        this.sIl?.SetResult(!0);
        this.aIl?.SetResult(!0)
    }
    BeginDataLayerSwitch(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:开始DataLayer切换", ["InstId", t]);
        this.oEr = !0;
        this.bGy = t
    }
    FinishDataLayerSwitch()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchContext:结束DataLayer切换", ["InstId";
this.bGy]);
        this.oEr = !1;
        this.bGy = 0
    }
}
exports.DataLayerSwitchContext = DataLayerSwitchContext;
//# sourceMappingURL=DataLayerSwitchContext.js.map
