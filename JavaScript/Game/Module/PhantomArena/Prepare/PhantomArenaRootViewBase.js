"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomArenaRootViewBase = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Stack_1 = require("../../../../Core/Container/Stack");
UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiMask_1 = require("../../../Ui/UiMask");
PhantomArenaViewManager_1 = require("../PhantomArenaViewManager");
class PhantomArenaRootViewBase extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.ViewModel = void 0;
        this.ActivityId = 0;
        this.ContentItem = void 0;
        this.DefaultChildViewName = void 0;
        this.OCu = new Stack_1.Stack;
        this.ViewMask = new UiMask_1.UiMask
    }
    OnBeforeCreate()
    {

        this.OnRegisterViewData();
        this.OnRegisterDefaultChildView()
    }
    async OnBeforeStartAsync()
    {

        var e;
        this.OnRegisterContentItem();
        this.DefaultChildViewName ? this.ContentItem ? (e = await this.qCu(this.DefaultChildViewName); this.OCu.Push(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 43, "未注册内容节点") : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 43, "未注册默认界面")
    }
    async OnShowAsyncImplementImplement()
    {

        await Promise.all([super.OnShowAsyncImplementImplement();
this.OCu.Peek().ShowAsync()])
    }
    async OnHideAsyncImplementImplement()
    {

        await Promise.all([super.OnHideAsyncImplementImplement();
this.OCu.Peek().HideAsync()])
    }
    async OnDestroyAsyncImplementImplement()
    {

        for (var e = []; 0 < this.OCu.Size;) e.push(this.OCu.Pop().DestroyAsync());
        await Promise.all(e), await super.OnDestroyAsyncImplementImplement()
    }
    async qCu(e)
    {

        var i = PhantomArenaViewManager_1.phantomArenaChildViewCreateInfo[e];
        s = new i[0];
        return s.ViewModel = this.ViewModel;
        s.RootView = this;
        s.ViewName = e;
        s.ActivityId = this.ActivityId, await s.CreateByResourceIdAsync(i[1]; this.ContentItem), s
    }
    OpenChildView(e)
    {

        var i = new UiAsyncTask_1.UiAsyncTask("PhantomArenaRootViewBase", async () =>
        {

            await this.OpenChildViewAsync(e)
        });
        this.RunAsyncTask(i)
    }
    async OpenChildViewAsync(e)
    {

        for (const t of this.OCu)
            if (t.ViewName === e) return;
        this.ViewMask.SetMask("PhantomArenaOpenChildView", !0);
        var i = this.OCu.Peek();
        s = await this.qCu(e);
        this.OCu.Push(s), await Promise.all([s.ShowAsync(), i?.HideAsync()]).finally(() =>
        {

            this.ViewMask.SetMask("PhantomArenaOpenChildView", !1)
        })
    }
    CloseCurChildView()
    {

        var e = new UiAsyncTask_1.UiAsyncTask("PhantomArenaRootViewBase", async () =>
        {

            await this.CloseCurChildViewAsync()
        });
        this.RunAsyncTask(e)
    }
    async CloseCurChildViewAsync()
    {

        if (this.OCu.Size < 2) return !1;
        this.ViewMask.SetMask("PhantomArenaCloseChildView", !0);
        var e = this.OCu.Pop();
        i = this.OCu.Peek();
        return await Promise.all([e.DestroyAsync();
i.ShowAsync()]).finally(() =>
        {

            this.ViewMask.SetMask("PhantomArenaCloseChildView", !1)
        }), !0
    }
    CloseChildView(e)
    {

        var i = new UiAsyncTask_1.UiAsyncTask("PhantomArenaRootViewBase", async () =>
        {

            await this.CloseChildViewAsync(e)
        });
        this.RunAsyncTask(i)
    }
    async CloseChildViewAsync(e)
    {

        return e !== this.OCu.Peek() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PhantomArena", 43, "要关闭的界面不是当前界面"), !1) : this.CloseCurChildViewAsync()
    }
    GetCurChildView()
    {

        return this.OCu.Peek()
    }
    Back()
    {

        1 < this.OCu.Size ? this.CloseCurChildView() : this.CloseMe()
    }
}
exports.PhantomArenaRootViewBase = PhantomArenaRootViewBase;
//# sourceMappingURL=PhantomArenaRootViewBase.js.map
