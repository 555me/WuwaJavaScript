"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RogueBattleTeamRoleSelectView = exports.RogueBattleTeamEditData = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiPopViewData_1 = require("../../../Ui/Define/UiPopViewData");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
CommonDropDown_1 = require("../../Common/DropDown/CommonDropDown");
EditFormationDefine_1 = require("../../EditFormation/EditFormationDefine");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
RogueBattleFilterDropDownItem_1 = require("../Component/RogueBattleFilterDropDownItem");
RogueBattleFilterDropDownTitle_1 = require("../Component/RogueBattleFilterDropDownTitle");
RogueBattleMapFetterItem_1 = require("../Component/RogueBattleMapFetterItem");
RogueBattleRoleSelectFetterItem_1 = require("../Component/RogueBattleRoleSelectFetterItem");
RogueBattleTeamRoleGrid_1 = require("../Component/RogueBattleTeamRoleGrid");
RogueBattleDefine_1 = require("../RogueBattleDefine");
class RogueBattleTeamEditData extends UiPopViewData_1.UiPopViewData
{
    constructor(e, t)
    {
        super();
        this.FormationIndex = e;
        this.OnTeamEditConfirm = t
    }
}
exports.RogueBattleTeamEditData = RogueBattleTeamEditData;
const BOND_ALLSELECT_INDEX = 0;
class RogueBattleTeamRoleSelectView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.h8e = void 0;
        this.lqe = void 0;
        this.DLu = void 0;
        this.BLu = void 0;
        this.Flo = void 0;
        this.kLu = void 0;
        this.l01 = void 0;
        this.OLu = -1;
        this.qLu = -1;
        this.GLu = [];
        this.Vlo = void 0;
        this.FLu = [];
        this.NLu = void 0;
        this.Mke = void 0;
        this.wu1 = !1;
        this.V2i = () =>
        {
            this.wu1 || (this.wu1 = !0; this.CloseMe())
        };
        this.p5t = () =>
        {
            var e;
            this.wu1 || (0 === (e = this.VLu()).length ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RogueBattle_TeamEmpty_QuickSelect") : (this.wu1 = !0; this.Mke ? this.Mke(e).finally(() =>
            {
                this.CloseMe()
            }) : this.CloseMe()))
        };
        this.jLu = () =>
        {
            if (!this.wu1 && this.NLu)
            {
                var t = this.NLu.IsTrialRole();
                let e = this.NLu.GetDataId();
                t || (t = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(e)) && (e = t.TrialRoleId), ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainView(1, 0, [e], "RoleSkillTabView")
            }
        };
        this.m8e = e =>
        {
            return new RogueBattleFilterDropDownItem_1.RogueBattleFilterDropDownItem(e)
        };
        this.c8e = e => new RogueBattleFilterDropDownTitle_1.RogueBattleFilterDropDownTitle(e);
        this.C8e = e =>
        {
            this.qLu = e;
            this.HLu()
        };
        this.g8e = e => e;
        this.cHe = () =>
        {
            var e = new RogueBattleTeamRoleGrid_1.RogueBattleTeamRoleGrid;
            return e.BindOnExtendToggleStateChanged(this.ToggleFunction), e.BindOnCanExecuteChange(this.CanExecuteChangeFunction), e
        };
        this.ToggleFunction = e =>
        {
            var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
            i = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
            o = e.Data;
            r = o.RoleData;
            if (0 === e.State)
            {
                for (const a of t)
                    if (a[1] === r)
                    {
                        t.delete(a[0]), i.delete(r.GetDataId());
                        break
                    }
            }
            else if (1 === e.State)
                for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++)
                    if (!t.has(e))
                    {
                        t.set(e, r), i.add(r.GetDataId());
                        break
                    } e = this.FLu.indexOf(o);
            this.Flo.RefreshGridProxy(e);
            this.OnRoleSelect(r)
        };
        this.CanExecuteChangeFunction = (e, t, i) =>
        {
            return !(this.wu1 || 0 === i && ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap.size >= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM && (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("EditBattleTeamRoleFull"), 1))
        };
        this.$Lu = () =>
        {
            var e = new RogueBattleRoleSelectFetterItem_1.RogueBattleRoleSelectFetterItem;
            return e.OnToggleClick = this.WLu, e
        };
        this.WLu = e =>
        {
            this.kLu.DeselectCurrentGridProxy();
            this.kLu.SelectGridProxyByKey(e.v9n, !0);
            this.QLu(e.v9n)
        };
        this.EE1 = () =>
        {
            return new RogueBattleMapFetterItem_1.RogueBattleMapFetterInfoItem
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIHorizontalLayout], [6, UE.UIItem], [7, UE.UIVerticalLayout], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e = this.OpenParam;
        e = (this.OLu = e.FormationIndex; this.Mke = e.OnTeamEditConfirm, []);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()));
        this.DLu = new ButtonItem_1.ButtonItem, e.push(this.DLu.CreateThenShowByActorAsync(this.GetItem(10).GetOwner()));
        this.DLu.SetFunction(this.p5t);
        this.BLu = new ButtonItem_1.ButtonItem, e.push(this.BLu.CreateThenShowByActorAsync(this.GetItem(9).GetOwner()));
        this.BLu.SetFunction(this.jLu);
        this.Flo = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.cHe);
        this.kLu = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5); this.$Lu);
        this.h8e = new CommonDropDown_1.CommonDropDown(this.GetItem(3); this.m8e; this.c8e), e.push(this.h8e.Init());
        this.l01 = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(7); this.EE1), await Promise.all(e);
        this.lqe.SetCloseCallBack(this.V2i)
    }
    OnStart()
    {
        var e = ModelManager_1.ModelManager.RogueBattleModel.GetFormationDataByIndex(this.OLu);
        t = (this.Vlo = ModelManager_1.ModelManager.RogueBattleModel.GetRoleList(); this.Vlo.sort((e, t) => t.GetRoleConfig().Priority - e.GetRoleConfig().Priority), e.Q6n);
        i = (ModelManager_1.ModelManager.RoleSelectModel.ClearData(), ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap);
        for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM && !(e > t.length); e++)
        {
            var o = t[e - 1];
            for (const r of this.Vlo)
                if (r.GetDataId() === o)
                {
                    i.set(e, r);
                    break
                }
        }
        this.aHi(), ModelManager_1.ModelManager.RogueBattleModel.SetRogueResNewRoleFlag(!1)
    }
    aHi()
    {
        this.GLu.length = 0;
        this.GLu = ModelManager_1.ModelManager.RogueBattleModel.GetAllOwnedRoleBondData();
        this.GLu.sort(RogueBattleDefine_1.sortRogueBattleRoleBondInfo);
        this.GLu.unshift(
        {
            v9n: 0,
            Whc: 0,
            ef1: 0,
            F6n: 0
        });
        this.qLu = BOND_ALLSELECT_INDEX;
        this.h8e.SetOnSelectCall(this.C8e);
        this.h8e.SetShowType(0);
        this.h8e.InitScroll(this.GLu; this.g8e; this.qLu);
        this.h8e.SetSelectedIndex(this.qLu)
    }
    VLu()
    {
        var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
        i = new Array;
        for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++)
        {
            var o = t.get(e);
            o && (o = o.GetDataId(), i.push(o))
        }
        return i
    }
    KLu()
    {
        var e = [];
        t = this.XLu();
        for (const s of this.Vlo)
        {
            var i = s.GetDataId();
            o = this.GLu[this.qLu];
            r = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(i);
            if (0 === r && 0 < o.v9n)
                if (!ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(s.GetRoleId()).BondIds.includes(o.v9n)) continue;
            r = ModelManager_1.ModelManager.RogueBattleModel.GetRoleInfoById(i);
            o = {
                RoleData: s,
                RoleStarLv: r.F6n,
                FormationIndex: this.OLu,
                IsLinkOn: t.includes(i)
            };
            e.push(o)
        }
        const a = EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM + 1;
        return e.sort((e, t) =>
        {
            let i = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(e.RoleData.GetDataId());
            o = (0 === i && (i = a), ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(t.RoleData.GetDataId()));
            return 0 === o && (o = a);
            i === o ? t.RoleStarLv - e.RoleStarLv : i - o
        }), e
    }
    YLu(t, i)
    {
        for (let e = 0; e < t.length; e++)
            if (t[e].RoleData === i) return e;
        return -1
    }
    HLu()
    {
        const n = this.KLu();
        this.Flo.RefreshByData(n, !1, () =>
        {
            var e = n[0].RoleData;
            t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
            for (const a of t.values())
            {
                var i = this.YLu(this.FLu, a);
                o = this.YLu(n, a);
                0 <= this.Flo.Iei && i !== o && (ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.delete(a.GetDataId()); this.Flo.IsGridDisplaying(i)) && this.Flo.UnsafeGetGridProxy(i)?.OnForceSelected(!1)
            }
            for (const s of t.values())
            {
                var r = this.YLu(n, s);
                ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.add(s.GetDataId());
                this.Flo.IsGridDisplaying(r) && this.Flo.UnsafeGetGridProxy(r)?.OnForceSelected(!0)
            }
            if ((this.FLu = n; this.NLu) && 0 <= this.YLu(n; this.NLu)) return;
            this.OnRoleSelect(e)
        }, !0)
    }
    OnRoleSelect(e)
    {
        this.NLu = e;
        this.GetText(4).SetText(e.GetName());
        this.zLu(e)
    }
    zLu(e)
    {
        const t = this.GLu[this.qLu].v9n;
        let i = !1;
        this.kLu.DeselectCurrentGridProxy();
        var e = e.GetRoleConfig();
        o = [];
        for (const a of ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(e.Id).BondIds)
        {
            var r = ModelManager_1.ModelManager.RogueBattleModel.GetRoleBondDataById(a);
            t === a && (i = !0), o.push(r)
        }
        o.sort(RogueBattleDefine_1.sortRogueBattleRoleBondInfo);
        this.kLu.RefreshByData(o, () =>
        {
            i ? this.kLu.SelectGridProxyByKey(t, !0) : this.kLu.SelectGridProxy(0, !0)
        })
    }
    QLu(e)
    {
        var t = ModelManager_1.ModelManager.RogueBattleModel.GetRoleBondDataById(e);
        i = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBond(e);
        o = new Array;
        i = Array.from(i.StarMap.entries()).sort((e, t) => e[0] - t[0]);
        if (0 < i.length)
        {
            for (var [r] of i.values())
            {
                r = {
                    ConfigId: e,
                    Level: r,
                    IsReached: r <= t.F6n
                };
                o.push(r)
            }
            this.l01.SetActive(!0);
            this.l01.RefreshByData(o)
        }
        else this.l01.SetActive(!1)
    }
    XLu()
    {
        var o = [];
        t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
        i = [];
        for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++)
        {
            var r = t.get(e);
            r && i.push(r)
        }
        var e = ModelManager_1.ModelManager.RogueBattleModel.GetLinkIdByRoleList(i);
        if (!(0 < e))
        {
            let i = 0;
            e = ModelManager_1.ModelManager.RogueBattleModel.GetAllOwnedRoleBondData();
            e.sort(RogueBattleDefine_1.sortRogueBattleRoleBondInfo);
            for (const h of e)
                if (ModelManager_1.ModelManager.RogueBattleModel.IsBondLinkCanActivate(h.v9n))
                {
                    i = h.v9n;
                    break
                } if (0 !== i)
            {
                let t = 0;
                for (let e = 0; e < this.GLu.length; e++)
                    if (i === this.GLu[e].v9n)
                    {
                        t = e;
                        break
                    } if (this.qLu === BOND_ALLSELECT_INDEX || this.qLu === t)
                {
                    var a = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBond(i);
                    s = [];
                    for (const l of this.Vlo)
                    {
                        var n = l.GetDataId();
                        ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(l.GetRoleId())?.BondIds.includes(i) && (n = {
                            RoleId: n,
                            RoleStarLv: ModelManager_1.ModelManager.RogueBattleModel.GetRoleInfoById(n).F6n
                        }, s.push(n))
                    }
                    s.sort((e, t) => t.RoleStarLv - e.RoleStarLv);
                    for (let e = 0; e < a.ActLinkNum && !(e > s.length); e++) o.push(s[e].RoleId)
                }
            }
        }
        return o
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 96, "进入聚焦引导GetGuideUiItemAndUiItemForShowEx", ["configParams", e]);
        var t = Number(e[0]);
        if (0 !== t)
        {
            t = this.r1o(t);
            if (t) return [t, t]
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 96, "聚焦引导extraParam项配置有误", ["configParams", e])
    }
    r1o(t)
    {
        const e = this.FLu.findIndex(e => e.RoleData.GetRoleId() === t);
        var i;
        if (!(e < 0)) return i = this.Flo?.GetGrid(e), TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            this.Flo.ScrollToGridIndex(e, !1)
        }), i
    }
}
exports.RogueBattleTeamRoleSelectView = RogueBattleTeamRoleSelectView;
//# sourceMappingURL=RogueBattleTeamRoleSelectView.js.map
