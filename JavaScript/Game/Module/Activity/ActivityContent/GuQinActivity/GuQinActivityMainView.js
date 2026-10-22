"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuQinActivityMainView = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../Ui/UiManager");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA");
TOGGLE_COUNT = 4;
SUB_TOGGLE_COUNT = 2;
class GuQinActivityMainView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.s2v = void 0;
        this.a2v = void 0;
        this.h2v = void 0;
        this.lqe = void 0;
        this.ANe = void 0;
        this.l2v = [];
        this._2v = [];
        this.H3e = void 0;
        this.W2e = () =>
        {
            var i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return i.ShowReceivedCallBack = () => this.h2v.Rewarded, i
        };
        this.EzC = i =>
        {
            if (i === this.Pe.Id)
            {
                for (const t of this.l2v) t.RefreshDisplay(t === this.s2v);
                i = this.s2v?.Data;
                i && this.MZy(i);
                this.h2v && this.Hqe()
            }
        };
        this.AMo = () =>
        {
            this.CloseMe()
        };
        this.dpt = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(655)
        };
        this.iVy = () =>
        {
            var i;
            Info_1.Info.IsInGamepad() && (i = this.s2v) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(i.GetRootItem(), !0, !0)
        };
        this.XA1 = (i, t) =>
        {
            this.s2v?.SetToggleState(0, !0);
            this.s2v = i;
            this.a2v = void 0;
            let s = 0;
            for (let i = 0; i < t.TaskList.length; i++) this._2v[i].SetToggleState(0, !0), 0 < t.TaskList[i].GetStatus() && (s = i);
            this.MZy(t);
            this._2v[s].SetToggleState(1, !0);
            this.UiViewSequence?.PlayOrReplaySequenceByName("Switch")
        };
        this.u2v = (i, t) =>
        {
            this.a2v?.SetToggleState(0, !0);
            this.a2v = i;
            this.h2v = t;
            this.Hqe();
            this.UiViewSequence?.PlayOrReplaySequenceByName("Switch2")
        };
        this.Hqe = () =>
        {
            var i, t;
            s = this.h2v.GetConfig();
            e = [];
            for ([i, t] of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(s.RewardId).DropPreview)
            {
                var h = [
                {
                    IncId: 0,
                    ItemId: i
                }, t];
                e.push(h)
            }
            this.H3e?.RefreshByData(e), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(10), s.Title), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(11), s.Desc);
            this.TrySetTextureByPath(s.BgPath; this.GetTexture(18));
            s = this.h2v.GetStatus();
            this.GetItem(14).SetUIActive(this.h2v.Rewarded);
            this.GetItem(15).SetUIActive(1 === s);
            this.GetButton(16).RootUIComp.SetUIActive(2 === s && !this.h2v.Rewarded);
            this.ANe?.PanelActivate?.SetUiActive(2 === s);
            this.ANe?.FunctionButton?.SetUiActive(2 !== s);
            this.ANe?.FunctionButton?.SetRedDotVisible(this.h2v.GetIsUnlockRedDot())
        };
        this.c2v = () =>
        {
            ActivityControllerHolder_1.ActivityControllerHolder.GuQinActivityController.RequestReward(this.h2v; this.F$y)
        };
        this.F$y = () =>
        {
            this.Hqe();
            this.BNe()
        };
        this.dxl = () =>
        {
            var i = this.h2v.GetConfig().QuestId;
            this.Pe.RemoveNewQuestRedDot(this.h2v.Id);
            this.BNe(), UiManager_1.UiManager.OpenView("QuestView", i)
        };
        this.BNe = () =>
        {
            for (const i of this.l2v) i.RefreshRedDot();
            for (const t of this._2v) t.RefreshRedDot();
            this.ANe?.FunctionButton?.SetRedDotVisible(this.h2v.GetIsUnlockRedDot())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIText], [12, UE.UIHorizontalLayout], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIButtonComponent], [17, UE.UIItem], [18, UE.UITexture], [19, UE.UIItem]];
        this.BtnBindInfo = [[16;
this.c2v]]
    }
    async OnBeforeStartAsync()
    {
        this.Pe = this.OpenParam;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.AMo);
        this.lqe.SetHelpBtnActive(!0);
        this.lqe.SetHelpCallBack(this.dpt);
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(12); this.W2e);
        var t = [];
        for (let i = 0; i < TOGGLE_COUNT; i++)
        {
            var s = new GuQinActivityMainViewToggleItem;
            e = this.Pe.GetTabDataMap().get(i);
            e && (s.Refresh(e); s.SelectCallback = this.XA1; s.FocusBackCallback = this.iVy; this.l2v.push(s), t.push(s.CreateThenShowByActorAsync(this.GetItem(1 + i).GetOwner())))
        }
        for (let i = 0; i < SUB_TOGGLE_COUNT; i++)
        {
            var h = new GuQinActivityMainViewSubToggleItem;
            h.SelectCallback = this.u2v;
            this._2v.push(h), t.push(h.CreateThenShowByActorAsync(this.GetItem(8 + i).GetOwner()))
        }
        this.ANe = new ActivityFunctionalTypeA_1.ActivityFunctionalTypeA(void 0), t.push(this.ANe.CreateThenShowByActorAsync(this.GetItem(17).GetOwner())), await Promise.all(t);
        this.ANe.FunctionButton?.SetFunction(this.dxl);
        this.ANe.PanelActivate?.SetTextByTextId("DirectTrainActivity_Finish")
    }
    OnStart()
    {
        let i = 0;
        t = -1;
        for (var [s, e] of this.Pe.GetTabDataMap())
        {
            0 !== e.GetStatus() && (i = s);
            for (const h of e.TaskList) 1 === h.GetStatus() && (t = s)
        }
        0 <= t && (i = t);
        this.l2v[i].SetToggleState(1, !0)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.EzC)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.EzC)
    }
    MZy(t)
    {
        for (let i = 0; i < t.TaskList.length; i++) this._2v[i].Refresh(t.TaskList[i]);
        var i;
        t.TaskList.length < SUB_TOGGLE_COUNT ? this.GetItem(5).SetUIActive(!1) : (this.GetItem(5).SetUIActive(!0); i = t.TaskList[0].GetConfig().OpenDay; this.GetText(6).SetText(i.toString()); this.GetText(7).SetText((i + 3).toString()))
    }
}
exports.GuQinActivityMainView = GuQinActivityMainView;
class GuQinActivityMainViewToggleItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.SelectCallback = void 0;
        this.FocusBackCallback = void 0;
        this.chC = () => 0 !== this.Data.GetStatus() || (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(this.Data.GetLockTip()); this.FocusBackCallback?.(), !1);
        this.N8e = i =>
        {
            i = 1 === i;
            i && this.SelectCallback(this; this.Data);
            this.RefreshDisplay(i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIExtendToggle], [9, UE.UIItem], [10, UE.UIItem]];
        this.BtnBindInfo = [[8;
this.N8e]]
    }
    OnStart()
    {
        this.GetExtendToggle(8).bLockStateOnSelect = !0;
        this.GetExtendToggle(8).CanExecuteChange.Bind(this.chC);
        this.SetToggleState(0, !0)
    }
    RefreshDisplay(i)
    {
        var t = this.Data.GetStatus();
        s = 1 === t;
        e = 0 === t;
        t = 2 === t;
        this.GetItem(0).SetUIActive(!i);
        this.GetItem(1).SetUIActive(!i && s);
        this.GetItem(2).SetUIActive(!i && e);
        this.GetItem(3).SetUIActive(!i && t);
        this.GetItem(5).SetUIActive(i);
        this.GetItem(7).SetUIActive(i && t);
        this.GetText(6).SetUIActive(i);
        this.GetText(4).SetUIActive(!i);
        this.GetItem(9).SetUIActive(this.Data.GetIsRedDot());
        this.GetItem(10).SetUIActive(this.Data.GetIsRedDot())
    }
    SetToggleState(i, t)
    {
        this.GetExtendToggle(8).SetToggleStateForce(i, t)
    }
    Refresh(i)
    {
        this.Data = i
    }
    RefreshRedDot()
    {
        this.GetItem(9).SetUIActive(this.Data.GetIsRedDot());
        this.GetItem(10).SetUIActive(this.Data.GetIsRedDot())
    }
}
class GuQinActivityMainViewSubToggleItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.SelectCallback = void 0;
        this.chC = () => 0 !== this.Data.GetStatus() || (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByText(this.Data.GetLockTip()), !1);
        this.N8e = i =>
        {
            0 !== i && this.SelectCallback(this; this.Data)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.N8e]]
    }
    OnStart()
    {
        this.GetExtendToggle(0).bLockStateOnSelect = !0;
        this.GetExtendToggle(0).CanExecuteChange.Bind(this.chC);
        this.SetToggleState(0, !0)
    }
    SetToggleState(i, t)
    {
        this.GetExtendToggle(0).SetToggleStateForce(i, t)
    }
    Refresh(i)
    {
        var t = (this.Data = i).GetConfig();
        s = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? t.FemaleTabBgPath : t.TabBgPath;
        s = (StringUtils_1.StringUtils.IsBlank(s) || this.TrySetTextureByPath(s; this.GetTexture(1)), StringUtils_1.StringUtils.IsBlank(t.TabNumTexturePath) || this.TrySetTextureByPath(t.TabNumTexturePath; this.GetTexture(2)), StringUtils_1.StringUtils.IsBlank(t.TabNumTxt) || LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(3), t.TabNumTxt); i.GetStatus());
        this.GetItem(4)?.SetUIActive(0 === s);
        this.GetItem(6)?.SetUIActive(2 === s);
        this.GetItem(5)?.SetUIActive(i.GetIsRedDot())
    }
    RefreshRedDot()
    {
        this.Data && this.GetItem(5)?.SetUIActive(this.Data.GetIsRedDot())
    }
}
//# sourceMappingURL=GuQinActivityMainView.js.map
