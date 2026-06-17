"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WuWuLogisticsMissionView = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
WuWuLogisticsInfoItem_1 = require("./WuWuLogisticsInfoItem");
WuWuLogisticsMissionItem_1 = require("./WuWuLogisticsMissionItem");
WuWuLogisticsPackItem_1 = require("./WuWuLogisticsPackItem");
WuWuLogisticsRewardPreviewPanel_1 = require("./WuWuLogisticsRewardPreviewPanel");
class WuWuLogisticsMissionView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.lqe = void 0;
        this.gnp = void 0;
        this.fnp = void 0;
        this.Cnp = void 0;
        this.pnp = void 0;
        this.vnp = 1;
        this.TickHandle = void 0;
        this.Xva = void 0;
        this.AIf = (i, t) =>
        {

            "Sequence_Switch" === t && (this.Rnp(); this.Lnp(); this.bnp(); this.XEp())
        };
        this.ynp = () =>
        {

            var i = new WuWuLogisticsPackItem_1.WuWuLogisticsPackItem;
            return i.SetClickCallback(this.Snp), i
        };
        this.pZC = () =>
        {

            var i = new WuWuLogisticsMissionItem_1.WuWuLogisticsMissionItem;
            return i.SetClickCallback(this.Mnp), i
        };
        this.Enp = () => new WuWuLogisticsInfoItem_1.WuWuLogisticsInfoItem;
        this.Snp = i =>
        {

            i !== this.vnp && (this.vnp = i; this.eUp(i, !1); this.Tnp(); this.PlaySequence("Switch", () =>
            {

                this.tUp(!0)
            }); this.Xva?.Play("Start"))
        };
        this.Mnp = i =>
        {

            var t = this.Data?.GetTargetPackCanReceiveTaskIds(this.vnp);
            t && 0 < t.length && ActivityControllerHolder_1.ActivityControllerHolder.WuWuLogisticsActivityController?.RequestTaskReward(t)
        };
        this.Inp = () =>
        {

            this.Tnp();
            this.Rnp();
            this.Lnp();
            this.bnp();
            this.XEp()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIVerticalLayout], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIScrollViewWithScrollbarComponent], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIScrollViewWithScrollbarComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText], [11, UE.UISprite], [12, UE.UIVerticalLayout]]
    }
    async OnBeforeStartAsync()
    {

        this.pnp = new WuWuLogisticsRewardPreviewPanel_1.WuWuLogisticsRewardPreviewPanel;
        var i = this.GetItem(9).GetOwner();
        await this.pnp.CreateThenShowByActorAsync(i)
    }
    OnStart()
    {

        this.zDn();
        this.gnp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.ynp);
        this.fnp = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(4); this.pZC);
        this.Cnp = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7); this.Enp);
        this.Xva = this.GetVerticalLayout(12).GetOwner().GetComponentByClass(UE.UIInturnAnimController.StaticClass());
        this.RootActor?.OnSequencePlayEvent.Bind(this.AIf)
    }
    OnBeforeShow()
    {

        this.Data = ActivityControllerHolder_1.ActivityControllerHolder.WuWuLogisticsActivityController.GetActivityData();
        this.lqe?.SetTitle(this.Data?.GetTitle());
        this.vnp = this.Data?.GetDefaultOpenPackCfgId();
        this.Inp();
        this.Data?.SetFirstUnlockPack()
    }
    OnBeforeDestroy()
    {

        this.Kmp()
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WuWuLogisticsTaskUpdate; this.Inp)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WuWuLogisticsTaskUpdate; this.Inp)
    }
    zDn()
    {

        var i = this.GetItem(0);
        i && (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(i); this.lqe.SetCloseCallBack(() =>
        {

            this.CloseMe()
        }); this.lqe.SetHelpCallBack(() =>
        {

            this.Data && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.Data.LocalConfig.HelpId)
        }); this.lqe.SetCloseBtnActive(!0))
    }
    eUp(t, e)
    {

        var i = this.gnp;
        if (i)
        {

            var s = i.GetDatas();
            r = i.GetLayoutItemList();
            for (let i = 0; i < r.length; i++) s[i] !== t && r[i].SetPackToggleInteractive(e)
        }
    }
    tUp(i)
    {

        var t = this.gnp?.GetLayoutItemList();
        if (t)
            for (const e of t) e.SetPackToggleInteractive(i)
    }
    Lnp()
    {

        if (this.Data && 0 !== this.vnp)
        {

            var i = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetTaskPackageById(this.vnp);
            if (i)
            {

                i = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetDescListByGroupId(i.DescGroupId);
                if (i)
                {

                    const r = [];
                    var t = this.Data.GetTaskPackById(this.vnp);
                    if (t)
                    {

                        var e = ActivityControllerHolder_1.ActivityControllerHolder.WuWuLogisticsActivityController?.GetActivityData();
                        if (e)
                        {

                            var s = TimeUtil_1.TimeUtil.GetServerTime();
                            for (const o of i) o.UnlockTime * TimeUtil_1.TimeUtil.OneDaySeconds + e.BeginOpenTime <= s && r.push(
                            {

                                CfgId: o.Id,
                                IsToday: !1,
                                Content: void 0
                            });
                            e.IsPackUnlocked(this.vnp) && r.push(
                            {

                                CfgId: 0,
                                IsToday: !1,
                                Content: "Express_Delivery_Unlock"
                            }), t.HadReward && r.push(
                            {

                                CfgId: 0,
                                IsToday: !1,
                                Content: "Express_Delivery_Finished"
                            }), 0 < r.length && (r[r.length - 1].IsToday = !0);
                            this.Cnp?.RefreshByData(r, () =>
                            {

                                const i = this.Cnp?.GetItemByIndex(r.length - 1);
                                i && TimerSystem_1.GameplayTimerSystem.Delay(() =>
                                {

                                    this.Cnp?.LateScrollTo(i)
                                }, 100)
                            })
                        }
                    }
                }
            }
        }
    }
    Tnp()
    {

        var e = ConfigManager_1.ConfigManager.WuWuLogisticsConfig.GetAllTaskPackage();
        if (e)
        {

            var s = [];
            let t = 0;
            for (let i = 0; i < e.length; i++)
            {

                var r = e[i];
                r.Id === this.vnp && (t = i), s.push(r.Id)
            }
            this.gnp?.RefreshByData(s, () =>
            {

                this.gnp?.SelectGridProxy(t)
            })
        }
    }
    Rnp()
    {

        if (this.Data && 0 !== this.vnp && this.Data.GetTaskPackById(this.vnp))
        {

            var t = this.Data.IsPackUnlocked(this.vnp);
            if (this.GetScrollViewWithScrollbar(4).RootUIComp?.SetUIActive(t); this.GetItem(6).SetUIActive(!t); this.GetText(3).SetUIActive(t); this.GetScrollViewWithScrollbar(4).RootUIComp.SetUIActive(t); this.Qmp(), t)
            {

                var e = [];
                t = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(this.vnp);
                if (t)
                {

                    let i = 0;
                    for (const s of t) e.push(s.Id);
                    this.Data.GetTaskById(s.Id)?.IsRewarded && i++;
                    this.ubp(i, t.length)
                }
                this.fnp?.RefreshByData(e)
            }
        }
    }
    ubp(i, t)
    {

        var e = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Express_Delivery_Task_Progress");
        e = StringUtils_1.StringUtils.Format(e, `<color=#ffa200>${

i
}</color>`, "" + t);
        this.GetText(3)?.SetText(e)
    }
    bnp()
    {

        this.pnp?.SetPackConfigId(this.vnp; this.Data);
        this.pnp?.RefreshConfirmButtonRedPoint()
    }
    Qmp()
    {

        this.Kmp();
        var i, t;
        e = this.Data.GetTaskPackById(this.vnp);
        e && (i = e.IsUnlock; t = this.Data.IsPackUnlocked(this.vnp), i && t || (i ? t || this.GetText(10)?.ShowTextNew("Express_Delivery_Delivered") : this.Xmp(e.UnlockTime)))
    }
    Ymp(i)
    {

        var t;
        i - TimeUtil_1.TimeUtil.GetServerTime() <= 0 ? (this.Inp(); this.Kmp()) : (t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Activity_Anniversary2_04_Time"), (i = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(i, t)) && this.GetText(10)?.SetText(i))
    }
    Xmp(i)
    {

        this.Ymp(i);
        this.TickHandle = TimerSystem_1.GameplayTimerSystem.Forever(() =>
        {

            this.Ymp(i)
        }, 1e3)
    }
    Kmp()
    {

        this.TickHandle && (TimerSystem_1.GameplayTimerSystem.Remove(this.TickHandle); this.TickHandle = void 0)
    }
    XEp()
    {

        var i = "SP_NumA0" + this.vnp;
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i);
        this.SetSpriteByPath(i; this.GetSprite(11), !1)
    }
}
exports.WuWuLogisticsMissionView = WuWuLogisticsMissionView;
//# sourceMappingURL=WuWuLogisticsMissionView.js.map
