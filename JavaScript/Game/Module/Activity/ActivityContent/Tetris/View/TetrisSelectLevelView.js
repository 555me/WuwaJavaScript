"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisSelectLevelItemGrid = exports.TetrisSelectLevelView = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../Ui/UiManager");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
ActivityTetrisController_1 = require("../Activity/ActivityTetrisController");
TetrisUtils_1 = require("../TetrisUtils");
TetrisSelectLevelItemDetailPanel_1 = require("./TetrisSelectLevelItemDetailPanel");
ANIM_ENDCOUNT = 15;
class TetrisSelectLevelView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.lqe = void 0;
        this.JhC = void 0;
        this.ExecuteCount = 1;
        this.Xqe = () =>
        {

            return new TetrisSelectLevelItemGrid
        };
        this.g3e = e =>
        {

            e.has(ActivityTetrisController_1.ActivityTetrisController.ActivityId) && ControllerHolder_1.ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView()
        };
        this.Vgt = () =>
        {

            UiManager_1.UiManager.CloseView("TetrisSelectLevelView")
        };
        this.pcr = () =>
        {

            var e = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData();
            e && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e.LocalConfig.HelpId)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIHorizontalLayout], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.JhC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.Xqe), await this.JhC.RefreshByDataAsync(ActivityTetrisController_1.ActivityTetrisController.GetAllLevelSelectData())
    }
    OnStart()
    {

        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetTitle(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("PrefabTextItem_3394563466_Text") ?? "");
        this.lqe.SetHelpBtnActive(!0);
        this.lqe.SetCloseCallBack(this.Vgt);
        this.lqe.SetHelpCallBack(this.pcr)
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose; this.g3e)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose; this.g3e)
    }
    OnBeforeShow()
    {

        this.JhC.RefreshByData(ActivityTetrisController_1.ActivityTetrisController.GetAllLevelSelectData());
        this.FNu()
    }
    FNu()
    {

        var r = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData();
        if (r)
        {

            var s = ActivityTetrisController_1.ActivityTetrisController.GetAllLevelSelectData();
            if (s && 0 !== s.length)
            {

                let t = 0;
                i = !1;
                for (let e = 0; e < s.length; e++)
                {

                    var n = s[e].ChallengeIds[0];
                    if (r.CheckChallengeIsOpen(n) && r.CheckPreChallengeComplete(n) && !r.CheckChallengeComplete(n))
                    {

                        t = e;
                        i = !0;
                        break
                    }
                }
                if (!i)
                    for (let e = 0; e < s.length; e++)
                    {

                        var o = s[e];
                        if (!(o.ChallengeIds.length <= 1))
                        {

                            o = o.ChallengeIds[1];
                            if (r.CheckChallengeIsOpen(o) && r.CheckPreChallengeComplete(o) && !r.CheckChallengeComplete(o))
                            {

                                t = e;
                                i = !0;
                                break
                            }
                        }
                    }
                if (!i)
                    for (let e = s.length - 1; 0 <= e; e--)
                    {

                        var l = s[e].ChallengeIds[0];
                        if (r.CheckChallengeIsOpen(l) && r.CheckPreChallengeComplete(l))
                        {

                            t = e;
                            break
                        }
                    }
                const a = t / s.length;
                if (!(isNaN(a) || s.length <= 1))
                {

                    const h = this.GetScrollViewWithScrollbar(1);
                    h.OnLateUpdate.Bind(() =>
                    {

                        if (this.ExecuteCount === ANIM_ENDCOUNT)
                        {

                            var e = 1 - a;
                            e = (.5 < e ? h.SetScrollProgress(e) : h.SetScrollProgress(e - .25), h.OnLateUpdate.Unbind(); this.JhC.GetLayoutItemByIndex(t));
                            if (!e) return;
                            this.ExecuteCount = ANIM_ENDCOUNT - 10, Info_1.Info.IsInGamepad() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(e.GetGridItem(), !0)
                        }
                        this.ExecuteCount++
                    })
                }
            }
        }
    }
}
exports.TetrisSelectLevelView = TetrisSelectLevelView;
class TetrisSelectLevelItemGrid extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.m_i = void 0;
        this.v3C = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.v3C = new TetrisSelectLevelItemDetailPanel_1.TetrisSelectLevelItemDetailPanel, await this.v3C.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())
    }
    Refresh(e, t, i)
    {

        var r = (this.m_i = e).ChallengeIds[0];
        s = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(r);
        n = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData();
        s && TetrisUtils_1.TetrisUtils.IsEggLevel(s) && n && !n.CheckPreChallengeComplete(r) ? this.RootItem?.SetUIActive(!1) : (this.RootItem?.SetUIActive(!0); this.PKt(); this.v3C.Refresh(e))
    }
    PKt()
    {

        this.m_i.GroupId % 2 == 0 ? (this.GetItem(2)?.SetUIActive(!1); this.GetItem(1)?.SetUIActive(!0)) : (this.GetItem(2)?.SetUIActive(!0); this.GetItem(1)?.SetUIActive(!1))
    }
    PlayAnim(e)
    {

        this.v3C.PlayAnim(e)
    }
    GetGridItem()
    {

        return this.GetItem(0)
    }
}
exports.TetrisSelectLevelItemGrid = TetrisSelectLevelItemGrid;
//# sourceMappingURL=TetrisSelectLevelView.js.map
