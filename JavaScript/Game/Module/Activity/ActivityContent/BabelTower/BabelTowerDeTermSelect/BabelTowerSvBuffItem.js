"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerSvBuffItem = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiImageSettingModule_1 = require("../../../../../Ui/UiImageSettingModule");
UiManager_1 = require("../../../../../Ui/UiManager");
ButtonItem_1 = require("../../../../Common/Button/ButtonItem");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
MAX_STAR_NUM = 3;
class BabelTowerSvBuffItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.e_c = void 0;
        this.yq = 0;
        this.UCv = !1;
        this.Upv = void 0;
        this.OnBuffClick = void 0;
        this.OnDeTermToggle = void 0;
        this.OnDesRightRefresh = void 0;
        this.OnQuickSelectClick = void 0;
        this.OnClearClick = void 0;
        this.OnConfirmClick = void 0;
        this.OnRefreshStarNum = void 0;
        this.T60 = () =>
        {
            var e = new MutexGroupItem;
            return e.SetParentItem(this);
            e.OnBuffClick = this.o_c, e
        };
        this.o_c = (e, t) =>
        {
            var i;
            e <= 0 || (i = this.GetSelectInfoByDeTerm(e)) && 1 !== i.State && (i = this.FindMutexGroupItemByDeTermId(e)) && i.HandleToggle(e, t)
        };
        this.R60 = () =>
        {
            var e = this.yq;
            e <= 0 || (e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(e)) && (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId = e.InstId; e = {
                InstanceId: e.InstId,
                InfoType: void 0
            }, UiManager_1.UiManager.OpenView("InstanceDungeonMonsterPreView", e))
        };
        this._60 = () =>
        {
            this.OnQuickSelectClick?.()
        };
        this.bov = () =>
        {
            this.OnClearClick?.()
        };
        this.L3e = e =>
        {
            this.OnConfirmClick?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent], [7, UE.UIText], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.R60], [6;
this._60], [5;
this.bov]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        var e;
        t = this.GetScrollViewWithScrollbar(3);
        t && (e = this.GetItem(4)) && (e = e.GetOwner()) && (this.e_c = new GenericScrollViewNew_1.GenericScrollViewNew(t; this.T60, e); this.Upv = new ButtonItem_1.ButtonItem, await this.Upv.CreateThenShowByActorAsync(this.GetItem(8).GetOwner()); this.Upv.SetLocalTextNew("BabelQuickSelect_Confirm"); this.Upv.SetFunction(this.L3e))
    }
    SetLevelId(e)
    {
        this.yq = e;
        e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(e);
        this.GetButton(6)?.RootUIComp.SetUIActive(e.IsDifficult);
        this.GetItem(2)?.SetUIActive(!e.IsDifficult), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), e?.NameText ?? "");
        this.RefreshBuffList();
        this.RefreshStarNum()
    }
    RefreshBuffList(e)
    {
        e = e ?? this.w60();
        this.e_c?.RefreshByData(e)
    }
    SetActionButtonsVisible(e, t)
    {
        this.GetButton(5)?.RootUIComp.SetUIActive(e), void 0 !== t && this.GetButton(6)?.RootUIComp.SetUIActive(t)
    }
    SetQuickSelectPanelVisible(e)
    {
        this.UCv = e;
        this.GetText(7)?.SetUIActive(e);
        this.Upv?.SetUiActive(e)
    }
    SetQuickSelectComponentsOpacity(e)
    {
        e = this.IsQuickSelectMode() && !(0 <= e) ? .8 : 1;
        this.GetScrollViewWithScrollbar(3)?.RootUIComp.SetUIItemAlpha(e);
        this.GetItem(10)?.SetUIItemAlpha(e)
    }
    IsQuickSelectMode()
    {
        return this.UCv
    }
    FindMutexGroupItemByDeTermId(e)
    {
        var t = this.e_c;
        if (t)
            for (const i of t.GetScrollItemList())
                if (i.GetBuffItemById(e)) return i
    }
    ScrollToDeTerm(e)
    {
        var t = this.e_c;
        if (t && 0 !== e)
            for (const s of t.GetScrollItemList())
            {
                var i = s.GetBuffItemById(e);
                if (i)
                {
                    t.LateScrollTo(s.GetRootItem()), i.FlashHighlight();
                    break
                }
            }
    }
    RefreshStarNum()
    {
        var e = ModelManager_1.ModelManager.BabelTowerModel.GetCurrentDeTermStar();
        t = ModelManager_1.ModelManager.BabelTowerModel.GetSelectedDeTermCount();
        this.b60(t);
        this.s60(e);
        this.OnRefreshStarNum?.(e)
    }
    b60(e)
    {
        var t = this.GetText(7);
        t && LguiUtil_1.LguiUtil.SetLocalTextNew(t, "BabelQuickSelect_star", e)
    }
    s60(e)
    {
        var t = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this.yq);
        t && (t = ModelManager_1.ModelManager.BabelTowerModel.CalculateDifficultyConfigByStarNum(t.ActivityId, e)) && (e = UE.Color.FromHex(t.TextBgColor); this.GetSprite(0)?.SetColor(e))
    }
    w60()
    {
        var e = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerLevelConfig(this.yq);
        if (!e) return [];
        var t = [];
        if (0 < e.FixBabelDeTermds?.length)
        {
            var i = [];
            for (const a of e.FixBabelDeTermds)
            {
                var s = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTerm(a);
                let e = 1;
                for (; s.Star > e;) i.push(0), e++;
                for (i.push(a), e++; e <= MAX_STAR_NUM;) i.push(0), e++
            }
            t.push(
            {
                MutexId: 0,
                GroupId: 0,
                DeTermList: i,
                IsNecessary: !0
            })
        }
        for (const h of e.BabelTowerDeTermMutexArray)
        {
            var r = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTermMutual(h);
            o = this.Kev(r.MutexDeTermGroup);
            let e = 0;
            for (const n of o)
                if (0 !== n)
                    if (2 === ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.get(n)?.State)
                    {
                        e = n;
                        break
                    } t.push(
            {
                MutexId: h,
                GroupId: r.MutexDeTermGroup[0] ?? 0,
                DeTermList: o,
                CurrentDeTermId: e
            })
        }
        return t
    }
    Kev(e)
    {
        var i = [];
        for (const t of e)
        {
            var s = [...ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTermByGroupId(t)].sort((e, t) => e.Star - t.Star);
            for (let t = 1; t <= MAX_STAR_NUM; t++)
            {
                var r = s.find(e => e.Star === t);
                i.push(r ? r.Id : 0)
            }
        }
        return i
    }
    GetSelectInfoByDeTerm(e)
    {
        return ModelManager_1.ModelManager.BabelTowerModel.GetDeTermSelectInfo(e)
    }
    NotifyDeTermToggle(e)
    {
        this.OnDeTermToggle?.(e)
    }
    ClearAllSelect()
    {
        var e, t;
        for ([e, t] of ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo) 0 !== e && 2 === t.State && (t.State = 0);
        this.RefreshBuffList();
        this.RefreshStarNum()
    }
    ApplyQuickSelectDeTerms(e)
    {
        var t, i;
        s = ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo;
        for ([t, i] of s) 0 !== t && 2 === i.State && (i.State = 0);
        for (const o of e)
        {
            var r = s.get(o);
            r ? 3 !== r.State && (r.State = 2) : ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTerm(o) && (r = {
                State: 2,
                SelectIndex: ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectIndex++
            }, s.set(o, r))
        }
        this.RefreshBuffList();
        this.RefreshStarNum()
    }
}
exports.BabelTowerSvBuffItem = BabelTowerSvBuffItem;
class MutexGroupItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnBuffClick = void 0;
        this.OVc = void 0;
        this.Aoc = !1;
        this.Poc = 0;
        this.m90 = !1;
        this.sit = void 0;
        this.gDo = () =>
        {
            var e = new BuffItem;
            return e.SetParentItem(this);
            e.OnClickCallBack = this.o_c, e
        };
        this.o_c = (e, t) =>
        {
            this.HandleToggle(e, t)
        }
    }
    SetParentItem(e)
    {
        this.sit = e
    }
    IsQuickSelectMode()
    {
        return this.sit?.IsQuickSelectMode() ?? !1
    }
    GetIsNecessary()
    {
        return this.Aoc
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIGridLayout], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        var e = this.GetGridLayout(0);
        t = this.GetItem(1);
        e && t && (t = t.GetOwner()) && (this.OVc = new GenericLayout_1.GenericLayout(e; this.gDo, t))
    }
    Refresh(e, t, i)
    {
        const o = e;
        this.Aoc = o.IsNecessary ?? !1;
        e = o.DeTermList;
        this.OVc?.RefreshByData(e, () =>
        {
            var e = this.OVc.GetLayoutItemList();
            for (const i of e) i.SuppressToggleCallback(!0);
            for (const s of e)
            {
                var t = ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.get(s.BuffId);
                1 === t?.State ? (s.SetToggleState(2); s.SetCanClickCallBack(() => !0)) : (2 === t?.State || 3 === t?.State ? s.SetToggleState(1) : s.SetToggleState(0); s.SetCanClickCallBack(() => !this.Aoc || (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("BabelTowerNecessaryDeTerm"), !1)))
            }
            for (const r of e) r.SuppressToggleCallback(!1);
            this.Poc = o.CurrentDeTermId ?? 0;
            this.xMc()
        })
    }
    HandleToggle(e, t)
    {
        var i, s;
        this.Aoc || this.m90 || (this.m90 = !0; i = this.Poc, 0 !== e ? (s = {
            State: 0,
            SelectIndex: ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectIndex++
        }, ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.set(i, s); s = {
            State: 2,
            SelectIndex: ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectIndex++
        }, ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.set(e, s)) : (s = {
            State: 0,
            SelectIndex: ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectIndex++
        }, ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.set(i, s)); this.Poc = e; this.m90 = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BabelTowerRefreshLevelInfo); this.sit?.NotifyDeTermToggle(e))
    }
    xMc()
    {
        var e = this.OVc?.GetLayoutItemList();
        if (e)
            for (const i of e)
            {
                var t = 0 === ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.get(i.BuffId)?.State;
                i.UseChangeColor(t && 0 !== this.Poc)
            }
    }
    GetBuffItemById(e)
    {
        var t = this.OVc?.GetLayoutItemList();
        if (t)
            for (const i of t)
                if (i.BuffId === e) return i
    }
}
class BuffItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.BuffId = 0;
        this.OnClickCallBack = void 0;
        this.xoc = void 0;
        this.sit = void 0;
        this.P60 = void 0;
        this.Yai = e =>
        {
            this.IsSuppressToggleCallback || (1 === e ? this.OnClickCallBack?.(this.BuffId; this.P60?.GetBuffToggle()) : this.OnClickCallBack?.(0, void 0))
        };
        this.yMa = () =>
        {
            var e = {
                IsDeTerm: !0,
                ConfigId: this.BuffId,
                ShowWays: !0
            };
            UiManager_1.UiManager.OpenView("BabelTowerItemInfoView", e)
        };
        this.IsSuppressToggleCallback = !1
    }
    SetParentItem(e)
    {
        this.sit = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        var e = this.GetItem(0);
        e && (this.P60 = new ComBuffSubComponent, await this.P60.CreateByActorAsync(e.GetOwner()))
    }
    OnStart()
    {
        this.P60?.SetActive(!0);
        var e = this.P60?.GetBuffToggle();
        e && (e.CanExecuteChange.Bind(() =>
        {
            var e;
            return this.sit?.IsQuickSelectMode() ? (e = {
                IsDeTerm: !0,
                ConfigId: this.BuffId,
                ShowWays: !1
            }, UiManager_1.UiManager.OpenView("BabelTowerItemInfoView", e), !1) : !this.xoc || this.xoc()
        }), e.OnUndeterminedClicked.Add(this.yMa), e.OnStateChange.Add(this.Yai))
    }
    Refresh(e, t, i)
    {
        this.BuffId = e;
        this.RootItem?.SetUIActive(!0), i % 3 == 2 && this.GetTexture(1)?.SetUIActive(!1);
        var i = this.sit?.GetIsNecessary() ?? !1;
        this.GetItem(3)?.SetUIActive(i);
        this.GetItem(2)?.SetUIActive(!i), e <= 0 ? (this.P60?.SetLockActive(!0); this.P60?.SetToggleVisible(!1)) : (i = ConfigManager_1.ConfigManager.BabelTowerConfig.GetBabelTowerDeTerm(e); this.P60?.SetTextureByPath(i.Texture); i = ModelManager_1.ModelManager.BabelTowerModel.DeTermSelectInfo.get(e); this.P60?.SetLockActive(1 === i?.State))
    }
    SetCanClickCallBack(e)
    {
        this.xoc = e
    }
    SetToggleState(e)
    {
        var t;
        i = this.P60?.GetBuffToggle();
        i && (t = this.IsSuppressToggleCallback; this.IsSuppressToggleCallback = !0; i.SetToggleStateForce(e); this.IsSuppressToggleCallback = t)
    }
    SuppressToggleCallback(e)
    {
        this.IsSuppressToggleCallback = e
    }
    UseChangeColor(e)
    {
        this.P60?.UseChangeColor(e)
    }
    FlashHighlight()
    {
        this.P60?.FlashHighlight()
    }
}
class ComBuffSubComponent extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.D60 = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UISprite], [2, UE.UIExtendToggle], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.D60 = new UiImageSettingModule_1.UiImageSettingModule;
        this.GetItem(4)?.SetUIActive(!1)
    }
    OnStart()
    {
        this.SetUiActive(!0)
    }
    GetBuffToggle()
    {
        return this.GetExtendToggle(2)
    }
    SetActive(e)
    {
        this.SetUiActive(e);
        this.GetExtendToggle(2)?.RootUIComp.SetUIActive(e)
    }
    SetToggleVisible(e)
    {
        this.GetExtendToggle(2)?.RootUIComp.SetUIActive(e)
    }
    SetTextureByPath(e)
    {
        var t = this.GetTexture(0);
        t && this.D60?.SetTextureByPathAsync(e, t, void 0; this.MemoryTag)
    }
    UseChangeColor(e)
    {
        this.GetSprite(1)?.SetChangeColor(e; this.GetSprite(1).changeColor);
        this.GetTexture(0)?.SetChangeColor(e; this.GetTexture(0).changeColor)
    }
    SetLockActive(e)
    {
        this.GetItem(5)?.SetUIActive(e)
    }
    FlashHighlight()
    {
        this.GetItem(3)?.SetUIActive(!1), TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.GetItem(3)?.SetUIActive(!0)
        }, .15 * TimeUtil_1.TimeUtil.InverseMillisecond)
    }
}
//# sourceMappingURL=BabelTowerSvBuffItem.js.map
