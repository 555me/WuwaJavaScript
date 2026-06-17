"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GridDelegate = void 0;
const Log_1 = require("../../../../Core/Common/Log");
class GridDelegate
{

    constructor(t, s)
    {

        this.Proxy = t;
        this.Actor = s;
        this.ac = 0;
        this.GridIndex = -1;
        this.Data = void 0;
        this.IsSelected = !1;
        this.ShowTime = 0;
        this.WaitOperation = 0;
        this.OnCreateCallBack = void 0;
        this.OnRefreshCallBack = void 0;
        this.OnClearCallBack = void 0
    }
    get IsBusy()
    {

        return 1 === this.ac || 3 === this.ac || 0 !== this.WaitOperation
    }
    Create()
    {

        0 !== this.ac ? Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateScrollView", 43, "[GridDelegate] [Create] 格子重复创建", ["State";
this.ac], ["GridIndex";
this.GridIndex]) : this.CreateInternalAsync()
    }
    async CreateInternalAsync()
    {

        this.ac = 1, await this.Proxy.CreateByActorAsync(this.Actor);
        this.ac = 2;
        this.OnCreate()
    }
    OnCreate()
    {

        this.OnCreateCallBack?.();
        0 === this.ShowTime && 2 !== this.WaitOperation && this.Proxy.SetUiActive(!0);
        1 === this.WaitOperation ? this.RefreshInternalAsync() : 2 === this.WaitOperation && this.ClearInternal()
    }
    Refresh()
    {

        1 !== this.WaitOperation && (this.ac < 2 || 3 === this.ac ? this.WaitOperation = 1 : this.RefreshInternalAsync())
    }
    async RefreshInternalAsync()
    {

        this.WaitOperation = 0;
        this.Data && (this.ac = 3; this.Proxy.RefreshAsync ? await this.Proxy.RefreshAsync(this.Data; this.IsSelected; this.GridIndex) : this.Proxy.Refresh && this.Proxy.Refresh(this.Data; this.IsSelected; this.GridIndex));
        this.ac = 4;
        this.OnRefresh()
    }
    OnRefresh()
    {

        this.OnRefreshCallBack?.();
        1 === this.ShowTime && 2 !== this.WaitOperation && this.Proxy.SetUiActive(!0);
        1 === this.WaitOperation && this.RefreshInternalAsync()
    }
    Clear()
    {

        2 !== this.WaitOperation && (this.ac < 2 || 3 === this.ac ? this.WaitOperation = 2 : this.ClearInternal())
    }
    ClearInternal()
    {

        this.WaitOperation = 0;
        this.Proxy.Clear();
        this.ac = 5;
        this.OnClear()
    }
    OnClear()
    {

        this.OnClearCallBack?.()
    }
}
exports.GridDelegate = GridDelegate;
//# sourceMappingURL=GridDelegate.js.map
