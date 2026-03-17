"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisSelectLevelItemGrid = exports.TetrisSelectLevelView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    ActivityTetrisController_1 = require("../Activity/ActivityTetrisController"),
    TerisDefine_1 = require("../TerisDefine"),
    TetrisSelectLevelItemDetailPanel_1 = require("./TetrisSelectLevelItemDetailPanel"),
    ANIM_ENDCOUNT = 15;
class TetrisSelectLevelView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.caC = void 0, this.ExecuteCount = 1, this.Xqe = () => {
            return new TetrisSelectLevelItemGrid
        }, this.Vgt = () => {
            UiManager_1.UiManager.CloseView("TetrisSelectLevelView")
        }, this.pcr = () => {
            var e = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData();
            e && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e.LocalConfig.HelpId)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.caC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.Xqe), await this.caC.RefreshByDataAsync(ActivityTetrisController_1.ActivityTetrisController.GetAllLevelSelectData())
    }
    OnStart() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetTitle(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("PrefabTextItem_3394563466_Text") ?? ""), this.lqe.SetHelpBtnActive(!0), this.lqe.SetCloseCallBack(this.Vgt), this.lqe.SetHelpCallBack(this.pcr)
    }
    OnAddEventListener() {}
    OnRemoveEventListener() {}
    OnBeforeShow() {
        this.caC.RefreshByData(ActivityTetrisController_1.ActivityTetrisController.GetAllLevelSelectData()), this.FNu(), this.caC.GetLayoutItemList().forEach((e, t) => {
            TimerSystem_1.TimerSystem.Delay(() => {
                e.PlayAnim("Start")
            }, TerisDefine_1.TETRIS_CELL_START_TIME * (t + 1))
        })
    }
    FNu() {
        var r = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData();
        if (r) {
            var s = ActivityTetrisController_1.ActivityTetrisController.GetAllLevelSelectData();
            if (s && 0 !== s.length) {
                let t = 0,
                    i = !1;
                for (let e = 0; e < s.length; e++) {
                    var o = s[e].ChallengeIds[0];
                    if (r.CheckChallengeIsOpen(o) && r.CheckPreChallengeComplete(o) && !r.CheckChallengeComplete(o)) {
                        t = e, i = !0;
                        break
                    }
                }
                if (!i)
                    for (let e = 0; e < s.length; e++) {
                        var n = s[e];
                        if (!(n.ChallengeIds.length <= 1)) {
                            n = n.ChallengeIds[1];
                            if (r.CheckChallengeIsOpen(n) && r.CheckPreChallengeComplete(n) && !r.CheckChallengeComplete(n)) {
                                t = e, i = !0;
                                break
                            }
                        }
                    }
                const l = (t = i ? t : s.length - 1) / s.length;
                if (!(isNaN(l) || s.length <= 1)) {
                    const a = this.GetScrollViewWithScrollbar(1);
                    a.OnLateUpdate.Bind(() => {
                        if (this.ExecuteCount === ANIM_ENDCOUNT) {
                            var e = 1 - l,
                                e = (.5 < e ? a.SetScrollProgress(e) : a.SetScrollProgress(e - .25), a.OnLateUpdate.Unbind(), this.caC.GetLayoutItemByIndex(t));
                            if (!e) return;
                            ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e.GetGridItem(), !0)
                        }
                        this.ExecuteCount++
                    })
                }
            }
        }
    }
}
exports.TetrisSelectLevelView = TetrisSelectLevelView;
class TetrisSelectLevelItemGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.m_i = void 0, this.fEC = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.fEC = new TetrisSelectLevelItemDetailPanel_1.TetrisSelectLevelItemDetailPanel, await this.fEC.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    Refresh(e, t, i) {
        this.m_i = e, this.PKt(), this.fEC.Refresh(e)
    }
    PKt() {
        this.m_i.GroupId % 2 == 0 ? (this.GetItem(2)?.SetUIActive(!1), this.GetItem(1)?.SetUIActive(!0)) : (this.GetItem(2)?.SetUIActive(!0), this.GetItem(1)?.SetUIActive(!1))
    }
    PlayAnim(e) {
        this.fEC.PlayAnim(e)
    }
    GetGridItem() {
        return this.GetItem(0)
    }
}
exports.TetrisSelectLevelItemGrid = TetrisSelectLevelItemGrid;
//# sourceMappingURL=TetrisSelectLevelView.js.map