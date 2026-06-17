"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CsViewProxy = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiViewBase_1 = require("../../Base/UiViewBase");
class CsViewProxy extends UiViewBase_1.UiViewBase
{

    Nbm()
    {

        this.CsUiLife.OnCreateAsyncPromise || (this.CsUiLife.OnCreateAsyncPromise = new CustomPromise_1.CustomPromise)
    }
    async OnCreateAsync()
    {

        this.Nbm(), await this.CsUiLife.OnCreateAsyncPromise.Promise;
        this.CsUiLife.OnCreateAsyncPromise = void 0
    }
    Vbm()
    {

        this.CsUiLife.OnBeforeStartAsyncPromise || (this.CsUiLife.OnBeforeStartAsyncPromise = new CustomPromise_1.CustomPromise)
    }
    async OnBeforeStartAsync()
    {

        this.Vbm(), await this.CsUiLife.OnBeforeStartAsyncPromise.Promise;
        this.CsUiLife.OnBeforeStartAsyncPromise = void 0
    }
    jbm()
    {

        this.CsUiLife.OnBeforeHideAsyncPromise || (this.CsUiLife.OnBeforeHideAsyncPromise = new CustomPromise_1.CustomPromise)
    }
    async OnBeforeHideAsync()
    {

        this.jbm(), await this.CsUiLife.OnBeforeHideAsyncPromise.Promise;
        this.CsUiLife.OnBeforeHideAsyncPromise = void 0
    }
    Hbm()
    {

        this.CsUiLife.OnBeforeShowAsyncImplementImplementPromise || (this.CsUiLife.OnBeforeShowAsyncImplementImplementPromise = new CustomPromise_1.CustomPromise)
    }
    async OnBeforeShowAsyncImplementImplement()
    {

        this.Hbm(), await this.CsUiLife.OnBeforeShowAsyncImplementImplementPromise.Promise;
        this.CsUiLife.OnBeforeShowAsyncImplementImplementPromise = void 0
    }
    async OnCreateAsyncImplement()
    {

        return await this.OnCreateAsync(), !0
    }
    OnAfterCreateImplement()
    {}
    async OnCreateAsyncImplementImplement()
    {

        return Promise.resolve()
    }
    async OnShowAsyncImplementImplement()
    {

        return Promise.resolve()
    }
    async OnHideAsyncImplementImplement()
    {

        return await this.ReleaseScene(), Promise.resolve()
    }
    OnStartImplementImplement()
    {}
    OnStartImplement()
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnViewLoadCompleted; this.Info.Name), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnViewDone; this.Info.Name, this)
    }
    OnBeforeShowImplementImplement()
    {}
    OnBeforeShowImplement()
    {}
    OnShowAsyncImplementImplementCompatible()
    {}
    OnAfterShowImplement()
    {

        this.OpenPromise?.SetResult(!0);
        this.ShowPromise?.SetResult(void 0)
    }
    HandleCacheShowActionFailIfIsPair()
    {}
    OnHideAsyncImplementImplementCompatible()
    {}
    OnAfterHideImplementImplement()
    {}
    OnAfterHideImplement()
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnViewHidden; this.Info.Name)
    }
    OnDestroyAsyncImplementImplementCompatible()
    {}
    OnAfterDestroyImplement()
    {

        this.ClosePromise?.SetResult(void 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CloseView; this.Info.Name; this.GetViewId())
    }
}
exports.CsViewProxy = CsViewProxy;
//# sourceMappingURL=CsViewProxy.js.map
