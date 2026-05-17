"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingGameView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    GolemHackingGameProxy_1 = require("../GolemHackingGameProxy"),
    GolemHackingCodePanel_1 = require("./Item/GolemHackingCodePanel"),
    GolemHackingMatrixPanel_1 = require("./Item/GolemHackingMatrixPanel"),
    HELP_ID = 577;
class GolemHackingGameView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CloseCallback = void 0, this.Caption = void 0, this.Proxy = void 0, this.MatrixPanel = void 0, this.HackingPanel = void 0, this.IsMainLevel = !1, this.J2i = () => {
            var i = this.IsMainLevel ? 499 : 498,
                i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(i);
            this.IsMainLevel || (i.IsEscViewTriggerCallBack = !1, i.FunctionMap.set(1, () => {
                this.Proxy.Reset()
            })), i.FunctionMap.set(2, () => {
                this.CloseCallback(this.IsMainLevel), this.CloseMe()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
        }, this.kup = () => {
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
        var i = this.OpenParam,
            i = (this.IsMainLevel = i.IsMainLevel, this.CloseCallback = i.CloseCb, this.Proxy = new GolemHackingGameProxy_1.GolemHackingGameProxy(i.ConfigId), this.Proxy.Init(), this.Proxy.OnGameplaySuccessCallback = this.kup, this.Caption = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.Caption.SetCloseCallBack(this.J2i), this.Caption.SetHelpBtnActive(!0), this.Caption.SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
            }), []);
        this.MatrixPanel = new GolemHackingMatrixPanel_1.GolemHackingMatrixPanel(this.Proxy), i.push(this.MatrixPanel.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())), this.HackingPanel = new GolemHackingCodePanel_1.GolemHackingCodePanel(this.Proxy), i.push(this.HackingPanel.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())), await Promise.all(i)
    }
    OnAfterShow() {
        this.Proxy.SetCanInteractive(!0)
    }
    OnTick(i) {
        this.MatrixPanel.OnTick(i)
    }
}
exports.GolemHackingGameView = GolemHackingGameView;
//# sourceMappingURL=GolemHackingGameView.js.map