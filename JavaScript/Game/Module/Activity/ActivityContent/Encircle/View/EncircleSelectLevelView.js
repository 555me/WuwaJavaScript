"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EncircleSelectLevelView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    ActivityEncircleController_1 = require("../ActivityEncircleController"),
    EncircleSelectLevelItemGrid_1 = require("./EncircleSelectLevelItemGrid");
class EncircleSelectLevelView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Xbg = [], this.Vgt = () => {
            this.CloseMe()
        }, this.pcr = () => {
            var e = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
            e && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e.LocalConfig.HelpId)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetTitle(MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew("Activity_107900002_Title") ?? ""), this.lqe
            .SetHelpBtnActive(!0), this.lqe.SetCloseCallBack(this.Vgt), this.lqe.SetHelpCallBack(this.pcr);
        var i = [];
        let r = 0;
        for (let e = 2; e <= 8; e++) {
            var t = new EncircleSelectLevelItemGrid_1.EncircleSelectLevelItemGrid,
                o = (t.SetIndex(r), this.GetItem(e));
            i.push(t.CreateThenShowByActorAsync(o.GetOwner())), r++, this.Xbg.push(t)
        }
        await Promise.all(i), this.FNu()
    }
    OnBeforeShow() {
        this.RefreshView()
    }
    RefreshView() {
        var i = [],
            e = ActivityEncircleController_1.ActivityEncircleController.ActivityId;
        for (const l of ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetEncircleGroups(e)) {
            var r = {
                GroupId: l.Id
            };
            i.push(r)
        }
        var t = i.length,
            o = this.Xbg.length;
        for (let e = 0; e < o; e++) e < t ? (this.Xbg[e].RefreshView(i[e]), this.Xbg[e].SetUiActive(!0)) : this
            .Xbg[e].SetUiActive(!1)
    }
    FNu() {
        var e = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
        if (e) {
            var i = ActivityEncircleController_1.ActivityEncircleController.ActivityId,
                i = ConfigManager_1.ConfigManager.ActivityEncircleConfig?.GetEncircleGroups(i);
            const r = e.GetCurrentGroup();
            if (0 !== r && i) {
                const t = this.GetScrollViewWithScrollbar(1),
                    o = r / i.length;
                o < 0 || t.OnLateUpdate.Bind(() => {
                    var e = 2 + r - 1,
                        e = this.GetItem(e);
                    t.SetScrollProgress(1 - o + .15), t.OnLateUpdate.Unbind(), ControllerHolder_1
                        .ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e, !0)
                })
            }
        }
    }
}
exports.EncircleSelectLevelView = EncircleSelectLevelView;
//# sourceMappingURL=EncircleSelectLevelView.js.map
