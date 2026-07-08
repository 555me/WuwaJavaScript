"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerQuestView = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
BabelTowerController_1 = require("./BabelTowerController");
BabelTowerNormalQuestItem_1 = require("./BabelTowerNormalQuestItem");
BabelTowerQuestTabItem_1 = require("./BabelTowerQuestTabItem");
class BabelTowerQuestView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.Kec = void 0;
        this.Xec = void 0;
        this.b7t = 0;
        this.zec = [];
        this.Jec = [];
        this.Hno = [];
        this.ebl = void 0;
        this.C5e = () =>
        {
            var e = new BabelTowerQuestTabItem_1.BabelTowerQuestTabItem;
            return e.OnClickToggleCallBack = this.etc, e
        };
        this.ttc = () =>
        {
            return new BabelTowerNormalQuestItem_1.BabelTowerNormalQuestItem
        };
        this.etc = (e, t) =>
        {
            this.ebl?.SetToggleState(0);
            this.ebl = e;
            this.b7t = t;
            this.Og()
        };
        this.DMc = () =>
        {
            this.UMc();
            this.Og()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIScrollViewWithScrollbarComponent], [8, UE.UIItem]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BabelTowerRefreshQuestState; this.DMc)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BabelTowerRefreshQuestState; this.DMc)
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetHomeBtnShowState(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance());
        this.lqe.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.Kec = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.C5e);
        this.Xec = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.ttc)
    }
    OnStart()
    {
        var e;
        this.GetItem(5).SetUIActive(!1);
        for ([e] of BabelTowerController_1.BabelTowerController.GetBabelTowerData().NormalQuest)
        {
            var t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerNormalQuest(e);
            (ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(t.LevelId).IsDifficult ? this.Jec : this.zec).push(e)
        }
        this.UMc();
        this.Hno.push(0, 1);
        this.Kec?.RefreshByData(this.Hno, () =>
        {
            var t = this.Kec.GetScrollItemList().length;
            i = BabelTowerController_1.BabelTowerController.GetBabelTowerData();
            let r = !1;
            for (let e = 0; e < t; e++)
                if (i.GetQuestTabRedDot(this.Hno[e]))
                {
                    this.Kec?.GetScrollItemByIndex(e)?.SelectToggle();
                    r = !0;
                    break
                } r || this.Kec?.GetScrollItemByIndex(0)?.SelectToggle()
        })
    }
    OnBeforeShow()
    {
        this.Og(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshQuestState)
    }
    Og()
    {
        switch (this.b7t)
        {
            case 0:
            {
                this.GetScrollViewWithScrollbar(1).RootUIComp.SetUIActive(!0);
                const e = this.GetScrollViewWithScrollbar(1).Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass());
                this.Xec.RefreshByData(this.zec, () =>
                {
                    this.Xec.LateScrollTo(this.Xec.GetItemByIndex(0), () =>
                    {
                        e?.Play()
                    })
                })
            }
            break;
            case 1:
            {
                this.GetScrollViewWithScrollbar(1).RootUIComp.SetUIActive(!0);
                const t = this.GetScrollViewWithScrollbar(1).Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass());
                this.Xec.RefreshByData(this.Jec, () =>
                {
                    this.Xec.LateScrollTo(this.Xec.GetItemByIndex(0), () =>
                    {
                        t?.Play()
                    })
                })
            }
        }
    }
    UMc()
    {
        const i = BabelTowerController_1.BabelTowerController.GetBabelTowerData();
        this.zec.sort((e, t) =>
        {
            e = i.NormalQuest.get(e);
            e = e?.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish ? 0 : e?.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning ? 1 : 2;
            t = i.NormalQuest.get(t);
            return e - (t?.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish ? 0 : t?.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning ? 1 : 2)
        });
        this.Jec.sort((e, t) =>
        {
            e = i.NormalQuest.get(e);
            e = e?.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish ? 0 : e?.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning ? 1 : 2;
            t = i.NormalQuest.get(t);
            return e - (t?.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish ? 0 : t?.H6n === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning ? 1 : 2)
        })
    }
}
exports.BabelTowerQuestView = BabelTowerQuestView;
//# sourceMappingURL=BabelTowerQuestView.js.map
