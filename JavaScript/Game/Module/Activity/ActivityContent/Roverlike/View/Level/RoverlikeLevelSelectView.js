"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeCommonButton = exports.RoverlikeLevelSelectView = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine");
ScrollingTipsController_1 = require("../../../../../ScrollingTips/ScrollingTipsController");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeRoleSelectPanels_1 = require("../RoleSelect/Item/RoverlikeRoleSelectPanels");
RoverlikeLevelInfoList_1 = require("./Item/RoverlikeLevelInfoList");
RoverlikeLevelItem_1 = require("./Item/RoverlikeLevelItem");
RoverlikeSelectButton_1 = require("./Item/RoverlikeSelectButton");
tierTextColors = [UE.Color.FromHex("#469FFBFF"), UE.Color.FromHex("#856FF8FF"), UE.Color.FromHex("#F22647FF")];
class RoverlikeLevelSelectView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.GLl = void 0;
        this.I1v = void 0;
        this.m_i = void 0;
        this.ERv = 0;
        this.iFv = void 0;
        this.rFv = void 0;
        this.Wgy = void 0;
        this.ATy = void 0;
        this.UTy = () =>
        {
            this.uFv()
        };
        this.yWy = () =>
        {
            this.uFv()
        };
        this.EPd = () =>
        {
            this.wRv()
        };
        this.Qnu = e =>
        {
            this.IRv(e)
        };
        this.BH1 = () =>
        {
            const e = this.TRv();
            var t;
            e && e.Unlocked ? this.hby() ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(555)).FunctionMap.set(2, () =>
            {
                this.lby(e)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.lby(e) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("RoverRogue_LevelSelect_LockedTip")
        };
        this.j_1 = e =>
        {
            var t = this.TRv();
            t && t.Unlocked && (t = {
                DefaultRoleTypeId: this.L$v(),
                InstId: this.ERv,
                OnConfirm: this.b$v
            }, UiManager_1.UiManager.OpenView("RoverlikeRoleSelectView", t))
        };
        this.b$v = e =>
        {
            this.m_i?.SetSelectedRoleTypeId(this.ERv, e);
            this.P$v()
        };
        this.RRv = e =>
        {
            var t = this.TRv();
            t && t.Unlocked && (this.Q0y() ? ControllerHolder_1.ControllerHolder.RoverlikeController.OpenRoverRogueLootSelectView(this.m_i?.SelectedLootId ?? 0; this.D$v) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("RoverRogue_LootUnlockHint"))
        };
        this.D$v = (e, t) =>
        {
            ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueOutGameLootChangeRequest(e, t; e =>
            {
                e && this.uFv()
            })
        };
        this.AMo = () =>
        {
            this.CloseMe()
        }
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UIScrollViewWithScrollbarComponent], [6, UE.UIItem], [7, UE.UITexture], [8, UE.UIText], [10, UE.UIItem], [9, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UITexture], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIText], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UITexture]]
    }
    async OnBeforeStartAsync()
    {
        this.iFv = new RoverlikeSelectButton_1.RoverlikeSelectButton;
        this.rFv = new RoverlikeSelectButton_1.RoverlikeSelectButton;
        this.Wgy = new RoverlikeCommonButton;
        this.ATy = new RoverlikeRoleSelectPanels_1.RoverlikeRoleSelectUnlockPanel, await Promise.all([this.iFv.CreateThenShowByActorAsync(this.GetItem(10).GetOwner());
this.rFv.CreateThenShowByActorAsync(this.GetItem(9).GetOwner());
this.Wgy.CreateThenShowByActorAsync(this.GetItem(11).GetOwner());
this.ATy.CreateThenShowByActorAsync(this.GetItem(15).GetOwner())]);
        this.ATy.SetFunctionButtonActive(!1)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeEquippedLootChange; this.UTy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeLootInfoUpdate; this.yWy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeLevelInfoUpdate; this.EPd)
    }
    OnStart()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.AMo);
        var e = this.CNe;
        this.m_i = e?.LevelSelectData;
        this.m_i && (e?.MarkLevelUnlockRedDotRead(); this.oFv(); this.LRv(); this.DdC(); this.wRv())
    }
    oFv()
    {
        this.iFv?.SetClickCallback(this.RRv);
        this.rFv?.SetClickCallback(this.j_1);
        this.Wgy?.SetClickCallback(this.BH1);
        this.iFv?.SetStarListActive(!0);
        this.rFv?.SetStarListActive(!1)
    }
    Refresh()
    {
        this.wRv()
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeEquippedLootChange; this.UTy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeLootInfoUpdate; this.yWy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeLevelInfoUpdate; this.EPd)
    }
    OnBeforeDestroy()
    {
        this.m_i && (this.m_i.LastSelectedInstId = this.ERv);
        this.GLl = void 0;
        this.I1v = void 0;
        this.iFv = void 0;
        this.rFv = void 0;
        this.Wgy = void 0;
        this.ATy = void 0
    }
    LRv()
    {
        var e = this.GetScrollViewWithScrollbar(1).GetContent().GetComponentByClass(UE.UILayoutBase.StaticClass());
        this.GLl = new GenericLayout_1.GenericLayout(e, () =>
        {
            var e = new RoverlikeLevelItem_1.RoverlikeLevelItem;
            return e.OnSelectCallback = this.Qnu, e
        })
    }
    DdC()
    {
        this.I1v = new RoverlikeLevelInfoList_1.RoverlikeLevelInfoList(this.GetScrollViewWithScrollbar(5))
    }
    wRv()
    {
        this.GLl && this.m_i && this.GLl.RefreshByData(this.m_i.GetItemDataList(), () =>
        {
            this.ERv <= 0 ? this.bRv(!0) : this.IRv(this.ERv, !0)
        })
    }
    bRv(e = !1)
    {
        var t = this.m_i?.GetDefaultSelectInstId() ?? 0;
        0 < t && this.IRv(t, e)
    }
    IRv(e; t = !1)
    {
        var i, s, r;
        e <= 0 || !this.GLl || !this.m_i || (i = this.m_i.GetItemData(e)) && (s = 0 < this.ERv && this.ERv !== e, void 0 !== (r = this.GLl.GetGridIndexByKey(e)) && this.GLl.SelectGridProxy(r, !1); this.ERv = e, t && this.nFv(e); this._$c(i), s) && this.PlayOrReplaySequence("Switch")
    }
    nFv(t)
    {
        this.GLl && this.GLl.BindLateUpdate(() =>
        {
            TimerSystem_1.GameplayTimerSystem.Next(() =>
            {
                var e = this.GLl?.GetItemByKey(t);
                e && this.GetScrollViewWithScrollbar(1)?.ScrollTo(e, !0)
            });
            this.GLl?.UnBindLateUpdate()
        })
    }
    TRv()
    {
        if (!(this.ERv <= 0)) return this.m_i?.GetItemData(this.ERv)
    }
    _$c(e)
    {
        var t, i;
        e && (i = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(e.InstId); t = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessRoleConfigListByUnlockInsId(e.InstId) ?? []; this.PRv(e, i); this.MOg(e, t); this.sFv(i); this.aFv(t); this.GetItem(14)?.SetUIActive(e.Passed); this.GetItem(18)?.SetUIActive(0 < t.length), (i = this.GetText(8))?.SetChangeColor(e.Passed, i.changeColor); this.xTy(e.Unlocked); this.ARv(e.Unlocked))
    }
    xTy(e)
    {
        this.ATy?.GetRootItem().SetUIActive(!e), e || this.ATy?.RefreshUnlockDesc("RoverRogue_StageLockedHint")
    }
    PRv(e, t)
    {
        var i = Math.min(Math.max((t?.Difficulty ?? 1) - 1, 0), 2);
        i = tierTextColors[i];
        this.GetText(4)?.SetText(this.DRv(t?.SortId ?? 0));
        this.GetText(4)?.SetColor(i);
        this.GetText(3)?.SetText("/" + this.DRv(this.m_i?.GetMaxLevelSortId() ?? 0))
    }
    MOg(e, t)
    {
        var i = this.GetText(8);
        i && (3 <= t.length ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "RoverRogue_GodUnlock_Triple"; this.hFv(t[0]); this.hFv(t[1]); this.hFv(t[2])) : 2 === t.length ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "RoverRogue_GodUnlock_Double"; this.hFv(t[0]); this.hFv(t[1])) : 1 === t.length ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "RoverRogue_GodUnlock_Single"; this.hFv(t[0])) : i.SetText(""))
    }
    hFv(e)
    {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.BlessRoleName) ?? ""
    }
    sFv(e)
    {
        this.I1v?.RefreshByConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17), e.LevelName)
    }
    aFv(e)
    {
        this._Fv(16, 7, e[0]);
        this._Fv(12, 13, e[1]);
        this._Fv(20, 21, e[2])
    }
    _Fv(e, t, i)
    {
        e = this.GetItem(e);
        i && i.RoleIcon ? (e?.SetUIActive(!0), (t = this.GetTexture(t)) && (t.SetUIActive(!0); this.SetTextureByPath(i.RoleIcon, t))) : e?.SetUIActive(!1)
    }
    ARv(e)
    {
        this.Wgy?.GetRootItem().SetUIActive(e), e && (e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(this.ERv); this.Wgy?.RefreshByDifficulty(e?.Difficulty ?? 1));
        this.uFv()
    }
    uFv()
    {
        var e = !this.Q0y();
        this.iFv?.SetLock(e, !0), e ? (this.iFv?.SetLocalTextNew("RoverRogue_LootUnlockHint"); this.iFv?.SetImage(""); this.iFv?.SetStars(0, 0)) : (e = 0 < (e = this.m_i?.SelectedLootId ?? 0) ? ConfigManager_1.ConfigManager.RoverlikeConfig?.GetLootConfig(e) : void 0) ? (this.iFv?.SetLocalTextNew(e.Name); this.iFv?.SetImage(e.Icon); this.SBy(e.MaxLevel)) : (this.iFv?.SetLocalTextNew("RoverRogue_DefaultLoot"); this.iFv?.SetImage(""); this.iFv?.SetStars(0, 0));
        this.P$v()
    }
    SBy(e)
    {
        this.iFv?.SetStars(ControllerHolder_1.ControllerHolder.RoverlikeController.GetEquippedLootLevel(), e)
    }
    Q0y()
    {
        return !0 === this.CNe?.IsLootFeatureUnlocked()
    }
    P$v()
    {
        this.rFv?.SetLock(!1, !0);
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfig(this.L$v());
        e?.Element ? (this.rFv?.SetLocalTextNew(e.Element); this.rFv?.SetImage(e.ElementIcon)) : (this.rFv?.SetLocalTextNew("RoverRogue_DefaultElement"); this.rFv?.SetImage(""));
        this._by()
    }
    _by()
    {
        var e = this.GetItem(19);
        e && e.SetUIActive(this.hby())
    }
    Kgy()
    {
        return ((ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(this.ERv))?.RoverList.length ?? 0) <= 1
    }
    L$v()
    {
        var e;
        return this.Kgy() ? this.Bvy() : 0 < (e = this.m_i?.GetSelectedRoleTypeId(this.ERv) ?? 0) ? e : 0 < (e = ModelManager_1.ModelManager.RoverlikeModel?.GetLastPassRoleTypeId() ?? 0) && ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfig(e) ? e : ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfigList()[0]?.Id ?? 0
    }
    Bvy()
    {
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfigList()[0]?.Id ?? 0;
        t = (ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(this.ERv)?.RoverList ?? [])[0] ?? 0;
        return t <= 0 ? e : t ?? e
    }
    DRv(e)
    {
        e = 0 < e ? e : 0;
        return e < 10 ? "0" + String(e) : String(e)
    }
    hby()
    {
        var e = this.m_i?.SelectedLootId ?? 0;
        e = (0 < e ? ConfigManager_1.ConfigManager.RoverlikeConfig?.GetLootConfig(e) : void 0)?.ApplyRoleType ?? 0;
        return 0 !== e && e !== this.L$v()
    }
    lby(t)
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.GetMainRoleId();
        const i = this.L$v();
        var s = this.m_i?.SelectedLootId ?? 0;
        ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueStartRequest(t.InstId, e, i, !1, s; e =>
        {
            e ? ModelManager_1.ModelManager.RoverlikeModel.SetCurrentRunRoleTypeId(i) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 101, "RoverlikeLevelSelectView 前往失败", ["InstId", t.InstId])
        })
    }
}
exports.RoverlikeLevelSelectView = RoverlikeLevelSelectView;
const commonButtonColors = [UE.Color.FromHex("#469ffb"), UE.Color.FromHex("#7960ff"), UE.Color.FromHex("#f22647")];
class RoverlikeCommonButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.NTt = void 0;
        this.eTt = () =>
        {
            this.NTt?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIItem], [3, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.eTt]]
    }
    OnStart()
    {
        this.GetItem(2)?.SetUIActive(!1)
    }
    SetClickCallback(e)
    {
        this.NTt = e
    }
    RefreshByDifficulty(e)
    {
        e = Math.min(Math.max((e || 1) - 1, 0), 2);
        this.GetSprite(3)?.SetColor(commonButtonColors[e])
    }
}
exports.RoverlikeCommonButton = RoverlikeCommonButton;
//# sourceMappingURL=RoverlikeLevelSelectView.js.map
