"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWuLogisticsMissionView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    WuWuLogisticsInfoItem_1 = require("./WuWuLogisticsInfoItem"),
    WuWuLogisticsMissionItem_1 = require("./WuWuLogisticsMissionItem"),
    WuWuLogisticsPackItem_1 = require("./WuWuLogisticsPackItem"),
    WuWuLogisticsRewardPreviewPanel_1 = require("./WuWuLogisticsRewardPreviewPanel");
class WuWuLogisticsMissionView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.lqe = void 0, this.tJC = void 0, this.iJC = void 0, this.rJC = void 0, this.oJC = void 0, this.nJC = 1, this.sJC = () => {
            var i = new WuWuLogisticsPackItem_1.WuWuLogisticsPackItem;
            return i.SetClickCallback(this.aJC), i
        }, this.nKC = () => {
            var i = new WuWuLogisticsMissionItem_1.WuWuLogisticsMissionItem;
            return i.SetClickCallback(this.hJC), i
        }, this.lJC = () => new WuWuLogisticsInfoItem_1.WuWuLogisticsInfoItem, this.aJC = i => {
            this.nJC = i, this._JC()
        }, this.hJC = i => {
            ActivityControllerHolder_1.ActivityControllerHolder.WuWuLogisticsActivityController?.RequestTaskReward([i])
        }, this._JC = () => {
            this.uJC(), this.cJC(), this.dJC(), this.mJC()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.oJC = new WuWuLogisticsRewardPreviewPanel_1.WuWuLogisticsRewardPreviewPanel;
        var i = this.GetItem(9).GetOwner();
        await this.oJC.CreateThenShowByActorAsync(i)
    }
    OnStart() {
        this.zDn(), this.tJC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.sJC), this.iJC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(4), this.nKC), this.rJC = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7), this.lJC)
    }
    OnBeforeShow() {
        this.Data = ActivityControllerHolder_1.ActivityControllerHolder.WuWuLogisticsActivityController.GetActivityData(), this.lqe?.SetTitle(this.Data?.GetTitle()), this.nJC = this.Data?.GetDefaultOpenPackCfgId(), this._JC()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WuWuLogisticsTaskUpdate, this._JC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WuWuLogisticsTaskUpdate, this._JC)
    }
    zDn() {
        var i = this.GetItem(0);
        i && (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(i), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.lqe.SetHelpCallBack(() => {
            this.Data && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.Data.LocalConfig.HelpId)
        }), this.lqe.SetCloseBtnActive(!0))
    }
    dJC() {
        if (this.Data && 0 !== this.nJC) {
            var i = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetTaskPackageById(this.nJC);
            if (i) {
                var t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetDescListByGroupId(i.DescGroupId);
                if (t) {
                    const n = [];
                    if (this.Data.GetTaskPackById(this.nJC)) {
                        var e = ActivityControllerHolder_1.ActivityControllerHolder.WuWuLogisticsActivityController?.GetActivityData();
                        if (e) {
                            var s = i.OpenDay * TimeUtil_1.TimeUtil.OneDaySeconds + e.BeginOpenTime,
                                r = TimeUtil_1.TimeUtil.GetServerTime();
                            for (let i = 0; i < t.length; i++) {
                                var o = t[i];
                                s <= r && n.push({
                                    CfgId: o.Id,
                                    IsToday: i === t.length - 1
                                })
                            }
                            this.rJC?.RefreshByData(n, () => {
                                var i = this.rJC?.GetItemByIndex(n.length - 1);
                                i && this.rJC?.LateScrollTo(i)
                            })
                        }
                    }
                }
            }
        }
    }
    uJC() {
        var e = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetAllTaskPackage();
        if (e) {
            var s = [];
            let t = 0;
            for (let i = 0; i < e.length; i++) {
                var r = e[i];
                r.Id === this.nJC && (t = i), s.push(r.Id)
            }
            this.tJC?.RefreshByData(s, () => {
                this.tJC?.SelectGridProxy(t)
            })
        }
    }
    cJC() {
        if (this.Data && 0 !== this.nJC) {
            var t = this.Data.GetTaskPackById(this.nJC);
            if (t && (this.GetScrollViewWithScrollbar(4).RootUIComp?.SetUIActive(t.IsUnlock), this.GetItem(6).SetUIActive(!t.IsUnlock), this.GetText(3).SetUIActive(t.IsUnlock), t.IsUnlock)) {
                var e = [],
                    t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(this.nJC);
                if (t) {
                    let i = 0;
                    for (const s of t) e.push(s.Id), this.Data.GetTaskById(s.Id)?.IsCompleted && i++;
                    this.GetText(3)?.SetText(i + "/" + t?.length)
                }
                this.iJC?.RefreshByData(e)
            }
        }
    }
    mJC() {
        this.oJC?.SetPackConfigId(this.nJC, this.Data), this.oJC?.RefreshConfirmButtonRedPoint()
    }
}
exports.WuWuLogisticsMissionView = WuWuLogisticsMissionView;
//# sourceMappingURL=WuWuLogisticsMissionView.js.map