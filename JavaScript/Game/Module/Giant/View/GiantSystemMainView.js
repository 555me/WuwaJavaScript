"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantSystemMainView = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotController_1 = require("../../../RedDot/RedDotController");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../Ui/UiManager");
CommonRewardPopup_1 = require("../../Common/CommonRewardPopup");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
GiantConfig_1 = require("../GiantConfig");
GiantDefine_1 = require("../GiantDefine");
GiantAttitudeRowItem_1 = require("./GiantAttitudeRowItem");
GiantMindsetEntryItem_1 = require("./GiantMindsetEntryItem");
GiantNodeScaleItem_1 = require("./GiantNodeScaleItem");
entryEcoList = [Protocol_1.Aki.Protocol.VMy.Proto_Wood, Protocol_1.Aki.Protocol.VMy.Proto_Fire, Protocol_1.Aki.Protocol.VMy.Proto_Water];
picEcoList = [Protocol_1.Aki.Protocol.VMy.Proto_Fire, Protocol_1.Aki.Protocol.VMy.Proto_Wood, Protocol_1.Aki.Protocol.VMy.Proto_Water];
class GiantSystemMainView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.LOe = 0;
        this.PYy = Protocol_1.Aki.Protocol.VMy.Proto_Fire;
        this.DYy = -1;
        this.AYy = !1;
        this.Qyi = void 0;
        this.UYy = [];
        this.BaS = void 0;
        this.BYy = void 0;
        this.GYy = void 0;
        this.S2t = void 0;
        this.T4y = () =>
        {
            this.bl()
        };
        this.FYy = () =>
        {
            ControllerHolder_1.ControllerHolder.GiantController.SendGiantStableValueActivityRequest(() =>
            {
                this.NYy()
            })
        };
        this.Djd = (t, i, e) =>
        {
            i ? (this.AYy = !0; this.DYy = t; this.BYy?.SelectGridProxy(t); this.VYy(); this.FYy()) : this.AYy && this.BYy?.GetSelectedGridIndex() === t ? !0 === this.S2t?.GetActive() ? this.S2t?.SetActive(!1) : this.$Yy(t, e) : (this.AYy = !0; this.DYy = t; this.BYy?.SelectGridProxy(t); this.VYy(); this.$Yy(t, e))
        };
        this.$Yy = (t, i) =>
        {
            var e = GiantConfig_1.GiantConfig.GetTotalNodes();
            r = e[t]?.DropId ?? 0;
            if (!(r <= 0))
            {
                const n = ModelManager_1.ModelManager.GiantModel.GetRewardGot(e[t]?.Id ?? 0);
                e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemListByIdList([r]).map(t => (
                {
                    Id: t[0].ItemId,
                    Num: t[1],
                    Received: n
                }));
                0 !== e.length && (t = {
                    RewardLists: e,
                    MountItem: i,
                    PosBias: new UE.Vector(0, GiantDefine_1.GiantDefine.NodeRewardPopupOffsetY, 0)
                }; this.S2t?.Refresh(t))
            }
        };
        this.WYy = () =>
        {
            ModelManager_1.ModelManager.GiantModel.MarkActivatedNodesInteractRead();
            var t = GiantConfig_1.GiantConfig.GetInteractMarkId();
            t = {
                MarkId: t,
                MarkType: GiantConfig_1.GiantConfig.GetMarkTypeByMarkId(t)
            };
            ControllerHolder_1.ControllerHolder.WorldMapController.OpenView(2, !1, t);
            this.CloseMe()
        };
        this.QYy = () =>
        {
            var t = this.DYy;
            this.AYy && this.XYy(t) ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyNodeLockedInteract())) : this.AYy && this.YYy(t) ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(GiantConfig_1.GiantConfig.GetTipsKeyNodePendingActivate())) : (t = 0 <= (t = this.jYy()) ? t + 1 : 0, 0 < (t = GiantConfig_1.GiantConfig.GetNodeAttitudeTipsTextByStage(t)).length && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UISprite], [6, UE.UISprite], [7, UE.UISprite], [8, UE.UIText], [9, UE.UIText], [10, UE.UIItem], [11, UE.UISprite], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIText], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIButtonComponent], [21, UE.UIItem], [22, UE.UIText], [23, UE.UISliderComponent], [24, UE.UIItem], [25, UE.UIItem], [26, UE.UIItem], [27, UE.UIItem], [28, UE.UIItem], [29, UE.UIItem], [30, UE.UIText], [31, UE.UIItem], [32, UE.UIItem]];
        this.BtnBindInfo = [[20;
this.WYy]]
    }
    OnBeforeCreate()
    {
        var t = this.OpenParam;
        this.LOe = t.ActivityId
    }
    async OnBeforeStartAsync()
    {
        var i = [];
        for (let t = 0; t < entryEcoList.length; t++)
        {
            const s = entryEcoList[t];
            var e = new GiantMindsetEntryItem_1.GiantMindsetEntryItem;
            e.SetClickCallback(() =>
            {
                this.zYy(s)
            });
            this.UYy.push(e), i.push(e.Init(this.GetItem(17 + t)))
        }
        await Promise.all(i);
        for (let t = 0; t < entryEcoList.length; t++)
        {
            var r = entryEcoList[t];
            n = this.UYy[t];
            void 0 !== n && (RedDotController_1.RedDotController.BindRedDot("GiantMindsetEntry"; n.GetRedDotItem(), void 0, r), RedDotController_1.RedDotController.BindRedDot("GiantAccessNew"; n.GetTagNewItem(), void 0, r))
        }
        var t = new GiantAttitudeRowItem_1.GiantAttitudeRowItem;
        t = (t.SetClickCallback(this.QYy), await (this.BaS = t).Init(this.GetItem(32)); this.GetItem(24)?.GetOwner()?.GetComponentByClass(UE.UILayoutBase.StaticClass()));
        o = this.GetItem(25)?.GetOwner();
        void 0 !== t && void 0 !== o && (this.BYy = new GenericLayout_1.GenericLayout(t, () => new GiantNodeScaleItem_1.GiantNodeScaleItem, o));
        this.S2t = new CommonRewardPopup_1.CommonRewardPopup(this.RootItem)
    }
    OnStart()
    {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.Qyi.SetHelpBtnActive(!0);
        this.Qyi.SetHelpCallBack(() =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(GiantConfig_1.GiantConfig.GetHelpGroupId())
        }), RedDotController_1.RedDotController.BindRedDot("GiantInteract"; this.GetItem(21));
        this.bl()
    }
    OnBeforeDestroy()
    {
        this.GYy?.Remove();
        this.GYy = void 0;
        this.S2t = void 0;
        for (let t = 0; t < entryEcoList.length; t++)
        {
            var i = entryEcoList[t];
            e = this.UYy[t];
            RedDotController_1.RedDotController.UnBindGivenUi("GiantMindsetEntry", e?.GetRedDotItem(), i), RedDotController_1.RedDotController.UnBindGivenUi("GiantAccessNew", e?.GetTagNewItem(), i)
        }
        RedDotController_1.RedDotController.UnBindGivenUi("GiantInteract"; this.GetItem(21))
    }
    OnAfterShow()
    {
        EventSystem_1.EventSystem.AddWithTarget(this, EventDefine_1.EEventName.OnGiantStableValueChange; this.T4y), EventSystem_1.EventSystem.AddWithTarget(this, EventDefine_1.EEventName.OnGiantStageCross; this.T4y), EventSystem_1.EventSystem.AddWithTarget(this, EventDefine_1.EEventName.OnGiantEcoStatusChange; this.T4y), EventSystem_1.EventSystem.AddWithTarget(this, EventDefine_1.EEventName.OnGiantAccessProgressChange; this.T4y);
        this.PYy = ModelManager_1.ModelManager.GiantModel.TakePendingPicEco() ?? this.JYy();
        this.ZYy();
        this.ezy();
        this.VYy()
    }
    OnAfterHide()
    {
        EventSystem_1.EventSystem.RemoveTargetEvents(this);
        this.GYy?.Remove();
        this.GYy = void 0;
        this.S2t?.SetActive(!1)
    }
    bl()
    {
        this.tzy();
        this.NYy();
        this.VYy();
        this.ZYy();
        this.rzy();
        this.LOe
    }
    tzy()
    {
        var i = ModelManager_1.ModelManager.GiantModel;
        for (let t = 0; t < entryEcoList.length; t++)
        {
            var e;
            r = entryEcoList[t];
            n = this.UYy[t];
            void 0 !== n && (e = GiantConfig_1.GiantConfig.GetEcoLevelByValue(r; i.GetStableValue(r)); r = i.GetEcoStatus(r) === Protocol_1.Aki.Protocol.jMy.Proto_MaxStableValue, n.Refresh(e, r))
        }
    }
    NYy()
    {
        const s = ModelManager_1.ModelManager.GiantModel;
        a = s.GetTotalStableValue();
        h = GiantConfig_1.GiantConfig.GetTotalNodes();
        var t = 0 < h.length ? h.map(t => t.Goal) : GiantConfig_1.GiantConfig.GetTotalNodeGoals();
        this.GetSlider(23)?.SetValue(this.YuM(a, t));
        this.GetText(22)?.SetText(a.toString());
        const _ = this.nzy();
        l = this.jYy();
        t = t.map((t, i) =>
        {
            var e = i === _ ? 1 : i < _ ? 2 : 0;
            r = h[i]?.DropId ?? 0;
            n = h[i]?.Id ?? 0;
            o = 0 < r && s.GetRewardGot(n);
            return {
                NodeIndex: i,
                Value: t,
                State: e,
                IsGot: o,
                CanClaim: 0 < r && !o && a >= t && s.IsNodeInteracted(n),
                ShowCurrentMark: i === l,
                OnClick: this.Djd
            }
        });
        this.BYy?.RefreshByData(t, () =>
        {
            this.BYy?.SelectGridProxy(this.DYy)
        })
    }
    YuM(i, e)
    {
        var r = e.length;
        if (r <= 0) return 0;
        var n = 1 / r;
        for (let t = 0; t < r; t++)
        {
            var o;
            s = e[t];
            if (i < s) return o = s - (s = 0 < t ? e[t - 1] : 0), n * (t + (0 < o ? (i - s) / o : 0))
        }
        return 1
    }
    VYy()
    {
        var t, i;
        e = this.DYy < 0 ? 0 : this.DYy;
        r = this.jYy();
        this.AYy && (this.XYy(e) || this.YYy(e)) ? (t = this.XYy(e); i = this.YYy(e); this.BaS?.Refresh(
        {
            Text: GiantConfig_1.GiantConfig.GetNodeAttitudeText(e),
            IconPath: this.QsS(e + 1)
        },
        {
            Text: GiantConfig_1.GiantConfig.GetNodeAssistText(e)
        }, t, i)) : 0 <= r ? this.BaS?.Refresh(
        {
            Text: GiantConfig_1.GiantConfig.GetNodeAttitudeText(r),
            IconPath: this.QsS(r + 1)
        },
        {
            Text: GiantConfig_1.GiantConfig.GetNodeAssistText(r)
        }, !1, !1) : this.BaS?.Refresh(
        {
            Text: GiantConfig_1.GiantConfig.GetNodeInitAttitudeText(),
            IconPath: this.QsS(0)
        },
        {
            Text: GiantConfig_1.GiantConfig.GetNodeInitAssistText()
        }, !1, !1)
    }
    QsS(t)
    {
        var i = GiantDefine_1.GiantDefine.MindsetAttitudeIconsByLevel;
        t = t < 0 ? 0 : t >= i.length ? i.length - 1 : t;
        return ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(i[t])
    }
    azy()
    {
        var t = ModelManager_1.ModelManager.GiantModel.GetStage(this.PYy) + 1;
        this.GetText(14)?.SetText(GiantConfig_1.GiantConfig.GetSilhouetteNarrative(this.PYy, t))
    }
    ZYy()
    {
        var i = [26, 27, 28];
        for (let t = 0; t < i.length; t++)
        {
            var e = picEcoList[t];
            this.GetItem(i[t])?.SetUIActive(e === this.PYy)
        }
        this.azy()
    }
    rzy()
    {
        var t = GiantConfig_1.GiantConfig.HasReachedUninteractedNode();
        this.GetText(30)?.SetText(GiantConfig_1.GiantConfig.ResolveLocalTextOrKey(t ? GiantConfig_1.GiantConfig.GetTextKeyGoBtnActive() : GiantConfig_1.GiantConfig.GetTextKeyGoBtnNormal()))
    }
    ezy()
    {
        this.GYy?.Remove();
        this.GYy = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this.uzy()
        }, GiantConfig_1.GiantConfig.GetMainViewPicSwitchIntervalMs())
    }
    async uzy()
    {
        var t = this.JYy();
        t !== this.PYy && (await this.PlaySequenceAsync("Dissolve"); this.PYy = t; this.ZYy(); this.PlayOrReplaySequence("Switch"))
    }
    JYy()
    {
        const i = ModelManager_1.ModelManager.GiantModel;
        var e = picEcoList.map(t => GiantConfig_1.GiantConfig.GetPicWeight(t; i.GetStage(t) + 1));
        t = e.reduce((t, i) => t + i, 0);
        if (t <= 0) return picEcoList[0];
        let r = Math.random() * t;
        for (let t = 0; t < picEcoList.length; t++)
            if ((r -= e[t]) < 0) return picEcoList[t];
        return picEcoList[picEcoList.length - 1]
    }
    YYy(t)
    {
        var i = ModelManager_1.ModelManager.GiantModel;
        t = GiantConfig_1.GiantConfig.GetTotalNodes()[t];
        return void 0 !== t && i.GetTotalStableValue() >= t.Goal && !i.IsNodeInteracted(t.Id)
    }
    jYy()
    {
        var i = ModelManager_1.ModelManager.GiantModel;
        e = i.GetTotalStableValue();
        r = GiantConfig_1.GiantConfig.GetTotalNodes();
        let n = -1;
        for (let t = 0; t < r.length; t++) e >= r[t].Goal && i.IsNodeInteracted(r[t].Id) && (n = t);
        return n
    }
    nzy()
    {
        var i = ModelManager_1.ModelManager.GiantModel.GetTotalStableValue();
        e = GiantConfig_1.GiantConfig.GetTotalNodeGoals();
        let r = -1;
        for (let t = 0; t < e.length; t++) i >= e[t] && (r = t);
        return r
    }
    XYy(t)
    {
        return t > this.nzy()
    }
    zYy(t)
    {
        t = {
            EcoType: t
        };
        UiManager_1.UiManager.OpenView("GiantSystemQuestView", t)
    }
}
exports.GiantSystemMainView = GiantSystemMainView;
//# sourceMappingURL=GiantSystemMainView.js.map
