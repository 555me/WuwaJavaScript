"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballMainRootViewBase = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    Stack_1 = require("../../../../../../../Core/Container/Stack"),
    UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    UiMask_1 = require("../../../../../../Ui/UiMask"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    PinballViewDefine_1 = require("../../PinballViewDefine"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
class PinballMainRootViewBase extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ViewModel = void 0, this.ActivityId = 0, this.ContentItem = void 0, this
            .DefaultChildViewName = void 0, this.OCu = new Stack_1.Stack, this.ViewMask = new UiMask_1.UiMask
    }
    OnBeforeCreate() {
        this.OnRegisterViewData(), this.OnRegisterDefaultChildView()
    }
    async OnBeforeStartAsync() {
        var i;
        this.OnRegisterContentItem(), this.DefaultChildViewName ? this.ContentItem ? (i = await this.qCu(this
            .DefaultChildViewName), this.OCu.Push(i)) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "PinballBattle", 43, "未注册内容节点") : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 43,
            "未注册默认界面")
    }
    async OnShowAsyncImplementImplement() {
        await Promise.all([super.OnShowAsyncImplementImplement(), this.OCu.Peek()
            .ShowAsync()
        ])
    }
    async OnHideAsyncImplementImplement() {
        await Promise.all([super.OnHideAsyncImplementImplement(), this.OCu.Peek()
            .HideAsync()
        ])
    }
    async OnDestroyAsyncImplementImplement() {
        for (var i = []; 0 < this.OCu.Size;) i.push(this.OCu.Pop()
            .DestroyAsync());
        await Promise.all(i), await super.OnDestroyAsyncImplementImplement()
    }
    async qCu(i) {
        var e = PinballViewDefine_1.pinballMainChildViewCreateInfo[i],
            s = new e[0];
        return s.ViewModel = this.ViewModel, s.RootView = this, s.ViewName = i, s.ActivityId = this.ActivityId,
            await s.CreateByResourceIdAsync(e[1], this.ContentItem), s
    }
    OpenChildView(i) {
        var e = new UiAsyncTask_1.UiAsyncTask("PinballMainRootViewOpenChild", async () => {
            await this.OpenChildViewAsync(i)
        });
        this.RunAsyncTask(e)
    }
    async OpenChildViewAsync(i) {
        for (const t of this.OCu)
            if (t.ViewName === i) return;
        this.ViewMask.SetMask("PinballMainOpenChildView", !0);
        var e = this.OCu.Peek(),
            s = await this.qCu(i);
        this.OCu.Push(s), await Promise.all([s.ShowAsync(), e?.HideAsync()])
            .finally(() => {
                this.ViewMask.SetMask("PinballMainOpenChildView", !1)
            })
    }
    CloseCurChildView() {
        var i = new UiAsyncTask_1.UiAsyncTask("PinballMainRootViewCloseCurChild", async () => {
            await this.CloseCurChildViewAsync()
        });
        this.RunAsyncTask(i)
    }
    async CloseCurChildViewAsync() {
        this.ViewMask.SetMask("PinballMainCloseChildView", !0);
        var i = this.OCu.Pop(),
            e = this.OCu.Peek();
        return await Promise.all([i?.DestroyAsync(), e?.ShowAsync()])
            .finally(() => {
                this.ViewMask.SetMask("PinballMainCloseChildView", !1)
            }), !0
    }
    CloseChildView(i) {
        var e = new UiAsyncTask_1.UiAsyncTask("PinballMainRootViewCloseChild", async () => {
            await this.CloseChildViewAsync(i)
        });
        this.RunAsyncTask(e)
    }
    async CloseChildViewAsync(i) {
        return i !== this.OCu.Peek() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("PinballBattle", 43,
            "要关闭的界面不是当前界面"), !1) : this.CloseCurChildViewAsync()
    }
    GetChildViewStackNum() {
        return this.OCu.Size
    }
    GetCurChildView() {
        return this.OCu.Peek()
    }
    Back() {
        1 < this.OCu.Size ? this.CloseCurChildView() : this.OpenParam.IsFromInstanceDungeon ?
            ActivityControllerHolder_1.ActivityControllerHolder.PinballController?.OpenConfirmBackWorld() : this
            .CloseMe()
    }
    PlaySequenceByName(i) {
        this.UiViewSequence.StopSequenceByKey(i), this.UiViewSequence.PlaySequence(i)
    }
    async PlaySequenceByNameAsync(i) {
        await this.UiViewSequence.PlaySequenceAsync(i, new CustomPromise_1.CustomPromise)
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        if (0 !== this.OCu.Size) return this.GetCurChildView()
            .GetGuideUiItemAndUiItemForShowEx(i)
    }
}
exports.PinballMainRootViewBase = PinballMainRootViewBase;
//# sourceMappingURL=PinballMainRootViewBase.js.map
