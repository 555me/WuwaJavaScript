"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingGameView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    GolemHackingGameProxy_1 = require("../GolemHackingGameProxy"),
    GolemHackingCodePanel_1 = require("./Item/GolemHackingCodePanel"),
    GolemHackingMatrixPanel_1 = require("./Item/GolemHackingMatrixPanel"),
    HELP_ID = 577;
class GolemHackingGameView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CloseCallback = void 0, this.Caption = void 0, this.Proxy = void 0, this
            .MatrixPanel = void 0, this.HackingPanel = void 0, this.IsMainLevel = !1, this.ActivityData =
            void 0, this.J2i = () => {
                var e = this.IsMainLevel ? 499 : 498,
                    e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(e);
                this.IsMainLevel || (e.IsEscViewTriggerCallBack = !1, e.FunctionMap.set(1, () => {
                    this.Proxy.Reset(), this.Proxy.LogReport(2, !1), this.Pz0(), this.Proxy
                        .FailCount = 0, this.Proxy.ResetCount = 0
                })), e.FunctionMap.set(2, () => {
                    ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController
                        .IsActivityOpen && (this.Proxy.FailCount++, this.Proxy.LogReport(3, !1)), this
                        .CloseCallback(this.IsMainLevel), this.CloseMe()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            }, this.Fcp = () => {
                this.CloseCallback(!0), this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            i = (this.IsMainLevel = e.IsMainLevel, this.CloseCallback = e.CloseCb, this.Proxy =
                new GolemHackingGameProxy_1.GolemHackingGameProxy(e.ConfigId), this.Proxy.Init(), this.Proxy
                .OnGameplaySuccessCallback = this.Fcp, this.Caption = new PopupCaptionItem_1.PopupCaptionItem(
                    this.GetItem(0)), this.Caption.SetCloseCallBack(this.J2i), this.Caption.SetHelpBtnActive(!
                0), this.Caption.SetHelpCallBack(() => {
                    ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
                }), []);
        this.MatrixPanel = new GolemHackingMatrixPanel_1.GolemHackingMatrixPanel(this.Proxy), i.push(this
                .MatrixPanel.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner())), this.HackingPanel = new GolemHackingCodePanel_1.GolemHackingCodePanel(this
                .Proxy), i.push(this.HackingPanel.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), this.ActivityData = ActivityControllerHolder_1.ActivityControllerHolder
            .GolemHackingController.GetActivityData(), this.ActivityData && this.ActivityData.SetCurrentId(e
                .ConfigId), await Promise.all(i)
    }
    OnBeforeDestroy() {
        this.ActivityData && this.ActivityData.SetCurrentId(void 0)
    }
    OnAfterShow() {
        this.Proxy.SetCanInteractive(!0)
    }
    OnTick(e) {
        this.MatrixPanel.OnTick(e)
    }
    Pz0() {
        var e, i, t, o, r = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController;
        r.IsActivityOpen && (e = TimeUtil_1.TimeUtil.GetServerTime(), r.ActivityOpenTime = e, o = r
            .CacheLevelId, i = r.GetActivityData()
            .GetLevelInfo(o), (t = new LogReportDefine_1.GolemHackingStartEvent)
            .i_id = o, t.i_type = r.CacheHardMode ? 2 : 1, t.s_trace_id = e.toString(), o = i.State ===
            Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished, t.i_first_pass = o ? 0 : 1,
            ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t))
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var i;
        if (2 === e.length && "Left_Col_Panel" === e[0]) return i = Number(e[1]), (i = this.MatrixPanel
            .GetVerticalPanelByIndex(i)) ? [i.GetRootItem(), i.GetRootItem()] : void 0;
        if (2 !== e.length || "Left_Item" !== e[0] && "New:Left_Item" !== e[0]) return 2 === e.length &&
            "Right_Row_Panel" === e[0] && (i = Number(e[1]), i = this.HackingPanel
                .GetHorizontalPanelByIndex(i)) ? [i.GetRootItem(), i.GetRootItem()] : void 0;
        var t = Number(e[1]),
            o = this.MatrixPanel.GetCodeButtonByIndex(t);
        if (o) switch (e[0]) {
            case "Left_Item":
                return [o.GetRootItem(), o.GetRootItem()];
            case "New:Left_Item":
                var r = this.MatrixPanel.GetCodeButtonNavListenerByIndex(t);
                if (r) return [o.GetRootItem(), r]
        }
    }
}
exports.GolemHackingGameView = GolemHackingGameView;
//# sourceMappingURL=GolemHackingGameView.js.map
