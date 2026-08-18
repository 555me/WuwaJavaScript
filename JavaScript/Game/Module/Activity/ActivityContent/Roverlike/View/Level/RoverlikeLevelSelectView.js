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
        this.GYv = void 0;
        this.m_i = void 0;
        this.Pyv = 0;
        this.KPv = void 0;
        this.QPv = void 0;
        this.hXv = void 0;
        this.piy = void 0;
        this.viy = () =>
        {
            this.iAv()
        };
        this.LCy = () =>
        {
            this.iAv()
        };
        this.EPd = () =>
        {
            this.Byv()
        };
        this.Qnu = e =>
        {
            this.Ayv(e)
        };
        this.BH1 = () =>
        {
            const e = this.Uyv();
            var t;
            e && e.Unlocked ? this.Xoy() ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(555)).FunctionMap.set(2, () =>
            {
                this.Yoy(e)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.Yoy(e) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("RoverRogue_LevelSelect_LockedTip")
        };
        this.j_1 = e =>
        {
            var t = this.Uyv();
            t && t.Unlocked && (t = {
                DefaultRoleTypeId: this.qqv(),
                InstId: this.Pyv,
                OnConfirm: this.Oqv
            }, UiManager_1.UiManager.OpenView("RoverlikeRoleSelectView", t))
        };
        this.Oqv = e =>
        {
            this.m_i?.SetSelectedRoleTypeId(this.Pyv, e);
            this.Fqv()
        };
        this.Dyv = e =>
        {
            var t = this.Uyv();
            t && t.Unlocked && (this.qYv() ? ControllerHolder_1.ControllerHolder.RoverlikeController.OpenRoverRogueLootSelectView(this.m_i?.SelectedLootId ?? 0; this.Nqv) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("RoverRogue_LootUnlockHint"))
        };
        this.Nqv = (e, t) =>
        {
            ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueOutGameLootChangeRequest(e, t; e =>
            {
                e && this.iAv()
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
        this.KPv = new RoverlikeSelectButton_1.RoverlikeSelectButton;
        this.QPv = new RoverlikeSelectButton_1.RoverlikeSelectButton;
        this.hXv = new RoverlikeCommonButton;
        this.piy = new RoverlikeRoleSelectPanels_1.RoverlikeRoleSelectUnlockPanel, await Promise.all([this.KPv.CreateThenShowByActorAsync(this.GetItem(10).GetOwner());
this.QPv.CreateThenShowByActorAsync(this.GetItem(9).GetOwner());
this.hXv.CreateThenShowByActorAsync(this.GetItem(11).GetOwner());
this.piy.CreateThenShowByActorAsync(this.GetItem(15).GetOwner())]);
        this.piy.SetFunctionButtonActive(!1)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeEquippedLootChange; this.viy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeLootInfoUpdate; this.LCy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeLevelInfoUpdate; this.EPd)
    }
    OnStart()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.AMo);
        var e = this.CNe;
        this.m_i = e?.LevelSelectData;
        this.m_i && (e?.MarkLevelUnlockRedDotRead(); this.XPv(); this.xyv(); this.DdC(); this.Byv())
    }
    XPv()
    {
        this.KPv?.SetClickCallback(this.Dyv);
        this.QPv?.SetClickCallback(this.j_1);
        this.hXv?.SetClickCallback(this.BH1);
        this.KPv?.SetStarListActive(!0);
        this.QPv?.SetStarListActive(!1)
    }
    Refresh()
    {
        this.Byv()
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeEquippedLootChange; this.viy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeLootInfoUpdate; this.LCy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeLevelInfoUpdate; this.EPd)
    }
    OnBeforeDestroy()
    {
        this.m_i && (this.m_i.LastSelectedInstId = this.Pyv);
        this.GLl = void 0;
        this.GYv = void 0;
        this.KPv = void 0;
        this.QPv = void 0;
        this.hXv = void 0;
        this.piy = void 0
    }
    xyv()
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
        this.GYv = new RoverlikeLevelInfoList_1.RoverlikeLevelInfoList(this.GetScrollViewWithScrollbar(5))
    }
    Byv()
    {
        this.GLl && this.m_i && this.GLl.RefreshByData(this.m_i.GetItemDataList(), () =>
        {
            this.Pyv <= 0 ? this.kyv(!0) : this.Ayv(this.Pyv, !0)
        })
    }
    kyv(e = !1)
    {
        var t = this.m_i?.GetDefaultSelectInstId() ?? 0;
        0 < t && this.Ayv(t, e)
    }
    Ayv(e; t = !1)
    {
        var i, s, r;
        e <= 0 || !this.GLl || !this.m_i || (i = this.m_i.GetItemData(e)) && (s = 0 < this.Pyv && this.Pyv !== e, void 0 !== (r = this.GLl.GetGridIndexByKey(e)) && this.GLl.SelectGridProxy(r, !1); this.Pyv = e, t && this.YPv(e); this._$c(i), s) && this.PlayOrReplaySequence("Switch")
    }
    YPv(t)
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
    Uyv()
    {
        if (!(this.Pyv <= 0)) return this.m_i?.GetItemData(this.Pyv)
    }
    _$c(e)
    {
        var t, i;
        e && (i = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(e.InstId); t = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessRoleConfigListByUnlockInsId(e.InstId) ?? []; this.Gyv(e, i); this.MOg(e, t); this.zPv(i); this.JPv(t); this.GetItem(14)?.SetUIActive(e.Passed); this.GetItem(18)?.SetUIActive(0 < t.length), (i = this.GetText(8))?.SetChangeColor(e.Passed, i.changeColor); this.yiy(e.Unlocked); this.qyv(e.Unlocked))
    }
    yiy(e)
    {
        this.piy?.GetRootItem().SetUIActive(!e), e || this.piy?.RefreshUnlockDesc("RoverRogue_StageLockedHint")
    }
    Gyv(e, t)
    {
        var i = Math.min(Math.max((t?.Difficulty ?? 1) - 1, 0), 2);
        i = tierTextColors[i];
        this.GetText(4)?.SetText(this.Oyv(t?.SortId ?? 0));
        this.GetText(4)?.SetColor(i);
        this.GetText(3)?.SetText("/" + this.Oyv(this.m_i?.GetMaxLevelSortId() ?? 0))
    }
    MOg(e, t)
    {
        var i = this.GetText(8);
        i && (3 <= t.length ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "RoverRogue_GodUnlock_Triple"; this.ZPv(t[0]); this.ZPv(t[1]); this.ZPv(t[2])) : 2 === t.length ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "RoverRogue_GodUnlock_Double"; this.ZPv(t[0]); this.ZPv(t[1])) : 1 === t.length ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "RoverRogue_GodUnlock_Single"; this.ZPv(t[0])) : i.SetText(""))
    }
    ZPv(e)
    {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.BlessRoleName) ?? ""
    }
    zPv(e)
    {
        this.GYv?.RefreshByConfig(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17), e.LevelName)
    }
    JPv(e)
    {
        this.tAv(16, 7, e[0]);
        this.tAv(12, 13, e[1]);
        this.tAv(20, 21, e[2])
    }
    tAv(e, t, i)
    {
        e = this.GetItem(e);
        i && i.RoleIcon ? (e?.SetUIActive(!0), (t = this.GetTexture(t)) && (t.SetUIActive(!0); this.SetTextureByPath(i.RoleIcon, t))) : e?.SetUIActive(!1)
    }
    qyv(e)
    {
        this.hXv?.GetRootItem().SetUIActive(e), e && (e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(this.Pyv); this.hXv?.RefreshByDifficulty(e?.Difficulty ?? 1));
        this.iAv()
    }
    iAv()
    {
        var e = !this.qYv();
        this.KPv?.SetLock(e, !0), e ? (this.KPv?.SetLocalTextNew("RoverRogue_LootUnlockHint"); this.KPv?.SetImage(""); this.KPv?.SetStars(0, 0)) : (e = 0 < (e = this.m_i?.SelectedLootId ?? 0) ? ConfigManager_1.ConfigManager.RoverlikeConfig?.GetLootConfig(e) : void 0) ? (this.KPv?.SetLocalTextNew(e.Name); this.KPv?.SetImage(e.Icon); this.nly(e.MaxLevel)) : (this.KPv?.SetLocalTextNew("RoverRogue_DefaultLoot"); this.KPv?.SetImage(""); this.KPv?.SetStars(0, 0));
        this.Fqv()
    }
    nly(e)
    {
        this.KPv?.SetStars(ControllerHolder_1.ControllerHolder.RoverlikeController.GetEquippedLootLevel(), e)
    }
    qYv()
    {
        return !0 === this.CNe?.IsLootFeatureUnlocked()
    }
    Fqv()
    {
        this.QPv?.SetLock(!1, !0);
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfig(this.qqv());
        e?.Element ? (this.QPv?.SetLocalTextNew(e.Element); this.QPv?.SetImage(e.ElementIcon)) : (this.QPv?.SetLocalTextNew("RoverRogue_DefaultElement"); this.QPv?.SetImage(""));
        this.zoy()
    }
    zoy()
    {
        var e = this.GetItem(19);
        e && e.SetUIActive(this.Xoy())
    }
    lXv()
    {
        return ((ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(this.Pyv))?.RoverList.length ?? 0) <= 1
    }
    qqv()
    {
        var e;
        return this.lXv() ? this.lJv() : 0 < (e = this.m_i?.GetSelectedRoleTypeId(this.Pyv) ?? 0) ? e : 0 < (e = ModelManager_1.ModelManager.RoverlikeModel?.GetLastPassRoleTypeId() ?? 0) && ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfig(e) ? e : ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfigList()[0]?.Id ?? 0
    }
    lJv()
    {
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfigList()[0]?.Id ?? 0;
        t = (ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(this.Pyv)?.RoverList ?? [])[0] ?? 0;
        return t <= 0 ? e : t ?? e
    }
    Oyv(e)
    {
        e = 0 < e ? e : 0;
        return e < 10 ? "0" + String(e) : String(e)
    }
    Xoy()
    {
        var e = this.m_i?.SelectedLootId ?? 0;
        e = (0 < e ? ConfigManager_1.ConfigManager.RoverlikeConfig?.GetLootConfig(e) : void 0)?.ApplyRoleType ?? 0;
        return 0 !== e && e !== this.qqv()
    }
    Yoy(t)
    {
        var e = ModelManager_1.ModelManager.RoverlikeModel.GetMainRoleId();
        const i = this.qqv();
        var s = this.m_i?.SelectedLootId ?? 0;
        ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueStartRequest(t.InstId, e, i, !1, s; e =>
        {
            e ? ModelManager_1.ModelManager.RoverlikeModel.SetCurrentRunRoleTypeId(i) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 100, "RoverlikeLevelSelectView 前往失败", ["InstId", t.InstId])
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
