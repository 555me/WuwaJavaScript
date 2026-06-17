"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFunPlayPages = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class ActivityFunPlayPages extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.tPe = void 0, this.psd = 0, this.vsd = 0, this.ysd = void 0, this.Ssd = () =>
            new ActivityFunPlayPage, this.rHt = () => {
                this.psd - 1 < 0 || (this.psd--, this.I3e(), this.Msd(this.psd), this.tPe?.SelectGridProxy(this
                    .psd, !0))
            }, this.nHt = () => {
                var t = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
                t && (t = t.GetSharpComments(), this.psd + 1 > t.length - 1 || (this.psd++, this.I3e(), this
                    .Msd(this.psd), this.tPe?.SelectGridProxy(this.psd, !0)))
            }, this.Msd = t => {
                var i, s = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
                s && (i = s.GetSharpComments(), this.Esd(t, i.length), i = i[t], this.vsd = i.CommentId, this
                    .SetTextureByPath(i.RoleHeadPath, this.GetTexture(7)), LguiUtil_1.LguiUtil
                    .SetLocalTextNew(this.GetText(8), i.RoleName), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                        .GetText(9), i.Comment), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), i
                        .TimeTxt, s.GetFinishTime()), this.SetTextureByPath(i.PhotoPath, this.GetTexture(
                        12)))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [11, UE.UIHorizontalLayout],
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UITexture],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UIText],
            [12, UE.UITexture],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.rHt],
            [4, this.nHt]
        ]
    }
    OnStart() {
        this.HOe()
    }
    HOe() {
        this.tPe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11), this.Ssd)
    }
    Refresh(t) {
        var i = ModelManager_1.ModelManager.ActivityFunPlayModel.GetCurrentChallengeData();
        if (i) {
            const e = i.GetSharpComments();
            var s = e.length <= 0;
            if (this.GetItem(1)
                .SetUIActive(!s), this.GetItem(5)
                .SetUIActive(s), this.GetItem(6)
                .SetUIActive(!s), this.GetText(10)
                .SetUIActive(!s), this.GetItem(13)
                .SetUIActive(s), s) LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9),
                "Activity_105900001_Lock");
            else {
                const e = i.GetSharpComments();
                this.psd = t ? 0 : e.findIndex(t => t.CommentId === this.vsd), -1 === this.psd && (this.psd =
                    0), this.Msd(this.psd), this.RefreshPageDotLayout(e)
            }
        }
    }
    RefreshPageDotLayout(t) {
        this.GetHorizontalLayout(11)
            .RootUIComp.SetUIActive(1 < t.length), 1 < t.length && this.tPe?.RefreshByData(t, () => {
                this.tPe?.SelectGridProxy(this.psd, !0)
            })
    }
    Esd(t, i) {
        this.GetButton(3)
            .RootUIComp.SetUIActive(0 < t), this.GetButton(4)
            .RootUIComp.SetUIActive(t < i - 1)
    }
    SetParentSequence(t) {
        this.ysd = t
    }
    I3e() {
        this.ysd?.HasSequenceNameInPlaying("Switch1") && this.ysd?.StopSequenceByKey("Switch1", !1, !0), this
            .ysd?.PlaySequence("Switch1")
    }
}
exports.ActivityFunPlayPages = ActivityFunPlayPages;
class ActivityFunPlayPage extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    Refresh() {
        this.OnDeselected()
    }
    OnSelected() {
        this.GetItem(0)
            .SetUIActive(!0)
    }
    OnDeselected() {
        this.GetItem(0)
            .SetUIActive(!1)
    }
}
//# sourceMappingURL=ActivityFunPlayPages.js.map
